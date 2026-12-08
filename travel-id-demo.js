(() => {
  const passenger = Object.freeze({
    name: "Demo Passenger",
    travelId: "SM-DEMO-7F3A92",
    qrPayload: "SMARTMOVE-DEMO:SM-DEMO-7F3A92",
    registrationDate: "08 Dec 2026",
    status: "DEMO ONLY · NOT VALID FOR TRAVEL",
    journeys: Object.freeze([
      Object.freeze({
        origin: "Paderu",
        destination: "Araku Valley",
        date: "14 Nov 2026",
        status: "Sample completed"
      }),
      Object.freeze({
        origin: "Araku Valley",
        destination: "Paderu",
        date: "29 Oct 2026",
        status: "Sample completed"
      })
    ])
  });

  function multiplyGaloisField(first, second) {
    let result = 0;
    for (let bit = 7; bit >= 0; bit -= 1) {
      result = (result << 1) ^ ((result >>> 7) * 0x11D);
      result ^= ((second >>> bit) & 1) * first;
    }
    return result;
  }

  function makeDataCodewords(payload) {
    const bytes = Array.from(payload, (character) => character.charCodeAt(0));
    if (bytes.length > 32 || bytes.some((byte) => byte > 0x7F)) {
      throw new RangeError("The demo QR payload exceeds the local QR encoder capacity.");
    }

    const bits = [];
    const appendBits = (value, length) => {
      for (let bit = length - 1; bit >= 0; bit -= 1) bits.push((value >>> bit) & 1);
    };
    appendBits(0b0100, 4);
    appendBits(bytes.length, 8);
    bytes.forEach((byte) => appendBits(byte, 8));
    appendBits(0, 4);
    while (bits.length % 8 !== 0) bits.push(0);

    const codewords = [];
    for (let index = 0; index < bits.length; index += 8) {
      codewords.push(bits.slice(index, index + 8).reduce((value, bit) => (value << 1) | bit, 0));
    }
    let pad = 0;
    while (codewords.length < 34) {
      codewords.push(pad % 2 === 0 ? 0xEC : 0x11);
      pad += 1;
    }
    return codewords;
  }

  function makeErrorCorrection(data, degree) {
    const divisor = new Array(degree).fill(0);
    divisor[degree - 1] = 1;
    let root = 1;
    for (let index = 0; index < degree; index += 1) {
      for (let coefficient = 0; coefficient < degree; coefficient += 1) {
        divisor[coefficient] = multiplyGaloisField(divisor[coefficient], root);
        if (coefficient + 1 < degree) divisor[coefficient] ^= divisor[coefficient + 1];
      }
      root = multiplyGaloisField(root, 2);
    }

    const remainder = new Array(degree).fill(0);
    data.forEach((byte) => {
      const factor = byte ^ remainder[0];
      remainder.shift();
      remainder.push(0);
      for (let index = 0; index < degree; index += 1) {
        remainder[index] ^= multiplyGaloisField(divisor[index], factor);
      }
    });
    return remainder;
  }

  function makeQrCodewords(payload) {
    const data = makeDataCodewords(payload);
    return [...data, ...makeErrorCorrection(data, 10)];
  }

  function formatBits(mask) {
    const data = (1 << 3) | mask;
    let remainder = data;
    for (let index = 0; index < 10; index += 1) {
      remainder = (remainder << 1) ^ ((remainder >>> 9) * 0x537);
    }
    return ((data << 10) | remainder) ^ 0x5412;
  }

  function maskApplies(mask, x, y) {
    if (mask === 0) return (x + y) % 2 === 0;
    if (mask === 1) return y % 2 === 0;
    if (mask === 2) return x % 3 === 0;
    if (mask === 3) return (x + y) % 3 === 0;
    if (mask === 4) return (Math.floor(y / 2) + Math.floor(x / 3)) % 2 === 0;
    if (mask === 5) return (x * y) % 2 + (x * y) % 3 === 0;
    if (mask === 6) return ((x * y) % 2 + (x * y) % 3) % 2 === 0;
    return ((x + y) % 2 + (x * y) % 3) % 2 === 0;
  }

  function scoreQr(modules) {
    const size = modules.length;
    let score = 0;
    const scoreLine = (line) => {
      let lineScore = 0;
      let runColor = line[0];
      let runLength = 1;
      for (let index = 1; index < line.length; index += 1) {
        if (line[index] === runColor) {
          runLength += 1;
          if (runLength === 5) lineScore += 3;
          else if (runLength > 5) lineScore += 1;
        } else {
          runColor = line[index];
          runLength = 1;
        }
      }
      for (let start = 0; start <= line.length - 11; start += 1) {
        const pattern = line.slice(start, start + 11).map(Number).join("");
        if (pattern === "10111010000" || pattern === "00001011101") lineScore += 40;
      }
      return lineScore;
    };

    for (let y = 0; y < size; y += 1) {
      score += scoreLine(modules[y]);
      score += scoreLine(modules.map((row) => row[y]));
    }
    for (let y = 0; y < size - 1; y += 1) {
      for (let x = 0; x < size - 1; x += 1) {
        const color = modules[y][x];
        if (modules[y][x + 1] === color && modules[y + 1][x] === color && modules[y + 1][x + 1] === color) {
          score += 3;
        }
      }
    }
    const darkModules = modules.flat().filter(Boolean).length;
    score += Math.floor(Math.abs(darkModules * 20 - size * size * 10) / (size * size)) * 10;
    return score;
  }

  function createQrMatrix(payload) {
    const size = 25;
    const modules = Array.from({ length: size }, () => new Array(size).fill(false));
    const functionModules = Array.from({ length: size }, () => new Array(size).fill(false));
    const setFunction = (x, y, dark) => {
      modules[y][x] = dark;
      functionModules[y][x] = true;
    };

    const drawFinder = (centerX, centerY) => {
      for (let deltaY = -4; deltaY <= 4; deltaY += 1) {
        for (let deltaX = -4; deltaX <= 4; deltaX += 1) {
          const x = centerX + deltaX;
          const y = centerY + deltaY;
          if (x < 0 || y < 0 || x >= size || y >= size) continue;
          const distance = Math.max(Math.abs(deltaX), Math.abs(deltaY));
          setFunction(x, y, distance !== 2 && distance !== 4);
        }
      }
    };

    drawFinder(3, 3);
    drawFinder(size - 4, 3);
    drawFinder(3, size - 4);

    for (let index = 0; index < size; index += 1) {
      if (!functionModules[6][index]) setFunction(index, 6, index % 2 === 0);
      if (!functionModules[index][6]) setFunction(6, index, index % 2 === 0);
    }

    for (let deltaY = -2; deltaY <= 2; deltaY += 1) {
      for (let deltaX = -2; deltaX <= 2; deltaX += 1) {
        const distance = Math.max(Math.abs(deltaX), Math.abs(deltaY));
        setFunction(18 + deltaX, 18 + deltaY, distance !== 1);
      }
    }

    const drawFormat = (mask) => {
      const bits = formatBits(mask);
      const setFormat = (x, y, bit) => {
        modules[y][x] = ((bits >>> bit) & 1) !== 0;
        functionModules[y][x] = true;
      };
      for (let bit = 0; bit <= 5; bit += 1) setFormat(8, bit, bit);
      setFormat(8, 7, 6);
      setFormat(8, 8, 7);
      setFormat(7, 8, 8);
      for (let bit = 9; bit < 15; bit += 1) setFormat(14 - bit, 8, bit);
      for (let bit = 0; bit < 8; bit += 1) setFormat(size - 1 - bit, 8, bit);
      for (let bit = 8; bit < 15; bit += 1) setFormat(8, size - 15 + bit, bit);
      setFunction(8, size - 8, true);
    };

    drawFormat(0);
    const dataBits = makeQrCodewords(payload)
      .flatMap((byte) => Array.from({ length: 8 }, (_, bit) => (byte >>> (7 - bit)) & 1));
    let bitIndex = 0;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right -= 1;
      for (let vertical = 0; vertical < size; vertical += 1) {
        const upward = ((right + 1) & 2) === 0;
        const y = upward ? size - 1 - vertical : vertical;
        for (let offset = 0; offset < 2; offset += 1) {
          const x = right - offset;
          if (!functionModules[y][x]) {
            modules[y][x] = bitIndex < dataBits.length && dataBits[bitIndex] === 1;
            bitIndex += 1;
          }
        }
      }
    }

    let bestMatrix = null;
    let bestScore = Infinity;
    for (let mask = 0; mask < 8; mask += 1) {
      for (let y = 0; y < size; y += 1) {
        for (let x = 0; x < size; x += 1) {
          if (!functionModules[y][x] && maskApplies(mask, x, y)) modules[y][x] = !modules[y][x];
        }
      }
      drawFormat(mask);
      const score = scoreQr(modules);
      if (score < bestScore) {
        bestScore = score;
        bestMatrix = modules.map((row) => row.slice());
      }
      for (let y = 0; y < size; y += 1) {
        for (let x = 0; x < size; x += 1) {
          if (!functionModules[y][x] && maskApplies(mask, x, y)) modules[y][x] = !modules[y][x];
        }
      }
    }
    return bestMatrix;
  }

  function qrPath(matrix, quietZone = 4) {
    const path = [];
    matrix.forEach((row, y) => row.forEach((dark, x) => {
      if (dark) path.push(`M${x + quietZone} ${y + quietZone}h1v1h-1z`);
    }));
    return path.join("");
  }

  function createQrSvg(payload, accessibleLabel = "QR code for a non-sensitive demo Travel ID") {
    const matrix = createQrMatrix(payload);
    const size = matrix.length + 8;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" role="img" aria-label="${accessibleLabel}" shape-rendering="crispEdges"><rect width="${size}" height="${size}" fill="#FFFFFF"/><path d="${qrPath(matrix)}" fill="#10253E"/></svg>`;
  }

  window.SMART_MOVE_TRAVEL_ID_DEMO = Object.freeze({
    passenger,
    createQrMatrix,
    createQrSvg,
    qrPath
  });
})();
