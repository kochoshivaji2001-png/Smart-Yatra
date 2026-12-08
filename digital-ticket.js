document.addEventListener("DOMContentLoaded", () => {
  const demo = window.SMART_MOVE_TRAVEL_ID_DEMO;
  const mandals = Array.isArray(window.SMART_MOVE_MANDALS) ? window.SMART_MOVE_MANDALS : [];
  const modeButtons = {
    passenger: document.getElementById("passengerModeButton"),
    conductor: document.getElementById("conductorModeButton")
  };
  const modePanels = {
    passenger: document.getElementById("passengerModePanel"),
    conductor: document.getElementById("conductorModePanel")
  };
  const routeSelect = document.getElementById("routeSelect");
  const originSelectWrap = document.getElementById("originSelectWrap");
  const destinationSelectWrap = document.getElementById("destinationSelectWrap");
  const originSelect = document.getElementById("originSelect");
  const destinationSelect = document.getElementById("destinationSelect");
  const originManualWrap = document.getElementById("originManualWrap");
  const destinationManualWrap = document.getElementById("destinationManualWrap");
  const originManual = document.getElementById("originManual");
  const destinationManual = document.getElementById("destinationManual");
  const journeyDate = document.getElementById("journeyDate");
  const passengerCount = document.getElementById("passengerCount");
  const confirmJourney = document.getElementById("confirmJourney");
  const formStatus = document.getElementById("formStatus");
  const previewTicketButton = document.getElementById("previewTicketButton");
  const conductorTravelIdInput = document.getElementById("conductorTravelIdInput");
  const conductorIdResult = document.getElementById("conductorIdResult");
  const conductorIdTitle = document.getElementById("conductorIdTitle");
  const conductorIdMessage = document.getElementById("conductorIdMessage");
  const cameraPreview = document.getElementById("cameraPreview");
  const cameraPlaceholder = document.getElementById("cameraPlaceholder");
  const startScannerButton = document.getElementById("startScannerButton");
  const stopScannerButton = document.getElementById("stopScannerButton");
  const scannerStatus = document.getElementById("scannerStatus");
  const fareText = document.getElementById("fareText");
  const ticketPlaceholder = document.getElementById("ticketPlaceholder");
  const ticketDetails = document.getElementById("ticketDetails");
  const ticketQr = document.getElementById("ticketQr");
  const previewState = document.getElementById("previewState");
  const downloadTicketButton = document.getElementById("downloadTicketButton");
  const printTicketButton = document.getElementById("printTicketButton");
  const shareTicketButton = document.getElementById("shareTicketButton");
  const actionStatus = document.getElementById("actionStatus");
  const shareDialog = document.getElementById("shareDialog");
  const shareMessage = document.getElementById("shareMessage");
  const shareStatus = document.getElementById("shareStatus");
  const ticketHistoryBody = document.getElementById("ticketHistoryBody");

  let currentMode = "passenger";
  let conductorDemoMatched = false;
  let currentTicket = null;
  let cameraStream = null;
  let barcodeDetector = null;
  let scanFrame = 0;
  const routeRecords = mandals.flatMap((mandal) => (
    Array.isArray(mandal.routes)
      ? mandal.routes.map((route) => ({ mandal, route }))
      : []
  ));

  function getRouteStops(route) {
    if (!route) return [];
    if (Array.isArray(route.stops) && route.stops.length) {
      return route.stops
        .map((stop) => typeof stop === "string" ? stop : stop?.name)
        .filter(Boolean);
    }
    return Array.isArray(route.intermediateStops)
      ? route.intermediateStops.map((stop) => typeof stop === "string" ? stop : stop?.name).filter(Boolean)
      : [];
  }

  function getLocationOptions(routeRecord = null) {
    const options = [];
    const seen = new Set();
    const add = (name) => {
      if (typeof name !== "string" || !name.trim()) return;
      const cleanName = name.trim();
      const key = cleanName.toLocaleLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        options.push(cleanName);
      }
    };

    if (routeRecord) {
      const route = routeRecord.route;
      getRouteStops(route).forEach(add);
      add(route.startingPoint || route.startPoint);
      add(route.destination);
      return options;
    }

    mandals.forEach((mandal) => {
      if (Array.isArray(mandal.busStops)) mandal.busStops.forEach((stop) => add(stop?.name));
      if (Array.isArray(mandal.routes)) {
        mandal.routes.forEach((route) => {
          getRouteStops(route).forEach(add);
          add(route.startingPoint || route.startPoint);
          add(route.destination);
        });
      }
    });
    return options;
  }

  function setSelectOptions(select, values, placeholder) {
    const previousValue = select.value;
    select.replaceChildren(new Option(placeholder, ""));
    values.forEach((value) => select.add(new Option(value, value)));
    if (values.includes(previousValue)) select.value = previousValue;
  }

  function updateLocationControls(routeRecord = null) {
    const options = getLocationOptions(routeRecord);
    if (options.length) {
      setSelectOptions(originSelect, options, "Select a verified starting stop");
      setSelectOptions(destinationSelect, options, "Select a verified destination");
      originSelectWrap.hidden = false;
      destinationSelectWrap.hidden = false;
      originManualWrap.hidden = true;
      destinationManualWrap.hidden = true;
    } else {
      originSelectWrap.hidden = true;
      destinationSelectWrap.hidden = true;
      originManualWrap.hidden = false;
      destinationManualWrap.hidden = false;
    }
  }

  function initializeRoutes() {
    routeSelect.replaceChildren();
    if (!routeRecords.length) {
      routeSelect.add(new Option("Route information currently unavailable", ""));
      routeSelect.disabled = true;
      updateLocationControls();
      return;
    }

    routeSelect.disabled = false;
    routeSelect.add(new Option("Select an available route", ""));
    routeRecords.forEach(({ mandal, route }, index) => {
      const name = route.name || (route.routeNumber ? `Route ${route.routeNumber}` : "Unnamed route");
      routeSelect.add(new Option(`${mandal.name} · ${name}`, String(index)));
    });
    updateLocationControls();
  }

  function selectedRouteRecord() {
    if (!routeSelect.value) return null;
    return routeRecords[Number(routeSelect.value)] || null;
  }

  function getVerifiedFare(routeRecord) {
    if (!routeRecord || routeRecord.route.fareVerified !== true) return null;
    const route = routeRecord.route;
    const amount = Number.isFinite(route.fareAmount) ? route.fareAmount : route.fare;
    if (!Number.isFinite(amount) || amount < 0) return null;
    const currency = typeof route.fareCurrency === "string" ? route.fareCurrency : "INR";
    try {
      return new Intl.NumberFormat("en-IN", { style: "currency", currency }).format(amount);
    } catch (error) {
      console.error("Could not format the verified route fare using the route currency.", error);
      return null;
    }
  }

  function updateFareDisplay() {
    const fare = getVerifiedFare(selectedRouteRecord());
    const text = fare || "Fare information currently unavailable.";
    fareText.textContent = text;
    return text;
  }

  function setMode(mode) {
    if (currentTicket && currentTicket.mode !== mode) invalidateTicketPreview();
    currentMode = mode;
    Object.keys(modeButtons).forEach((key) => {
      const selected = key === mode;
      modeButtons[key].classList.toggle("active", selected);
      modeButtons[key].setAttribute("aria-selected", String(selected));
      modePanels[key].hidden = !selected;
    });
    if (mode !== "conductor") stopCamera();
    formStatus.textContent = mode === "conductor"
      ? "Check the sample Travel ID, enter the journey details and confirm to preview."
      : "Enter journey details and confirm to preview a demo ticket.";
  }

  function invalidateTicketPreview() {
    currentTicket = null;
    ticketPlaceholder.hidden = false;
    ticketDetails.hidden = true;
    ticketQr.replaceChildren();
    previewState.textContent = "NOT GENERATED";
    previewState.classList.remove("ready");
    downloadTicketButton.disabled = true;
    printTicketButton.disabled = true;
    shareTicketButton.disabled = true;
    actionStatus.textContent = "Journey details changed. Preview the ticket again to refresh it.";
  }

  function formatDate(value) {
    if (!value) return "Not available";
    let date;
    if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      date = new Date(`${value}T00:00:00`);
    } else {
      const sampleDate = value.match(/^(\d{1,2})\s+([A-Za-z]{3})\s+(\d{4})$/);
      if (sampleDate) {
        const month = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"]
          .indexOf(sampleDate[2].toLocaleLowerCase());
        date = month < 0 ? new Date(NaN) : new Date(Number(sampleDate[3]), month, Number(sampleDate[1]));
      } else {
        date = new Date(value);
      }
    }
    return Number.isNaN(date.getTime())
      ? "Not available"
      : new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(date);
  }

  function getSelectedLocation(select, input) {
    return select.value || input.value.trim();
  }

  function getSelectedRouteName(routeRecord) {
    if (!routeRecord) return "Route information currently unavailable.";
    const route = routeRecord.route;
    const routeName = route.name || (route.routeNumber ? `Route ${route.routeNumber}` : "Unnamed route");
    return `${routeRecord.mandal.name} · ${routeName}`;
  }

  function makeTicketReference() {
    const bytes = new Uint8Array(4);
    if (window.crypto?.getRandomValues) window.crypto.getRandomValues(bytes);
    else bytes.forEach((_, index) => { bytes[index] = Math.floor(Math.random() * 256); });
    const suffix = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("").toUpperCase();
    return `SM-TKT-DEMO-${suffix}`;
  }

  function readPassengerId() {
    return currentMode === "passenger"
      ? demo?.passenger?.travelId || ""
      : conductorTravelIdInput.value.trim();
  }

  function validateTicketForm() {
    const origin = getSelectedLocation(originSelect, originManual);
    const destination = getSelectedLocation(destinationSelect, destinationManual);
    const count = Number(passengerCount.value);
    if (!origin || !destination) {
      formStatus.textContent = "Enter or select both a starting location and destination.";
      return null;
    }
    if (origin.toLocaleLowerCase() === destination.toLocaleLowerCase()) {
      formStatus.textContent = "Starting location and destination must be different.";
      return null;
    }
    if (!journeyDate.value || Number.isNaN(new Date(`${journeyDate.value}T00:00:00`).getTime())) {
      formStatus.textContent = "Select a valid journey date for the demo preview.";
      journeyDate.focus();
      return null;
    }
    if (!Number.isInteger(count) || count < 1 || count > 6) {
      formStatus.textContent = "Passenger count must be between 1 and 6 for this demo.";
      passengerCount.focus();
      return null;
    }
    if (!confirmJourney.checked) {
      formStatus.textContent = "Confirm that these details are for a demonstration preview.";
      confirmJourney.focus();
      return null;
    }
    if (!readPassengerId()) {
      formStatus.textContent = "A demo Travel ID is required.";
      return null;
    }
    if (currentMode === "conductor" && !conductorDemoMatched) {
      formStatus.textContent = "Check the fixed demo ID before preparing a conductor-assisted preview.";
      conductorTravelIdInput.focus();
      return null;
    }
    return { origin, destination, count };
  }

  function createTicketData(details, overrides = {}) {
    const routeRecord = overrides.routeRecord === undefined ? selectedRouteRecord() : overrides.routeRecord;
    const passengerId = overrides.passengerId || readPassengerId() || demo?.passenger?.travelId || "Demo ID unavailable";
    return {
      reference: overrides.reference || makeTicketReference(),
      passengerId,
      passengerName: demo?.passenger?.name || "Demo Passenger",
      origin: details.origin,
      destination: details.destination,
      routeName: getSelectedRouteName(routeRecord),
      routeRecord,
      journeyDate: details.journeyDate || journeyDate.value,
      passengerCount: details.passengerCount || Number(passengerCount.value) || 1,
      fare: getVerifiedFare(routeRecord) || "Fare information currently unavailable.",
      mode: currentMode,
      qrPayload: ""
    };
  }

  function makeQrPayload(reference) {
    return `SMT:${reference}`;
  }

  function renderTicket(ticket) {
    if (!demo) {
      formStatus.textContent = "The local demo QR utility did not load. Reload the page before creating a preview.";
      return false;
    }
    try {
      const qrPayload = makeQrPayload(ticket.reference);
      const qrSvg = demo.createQrSvg(qrPayload, "QR code containing only a non-sensitive demo ticket reference");
      ticket.qrPayload = qrPayload;
      ticket.qrSvg = qrSvg;
      currentTicket = ticket;
      document.getElementById("ticketReference").textContent = ticket.reference;
      document.getElementById("ticketOrigin").textContent = ticket.origin;
      document.getElementById("ticketDestination").textContent = ticket.destination;
      document.getElementById("ticketPassengerId").textContent = ticket.passengerId;
      document.getElementById("ticketPassengerCount").textContent = String(ticket.passengerCount);
      document.getElementById("ticketRoute").textContent = ticket.routeName;
      document.getElementById("ticketJourneyDate").textContent = formatDate(ticket.journeyDate);
      document.getElementById("ticketFare").textContent = ticket.fare;
      ticketQr.replaceChildren();
      ticketQr.insertAdjacentHTML("afterbegin", qrSvg);
      ticketPlaceholder.hidden = true;
      ticketDetails.hidden = false;
      previewState.textContent = "PREVIEW · NOT ISSUED";
      previewState.classList.add("ready");
      downloadTicketButton.disabled = false;
      printTicketButton.disabled = false;
      shareTicketButton.disabled = false;
      actionStatus.textContent = "Preview created locally. No official ticket was issued or saved.";
      return true;
    } catch (error) {
      console.error("Could not create the local demo ticket QR.", error);
      formStatus.textContent = "The demo QR could not be generated. No ticket preview was created.";
      return false;
    }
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

  function makeTicketSvg(ticket) {
    const matrix = demo.createQrMatrix(ticket.qrPayload);
    const qrSize = matrix.length + 8;
    const qrPath = demo.qrPath(matrix);
    const fields = {
      reference: escapeXml(ticket.reference),
      origin: escapeXml(ticket.origin),
      destination: escapeXml(ticket.destination),
      passengerId: escapeXml(ticket.passengerId),
      routeName: escapeXml(ticket.routeName),
      journeyDate: escapeXml(formatDate(ticket.journeyDate)),
      passengerCount: escapeXml(ticket.passengerCount),
      fare: escapeXml(ticket.fare)
    };
    return `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="700" viewBox="0 0 1000 700">
      <defs><linearGradient id="ticket-bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#10253E"/><stop offset=".7" stop-color="#073B73"/><stop offset="1" stop-color="#075792"/></linearGradient><radialGradient id="ticket-glow"><stop stop-color="#08BBD0" stop-opacity=".42"/><stop offset="1" stop-color="#08BBD0" stop-opacity="0"/></radialGradient></defs>
      <rect x="4" y="4" width="992" height="692" rx="34" fill="url(#ticket-bg)"/>
      <circle cx="870" cy="70" r="250" fill="url(#ticket-glow)"/>
      <circle cx="82" cy="77" r="34" fill="none" stroke="#8BEAF0" stroke-opacity=".8" stroke-width="2"/>
      <path d="M66 91V64l16 13 16-13v27M82 51v24" fill="none" stroke="#8BEAF0" stroke-linecap="round" stroke-linejoin="round" stroke-width="5"/>
      <text x="130" y="72" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="26" font-weight="700">SMART MOVE</text>
      <text x="130" y="99" fill="#C5E8F0" font-family="Arial,sans-serif" font-size="14" letter-spacing="3">IN WEB</text>
      <rect x="790" y="47" width="150" height="43" rx="21" fill="none" stroke="#8BEAF0" stroke-width="2"/>
      <text x="865" y="74" fill="#A7F2F1" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="700">DEMO · NOT VALID</text>
      <path d="M54 132h892" stroke="#FFFFFF" stroke-opacity=".27"/>
      <text x="55" y="174" fill="#9CECF0" font-family="Arial,sans-serif" font-size="13" font-weight="700" letter-spacing="2">DEMO TICKET REFERENCE</text>
      <text x="55" y="210" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="24" font-weight="700">${fields.reference}</text>
      <text x="55" y="270" fill="#9CECF0" font-family="Arial,sans-serif" font-size="12" font-weight="700" letter-spacing="2">FROM</text>
      <text x="55" y="305" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="25" font-weight="700">${fields.origin}</text>
      <text x="55" y="365" fill="#9CECF0" font-family="Arial,sans-serif" font-size="12" font-weight="700" letter-spacing="2">TO</text>
      <text x="55" y="400" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="25" font-weight="700">${fields.destination}</text>
      <text x="55" y="465" fill="#9CECF0" font-family="Arial,sans-serif" font-size="12" font-weight="700" letter-spacing="2">PASSENGER TRAVEL ID</text>
      <text x="55" y="495" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="19" font-weight="700">${fields.passengerId}</text>
      <text x="55" y="548" fill="#9CECF0" font-family="Arial,sans-serif" font-size="12" font-weight="700" letter-spacing="2">ROUTE</text>
      <text x="55" y="575" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="15">${fields.routeName}</text>
      <text x="500" y="548" fill="#9CECF0" font-family="Arial,sans-serif" font-size="12" font-weight="700" letter-spacing="2">JOURNEY DATE · PASSENGERS</text>
      <text x="500" y="575" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="15">${fields.journeyDate} · ${fields.passengerCount}</text>
      <text x="55" y="630" fill="#9CECF0" font-family="Arial,sans-serif" font-size="12" font-weight="700" letter-spacing="2">FARE</text>
      <text x="110" y="630" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="14">${fields.fare}</text>
      <rect x="770" y="175" width="172" height="172" rx="12" fill="#FFFFFF"/>
      <svg x="778" y="183" width="156" height="156" viewBox="0 0 ${qrSize} ${qrSize}" shape-rendering="crispEdges"><path d="${qrPath}" fill="#10253E"/></svg>
      <text x="856" y="368" fill="#A7F2F1" text-anchor="middle" font-family="Arial,sans-serif" font-size="11" font-weight="700">DEMO TICKET ID ONLY</text>
      <text x="856" y="390" fill="#D3EAF1" text-anchor="middle" font-family="Arial,sans-serif" font-size="9">No passenger details in QR</text>
      <rect x="570" y="420" width="372" height="50" rx="11" fill="#A7F2F1"/>
      <text x="756" y="451" fill="#10253E" text-anchor="middle" font-family="Arial,sans-serif" font-size="16" font-weight="800">DEMO TICKET – NOT VALID FOR TRAVEL</text>
      <text x="500" y="605" fill="#C5E8F0" font-family="Arial,sans-serif" font-size="11">Preview only · no official ticket issued</text>
    </svg>`;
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

  function makeShareSummary(ticket) {
    return `SMART MOVE demo ticket preview ${ticket.reference}\n${ticket.origin} to ${ticket.destination}\nDate: ${formatDate(ticket.journeyDate)} · Passengers: ${ticket.passengerCount}\nDEMO TICKET – NOT VALID FOR TRAVEL. No official ticket has been issued.`;
  }

  function makeHistoryTicket(journey, index) {
    const routeRecord = routeRecords.find(({ route }) => {
      const routeStops = getRouteStops(route).map((stop) => stop.toLocaleLowerCase());
      const routeOrigin = (route.startingPoint || route.startPoint || routeStops[0] || "").toLocaleLowerCase();
      const routeDestination = (route.destination || routeStops[routeStops.length - 1] || "").toLocaleLowerCase();
      return routeOrigin === journey.origin.toLocaleLowerCase()
        && routeDestination === journey.destination.toLocaleLowerCase();
    }) || null;
    const ticket = createTicketData({
      origin: journey.origin,
      destination: journey.destination,
      journeyDate: journey.date,
      passengerCount: 1
    }, {
      reference: `SM-TKT-DEMO-${String(index + 1).padStart(3, "0")}`,
      passengerId: demo.passenger.travelId,
      routeRecord
    });
    return renderTicket(ticket);
  }

  function renderHistory() {
    ticketHistoryBody.replaceChildren();
    if (!demo?.passenger?.journeys?.length) {
      const row = document.createElement("tr");
      const cell = document.createElement("td");
      cell.colSpan = 5;
      cell.textContent = "No sample ticket history is available.";
      row.append(cell);
      ticketHistoryBody.append(row);
      return;
    }
    demo.passenger.journeys.forEach((journey, index) => {
      const row = document.createElement("tr");
      const reference = `SM-TKT-DEMO-${String(index + 1).padStart(3, "0")}`;
      const values = [reference, `${journey.origin} → ${journey.destination}`, journey.date];
      values.forEach((value) => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.append(cell);
      });
      const statusCell = document.createElement("td");
      const status = document.createElement("span");
      status.className = "history-status";
      status.textContent = "Sample · not issued";
      statusCell.append(status);
      const actionCell = document.createElement("td");
      const viewButton = document.createElement("button");
      viewButton.type = "button";
      viewButton.className = "view-ticket-button";
      viewButton.dataset.historyIndex = String(index);
      viewButton.textContent = "View Ticket";
      actionCell.append(viewButton);
      row.append(statusCell, actionCell);
      ticketHistoryBody.append(row);
    });
  }

  function showConductorResult(success, message) {
    conductorDemoMatched = success;
    conductorIdResult.classList.toggle("verified-demo", success);
    conductorIdTitle.textContent = success ? "Demo ID recognized · not verified" : "Demo ID not checked";
    conductorIdMessage.textContent = message;
  }

  function verifyConductorDemoId() {
    const passenger = demo?.passenger;
    if (!passenger) {
      showConductorResult(false, "Demo ID data did not load. No passenger check was performed.");
      return;
    }
    const entered = conductorTravelIdInput.value.trim().toLocaleUpperCase();
    const accepted = [passenger.travelId, passenger.qrPayload].map((value) => value.toLocaleUpperCase());
    if (accepted.includes(entered)) {
      conductorTravelIdInput.value = passenger.travelId;
      showConductorResult(true, `${passenger.name} matches fixed sample data in this browser only. This is not real passenger verification.`);
    } else {
      showConductorResult(false, "Only the fixed demo identifier is accepted. No passenger database is connected.");
    }
  }

  function stopCamera(updateStatus = false) {
    if (scanFrame) window.cancelAnimationFrame(scanFrame);
    scanFrame = 0;
    if (cameraStream) {
      cameraStream.getTracks().forEach((track) => track.stop());
      cameraStream = null;
    }
    cameraPreview.srcObject = null;
    cameraPreview.hidden = true;
    cameraPlaceholder.hidden = false;
    stopScannerButton.hidden = true;
    startScannerButton.disabled = false;
    if (updateStatus) scannerStatus.textContent = "Camera stopped. Enter the demo ID manually if needed.";
  }

  async function scanNextFrame() {
    if (!cameraStream || !barcodeDetector) return;
    try {
      if (cameraPreview.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
        const codes = await barcodeDetector.detect(cameraPreview);
        if (codes.length) {
          conductorTravelIdInput.value = codes[0].rawValue;
          stopCamera();
          scannerStatus.textContent = "QR content read. Select Check demo ID to see the local demo result.";
          conductorTravelIdInput.focus();
          return;
        }
      }
    } catch (error) {
      console.error("The browser could not read the demo QR image.", error);
      stopCamera();
      scannerStatus.textContent = "QR reading stopped. Use manual demo ID entry instead.";
      return;
    }
    scanFrame = window.requestAnimationFrame(scanNextFrame);
  }

  async function startCameraScan() {
    if (!window.BarcodeDetector || !navigator.mediaDevices?.getUserMedia) {
      scannerStatus.textContent = "Camera QR scanning is not configured or supported in this browser. Enter the demo ID manually.";
      return;
    }
    startScannerButton.disabled = true;
    scannerStatus.textContent = "Requesting camera permission. Allow it only if you want to scan the demo QR.";
    try {
      barcodeDetector = new window.BarcodeDetector({ formats: ["qr_code"] });
      cameraStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" }, audio: false });
      cameraPreview.srcObject = cameraStream;
      cameraPreview.hidden = false;
      cameraPlaceholder.hidden = true;
      stopScannerButton.hidden = false;
      await cameraPreview.play();
      scannerStatus.textContent = "Camera active. Hold the non-sensitive demo QR in the preview.";
      scanFrame = window.requestAnimationFrame(scanNextFrame);
    } catch (error) {
      console.error("Could not start the optional ticket demo scanner.", error);
      stopCamera();
      scannerStatus.textContent = error.name === "NotAllowedError"
        ? "Camera permission was denied. You can enter the demo ID manually."
        : "Camera scanning could not start in this browser. Use manual demo ID entry.";
    }
  }

  function initialize() {
    if (!demo) {
      document.getElementById("passengerName").textContent = "Demo passenger data unavailable";
      document.getElementById("passengerTravelId").textContent = "Travel ID unavailable";
      document.getElementById("passengerModeButton").disabled = true;
      document.getElementById("conductorModeButton").disabled = true;
      document.getElementById("previewTicketButton").disabled = true;
      formStatus.textContent = "The local demo Travel ID data did not load. Ticket previews are disabled.";
      renderHistory();
      return;
    }

    document.getElementById("passengerName").textContent = demo.passenger.name;
    document.getElementById("passengerTravelId").textContent = demo.passenger.travelId;
    const now = new Date();
    const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    journeyDate.value = localDate;
    initializeRoutes();
    updateFareDisplay();
    renderHistory();
  }

  modeButtons.passenger.addEventListener("click", () => setMode("passenger"));
  modeButtons.conductor.addEventListener("click", () => setMode("conductor"));

  routeSelect.addEventListener("change", () => {
    updateLocationControls(selectedRouteRecord());
    updateFareDisplay();
    if (currentTicket) invalidateTicketPreview();
  });

  [originSelect, destinationSelect, originManual, destinationManual, journeyDate, passengerCount, confirmJourney]
    .forEach((field) => {
      field.addEventListener("input", () => {
        if (currentTicket) invalidateTicketPreview();
      });
      field.addEventListener("change", () => {
        if (currentTicket) invalidateTicketPreview();
      });
    });

  document.getElementById("ticketForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const details = validateTicketForm();
    if (!details) {
      if (currentTicket) invalidateTicketPreview();
      return;
    }
    const ticket = createTicketData({
      ...details,
      journeyDate: journeyDate.value,
      passengerCount: Number(passengerCount.value)
    });
    if (renderTicket(ticket)) formStatus.textContent = "Demo ticket preview is ready. It has not been officially issued.";
  });

  document.getElementById("verifyTravelIdButton").addEventListener("click", verifyConductorDemoId);
  conductorTravelIdInput.addEventListener("input", () => {
    showConductorResult(false, "Select Check demo ID to compare against the fixed sample identifier.");
    if (currentTicket?.mode === "conductor") invalidateTicketPreview();
  });
  document.getElementById("startScannerButton").addEventListener("click", startCameraScan);
  document.getElementById("stopScannerButton").addEventListener("click", () => stopCamera(true));
  window.addEventListener("pagehide", () => stopCamera());

  document.getElementById("downloadTicketButton").addEventListener("click", () => {
    if (!currentTicket) return;
    try {
      downloadFile(`smart-move-${currentTicket.reference.toLocaleLowerCase()}.svg`, makeTicketSvg(currentTicket), "image/svg+xml");
      actionStatus.textContent = "Demo ticket SVG download started. It is not a valid travel ticket.";
    } catch (error) {
      console.error("Could not download the local demo ticket.", error);
      actionStatus.textContent = "Ticket download could not start. Please try again.";
    }
  });

  document.getElementById("printTicketButton").addEventListener("click", () => {
    if (!currentTicket) return;
    window.print();
  });

  document.getElementById("shareTicketButton").addEventListener("click", () => {
    if (!currentTicket) return;
    shareMessage.value = makeShareSummary(currentTicket);
    shareStatus.textContent = "No message has been sent.";
    shareDialog.showModal();
  });

  document.getElementById("copyShareButton").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(shareMessage.value);
      shareStatus.textContent = "Demo summary copied to clipboard. It was not sent.";
    } catch (error) {
      console.error("Could not copy the demo ticket message.", error);
      shareMessage.focus();
      shareMessage.select();
      shareStatus.textContent = "Clipboard access is unavailable. The demo message is selected so you can copy it manually.";
    }
  });

  document.getElementById("closeShareButton").addEventListener("click", () => shareDialog.close());

  ticketHistoryBody.addEventListener("click", (event) => {
    const button = event.target.closest("[data-history-index]");
    if (!button || !demo?.passenger?.journeys) return;
    const index = Number(button.dataset.historyIndex);
    const journey = demo.passenger.journeys[index];
    if (!journey) return;
    setMode("passenger");
    const rendered = makeHistoryTicket(journey, index);
    if (rendered) {
      formStatus.textContent = "Opened a sample history preview. It is not an issued ticket.";
      document.getElementById("previewHeading").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  initialize();
});
