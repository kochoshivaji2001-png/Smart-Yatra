document.addEventListener("DOMContentLoaded", () => {
  const demo = window.SMART_MOVE_TRAVEL_ID_DEMO;
  const mandals = Array.isArray(window.SMART_MOVE_MANDALS) ? window.SMART_MOVE_MANDALS : [];
  const sidebar = document.querySelector(".sidebar");
  const navToggle = document.getElementById("navToggle");
  const navLinks = [...document.querySelectorAll(".nav-link")];
  const notificationButton = document.getElementById("notificationButton");
  const notificationPanel = document.getElementById("notificationPanel");
  const dutyToggle = document.getElementById("dutyToggle");
  const dutyStatusText = document.getElementById("dutyStatusText");
  const profileDutyStatus = document.getElementById("profileDutyStatus");
  const routeSelect = document.getElementById("routeSelect");
  const routeSummary = document.getElementById("routeSummary");
  const routeStopsList = document.getElementById("routeStopsList");
  const travelIdInput = document.getElementById("travelIdInput");
  const verificationResult = document.getElementById("verificationResult");
  const verificationSymbol = document.getElementById("verificationSymbol");
  const verificationTitle = document.getElementById("verificationTitle");
  const verificationMessage = document.getElementById("verificationMessage");
  const passengerTableBody = document.getElementById("passengerTableBody");
  const ticketTravelId = document.getElementById("ticketTravelId");
  const ticketStart = document.getElementById("ticketStart");
  const ticketEnd = document.getElementById("ticketEnd");
  const generateTicketButton = document.getElementById("generateTicketButton");
  const ticketPreview = document.getElementById("ticketPreview");
  const ticketForm = document.getElementById("ticketForm");
  const ticketStatus = document.getElementById("ticketStatus");
  const ticketGenerated = document.querySelector(".ticket-generated");
  const ticketEmpty = document.querySelector(".ticket-empty");
  const cameraPreview = document.getElementById("cameraPreview");
  const cameraPlaceholder = document.getElementById("cameraPlaceholder");
  const startScannerButton = document.getElementById("startScannerButton");
  const stopScannerButton = document.getElementById("stopScannerButton");
  const scannerStatus = document.getElementById("scannerStatus");

  let passengerDemoMatched = false;
  let cameraStream = null;
  let barcodeDetector = null;
  let scanFrame = 0;

  const journeys = mandals.flatMap((mandal) => {
    if (!Array.isArray(mandal.routes)) return [];
    return mandal.routes.map((route) => ({ mandal, route }));
  });

  function setDutyStatus(onDuty) {
    dutyToggle.setAttribute("aria-pressed", String(onDuty));
    dutyStatusText.textContent = onDuty ? "On duty · Demo" : "Off duty · Demo";
    profileDutyStatus.textContent = dutyStatusText.textContent;
  }

  function updateActiveNavigation() {
    const currentId = window.location.hash.slice(1) || "overview";
    navLinks.forEach((link) => {
      const active = link.hash.slice(1) === currentId;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  function closeMobileNavigation() {
    sidebar.classList.remove("nav-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open dashboard navigation");
  }

  function makeRouteStops(route) {
    const explicitStops = Array.isArray(route.stops) ? route.stops : [];
    if (explicitStops.length) {
      return explicitStops.map((stop) => typeof stop === "string" ? stop : stop?.name).filter(Boolean);
    }

    const origin = route.startingPoint || route.startPoint || "";
    const destination = route.destination || "";
    const intermediateStops = Array.isArray(route.intermediateStops)
      ? route.intermediateStops.map((stop) => typeof stop === "string" ? stop : stop?.name).filter(Boolean)
      : [];
    return [...(origin ? [origin] : []), ...intermediateStops, ...(destination ? [destination] : [])];
  }

  function renderSelectedRoute(routeIndex) {
    const selected = journeys[Number(routeIndex)];
    if (!selected) return;
    const { mandal, route } = selected;
    const stops = makeRouteStops(route);
    const origin = route.startingPoint || route.startPoint || stops[0] || "Not available";
    const destination = route.destination || stops[stops.length - 1] || "Not available";
    const routeName = route.name || (route.routeNumber ? `Route ${route.routeNumber}` : "Unnamed route");

    routeSummary.replaceChildren();
    const title = document.createElement("strong");
    title.textContent = `${routeName} · ${mandal.name}`;
    const detail = document.createElement("p");
    detail.textContent = `Starting point: ${origin} · Destination: ${destination}`;
    routeSummary.append(title, detail);

    routeStopsList.replaceChildren();
    if (!stops.length) {
      const emptyStop = document.createElement("li");
      emptyStop.className = "empty-stop";
      emptyStop.textContent = "This route does not include verified stop-by-stop information.";
      routeStopsList.append(emptyStop);
    } else {
      stops.forEach((stop) => {
        const item = document.createElement("li");
        item.textContent = stop;
        routeStopsList.append(item);
      });
    }
    document.getElementById("overviewRoute").textContent = routeName;
    document.getElementById("activeRouteName").textContent = routeName;
    document.getElementById("journeyStart").textContent = origin;
    document.getElementById("journeyDestination").textContent = destination;
    document.getElementById("currentStop").textContent = "Not available from route data";
    document.getElementById("upcomingStop").textContent = "Not available from route data";
    document.getElementById("journeyStatus").textContent = "Route loaded · no live bus feed";
    document.getElementById("profileRoute").textContent = `${routeName} · ${mandal.name}`;
    document.getElementById("boardingReminder").textContent = "Use only a boarding stop that appears in the verified stop sequence.";
    document.getElementById("destinationReminder").textContent = `Route destination: ${destination}. Live destination reminders are not connected.`;
  }

  function populateRouteOptions() {
    routeSelect.replaceChildren();
    if (!journeys.length) {
      routeSelect.add(new Option("No verified routes are currently loaded", ""));
      routeSelect.disabled = true;
      return;
    }
    routeSelect.disabled = false;
    routeSelect.add(new Option("Select a verified route", ""));
    journeys.forEach(({ mandal, route }, index) => {
      const routeName = route.name || (route.routeNumber ? `Route ${route.routeNumber}` : "Unnamed route");
      routeSelect.add(new Option(`${mandal.name} · ${routeName}`, String(index)));
    });
    routeSummary.innerHTML = "";
    const title = document.createElement("strong");
    title.textContent = "Select a route to view its verified details.";
    routeSummary.append(title);
    routeSelect.addEventListener("change", () => {
      if (routeSelect.value) renderSelectedRoute(routeSelect.value);
    });
  }

  function setVerificationResult(kind, title, message) {
    verificationResult.className = `verification-result ${kind}-result`;
    verificationSymbol.textContent = kind === "success" ? "✓" : kind === "failure" ? "!" : "i";
    verificationTitle.textContent = title;
    verificationMessage.textContent = message;
  }

  function setTicketAvailability() {
    const enabled = passengerDemoMatched && ticketStart.value.trim() && ticketEnd.value.trim();
    generateTicketButton.disabled = !enabled;
    if (!passengerDemoMatched) {
      ticketStatus.textContent = "Check the sample ID and enter both stops to enable the preview.";
    } else if (!ticketStart.value.trim() || !ticketEnd.value.trim()) {
      ticketStatus.textContent = "Enter a starting stop and destination for the local demo preview.";
    } else {
      ticketStatus.textContent = "Ready to create a local demo ticket preview. No ticket will be issued.";
    }
  }

  function renderDemoPassenger() {
    const passenger = demo?.passenger;
    if (!passenger) return;
    const sampleJourney = passenger.journeys?.[0];
    passengerTableBody.replaceChildren();
    const row = document.createElement("tr");
    const values = [
      passenger.travelId,
      passenger.name,
      sampleJourney?.origin || "Not available",
      sampleJourney?.destination || "Not available"
    ];
    values.forEach((value) => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.append(cell);
    });
    const statusCell = document.createElement("td");
    const status = document.createElement("span");
    status.className = "table-status";
    status.textContent = "Demo match · not real verification";
    statusCell.append(status);
    row.append(statusCell);
    passengerTableBody.append(row);

    ticketTravelId.value = passenger.travelId;
    ticketStart.value = sampleJourney?.origin || "";
    ticketEnd.value = sampleJourney?.destination || "";
    setTicketAvailability();
  }

  function resetTicketPreview() {
    ticketGenerated.hidden = true;
    ticketEmpty.hidden = false;
  }

  function clearPassengerSession() {
    passengerTableBody.replaceChildren();
    const row = document.createElement("tr");
    row.className = "empty-row";
    const cell = document.createElement("td");
    cell.colSpan = 5;
    cell.textContent = "No demo passenger checked in this session.";
    row.append(cell);
    passengerTableBody.append(row);
    ticketTravelId.value = "";
    resetTicketPreview();
  }

  function checkDemoId(value) {
    const passenger = demo?.passenger;
    if (!passenger) {
      passengerDemoMatched = false;
      setVerificationResult("failure", "Demo data unavailable", "The sample ID data did not load. No passenger verification was performed.");
      setTicketAvailability();
      return;
    }
    const normalized = value.trim().toLocaleUpperCase();
    const validValues = [passenger.travelId, passenger.qrPayload].map((item) => item.toLocaleUpperCase());
    if (!normalized || !validValues.includes(normalized)) {
      passengerDemoMatched = false;
      clearPassengerSession();
      setVerificationResult(
        "failure",
        normalized ? "No matching demo ID" : "Enter a demo ID",
        "Only the fixed sample identifier is accepted. No real passenger database is connected and no real person was checked."
      );
      setTicketAvailability();
      return;
    }
    passengerDemoMatched = true;
    setVerificationResult(
      "success",
      "Demo identifier recognized",
      `${passenger.name} matches fixed sample data in this browser only. This is not real passenger verification.`
    );
    renderDemoPassenger();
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
    if (updateStatus) scannerStatus.textContent = "Camera stopped. You can enter the demo ID manually.";
  }

  async function scanNextFrame() {
    if (!cameraStream || !barcodeDetector) return;
    try {
      if (cameraPreview.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
        const codes = await barcodeDetector.detect(cameraPreview);
        if (codes.length) {
          travelIdInput.value = codes[0].rawValue;
          stopCamera();
          scannerStatus.textContent = "QR content read. Select Check Demo ID to see the local demo result.";
          travelIdInput.focus();
          return;
        }
      }
    } catch (error) {
      console.error("Demo QR scanning stopped because the browser could not read the image.", error);
      stopCamera();
      scannerStatus.textContent = "QR scanning stopped because the browser could not read this image. Use manual demo ID entry.";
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
    scannerStatus.textContent = "Requesting camera access. Allow it only if you want to scan the demo QR.";
    try {
      barcodeDetector = new window.BarcodeDetector({ formats: ["qr_code"] });
      cameraStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" }, audio: false });
      cameraPreview.srcObject = cameraStream;
      cameraPreview.hidden = false;
      cameraPlaceholder.hidden = true;
      stopScannerButton.hidden = false;
      await cameraPreview.play();
      scannerStatus.textContent = "Camera active. Hold the demo QR code inside the preview.";
      scanFrame = window.requestAnimationFrame(scanNextFrame);
    } catch (error) {
      console.error("Could not start the optional demo camera scanner.", error);
      stopCamera();
      scannerStatus.textContent = error.name === "NotAllowedError"
        ? "Camera permission was denied. You can still enter the demo ID manually."
        : "Camera scanning could not start in this browser. Use manual demo ID entry.";
    }
  }

  function generateDemoTicket() {
    if (!passengerDemoMatched || !ticketStart.value.trim() || !ticketEnd.value.trim()) return;
    const passenger = demo.passenger;
    ticketEmpty.hidden = true;
    ticketGenerated.hidden = false;
    document.getElementById("previewTravelId").textContent = passenger.travelId;
    document.getElementById("previewStart").textContent = ticketStart.value.trim();
    document.getElementById("previewEnd").textContent = ticketEnd.value.trim();
    document.getElementById("previewTime").textContent = `Created locally for demonstration · ${new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" }).format(new Date())}`;
    ticketStatus.textContent = "Demo preview created in this page only. Nothing was issued or saved.";
  }

  document.getElementById("todayLabel").textContent = `${new Intl.DateTimeFormat("en", { dateStyle: "full" }).format(new Date())} · Dashboard values are sample data.`;
  populateRouteOptions();
  updateActiveNavigation();

  navToggle.addEventListener("click", () => {
    const isOpen = sidebar.classList.toggle("nav-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close dashboard navigation" : "Open dashboard navigation");
  });
  navLinks.forEach((link) => link.addEventListener("click", closeMobileNavigation));
  window.addEventListener("hashchange", updateActiveNavigation);

  notificationButton.addEventListener("click", () => {
    const isExpanded = notificationButton.getAttribute("aria-expanded") === "true";
    notificationButton.setAttribute("aria-expanded", String(!isExpanded));
    notificationPanel.hidden = isExpanded;
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".notification-wrap")) {
      notificationPanel.hidden = true;
      notificationButton.setAttribute("aria-expanded", "false");
    }
  });

  dutyToggle.addEventListener("click", () => {
    setDutyStatus(dutyToggle.getAttribute("aria-pressed") !== "true");
  });

  document.getElementById("travelIdForm").addEventListener("submit", (event) => {
    event.preventDefault();
    checkDemoId(travelIdInput.value);
  });
  document.getElementById("useDemoIdButton").addEventListener("click", () => {
    if (!demo?.passenger) {
      scannerStatus.textContent = "The sample ID could not be loaded. Reload this demonstration page and try again.";
      return;
    }
    travelIdInput.value = demo.passenger.travelId;
    checkDemoId(travelIdInput.value);
  });
  startScannerButton.addEventListener("click", startCameraScan);
  stopScannerButton.addEventListener("click", () => stopCamera(true));
  window.addEventListener("pagehide", () => stopCamera());

  [ticketStart, ticketEnd].forEach((input) => input.addEventListener("input", setTicketAvailability));
  ticketForm.addEventListener("submit", (event) => {
    event.preventDefault();
    generateDemoTicket();
  });
});
