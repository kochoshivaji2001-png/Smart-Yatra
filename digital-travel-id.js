document.addEventListener("DOMContentLoaded", () => {
  const demo = window.SMART_MOVE_TRAVEL_ID_DEMO;
  const qrDisplay = document.getElementById("qrCode");
  const downloadStatus = document.getElementById("downloadStatus");
  let qrSvg = "";

  function setText(id, value) {
    document.getElementById(id).textContent = value;
  }

  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function escapeXml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&apos;"
    })[character]);
  }

  function createDownloadCard() {
    const passenger = demo.passenger;
    const matrix = demo.createQrMatrix(passenger.qrPayload);
    const qrSize = matrix.length + 8;
    const qrPath = demo.qrPath(matrix);
    const name = escapeXml(passenger.name);
    const id = escapeXml(passenger.travelId);
    const registration = escapeXml(`Demo registration · ${passenger.registrationDate}`);
    const status = escapeXml(passenger.status);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="560" viewBox="0 0 900 560">
      <defs><linearGradient id="card" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#10253E"/><stop offset=".62" stop-color="#073B73"/><stop offset="1" stop-color="#075792"/></linearGradient><radialGradient id="glow"><stop stop-color="#08BBD0" stop-opacity=".4"/><stop offset="1" stop-color="#08BBD0" stop-opacity="0"/></radialGradient></defs>
      <rect x="4" y="4" width="892" height="552" rx="34" fill="url(#card)"/>
      <circle cx="760" cy="80" r="240" fill="url(#glow)"/>
      <circle cx="82" cy="77" r="34" fill="none" stroke="#8BEAF0" stroke-opacity=".8" stroke-width="2"/>
      <path d="M66 91V64l16 13 16-13v27M82 51v24" fill="none" stroke="#8BEAF0" stroke-linecap="round" stroke-linejoin="round" stroke-width="5"/>
      <text x="130" y="70" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="25" font-weight="700">SMART MOVE</text>
      <text x="130" y="96" fill="#C5E8F0" font-family="Arial,sans-serif" font-size="14" letter-spacing="3">IN WEB</text>
      <rect x="735" y="51" width="113" height="37" rx="18" fill="none" stroke="#8BEAF0" stroke-width="2"/>
      <text x="791" y="75" fill="#A7F2F1" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="700">DEMO ID</text>
      <circle cx="147" cy="265" r="82" fill="#DDF5F8" stroke="#FFFFFF" stroke-width="7"/>
      <circle cx="147" cy="242" r="28" fill="#0878E8"/>
      <path d="M84 319c7-41 29-62 63-62s56 21 63 62" fill="#073B73"/>
      <text x="147" y="375" fill="#C5E8F0" text-anchor="middle" font-family="Arial,sans-serif" font-size="12">SAMPLE PROFILE IMAGE</text>
      <text x="270" y="210" fill="#9CECF0" font-family="Arial,sans-serif" font-size="13" font-weight="700" letter-spacing="2">PASSENGER NAME</text>
      <text x="270" y="250" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="32" font-weight="700">${name}</text>
      <text x="270" y="305" fill="#9CECF0" font-family="Arial,sans-serif" font-size="13" font-weight="700" letter-spacing="2">UNIQUE TRAVEL ID</text>
      <text x="270" y="344" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="24" font-weight="700" letter-spacing="2">${id}</text>
      <rect x="270" y="372" width="280" height="33" rx="8" fill="#A7F2F1"/>
      <text x="410" y="394" fill="#10253E" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" font-weight="700">${status}</text>
      <rect x="679" y="164" width="150" height="150" rx="9" fill="#FFFFFF"/>
      <svg x="687" y="172" width="134" height="134" viewBox="0 0 ${qrSize} ${qrSize}" shape-rendering="crispEdges"><path d="${qrPath}" fill="#10253E"/></svg>
      <text x="754" y="337" fill="#A7F2F1" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" font-weight="700">DEMO ID ONLY</text>
      <path d="M54 450h792" stroke="#FFFFFF" stroke-opacity=".28"/>
      <text x="54" y="482" fill="#D5E7F1" font-family="Arial,sans-serif" font-size="13" font-weight="700">SMART MOVE IN WEB · DIGITAL TRAVEL ID</text>
      <text x="846" y="482" fill="#D5E7F1" text-anchor="end" font-family="Arial,sans-serif" font-size="13">${registration}</text>
      <text x="450" y="535" fill="#FFFFFF" fill-opacity=".08" text-anchor="middle" font-family="Arial,sans-serif" font-size="76" font-weight="900" letter-spacing="8" transform="rotate(-12 450 535)">DEMO</text>
    </svg>`;
  }

  function renderHistory() {
    const body = document.getElementById("journeyHistoryBody");
    body.replaceChildren();
    demo.passenger.journeys.forEach((journey) => {
      const row = document.createElement("tr");
      [journey.origin, journey.destination, journey.date, demo.passenger.travelId].forEach((value) => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.append(cell);
      });
      const statusCell = document.createElement("td");
      const status = document.createElement("span");
      status.className = "journey-status";
      status.textContent = journey.status;
      statusCell.append(status);
      row.append(statusCell);
      body.append(row);
    });
  }

  function initialize() {
    if (!demo) {
      qrDisplay.textContent = "Demo Travel ID data could not be loaded.";
      downloadStatus.textContent = "The demo ID could not be initialized.";
      document.getElementById("downloadIdButton").disabled = true;
      document.getElementById("downloadQrButton").disabled = true;
      return;
    }

    const passenger = demo.passenger;
    setText("passengerName", passenger.name);
    setText("travelIdNumber", passenger.travelId);
    setText("registrationDate", `Demo registration · ${passenger.registrationDate}`);
    setText("detailPassengerName", passenger.name);
    setText("detailTravelId", passenger.travelId);
    setText("detailRegistrationDate", `Sample date · ${passenger.registrationDate}`);
    renderHistory();

    try {
      qrSvg = demo.createQrSvg(passenger.qrPayload);
      qrDisplay.innerHTML = qrSvg;
      downloadStatus.textContent = "";
    } catch {
      qrDisplay.textContent = "The demo QR code could not be generated.";
      downloadStatus.textContent = "QR generation failed. Please reload this page and try again.";
      document.getElementById("downloadQrButton").disabled = true;
      document.getElementById("downloadIdButton").disabled = true;
    }
  }

  document.getElementById("downloadQrButton").addEventListener("click", () => {
    if (!qrSvg) return;
    try {
      downloadFile("smart-move-demo-travel-id-qr.svg", qrSvg, "image/svg+xml");
      downloadStatus.textContent = "QR download started. It contains only the non-sensitive demo identifier.";
    } catch {
      downloadStatus.textContent = "The QR download could not start. Please try again.";
    }
  });

  document.getElementById("downloadIdButton").addEventListener("click", () => {
    if (!demo) return;
    try {
      downloadFile("smart-move-demo-travel-id.svg", createDownloadCard(), "image/svg+xml");
      downloadStatus.textContent = "Travel ID download started as an SVG image.";
    } catch {
      downloadStatus.textContent = "The ID card download could not start. Please try again.";
    }
  });

  document.getElementById("printIdButton").addEventListener("click", () => window.print());
  initialize();
});
