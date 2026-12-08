document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const mandalId = params.get("mandal");
  const routeId = params.get("route");
  const boardingStopId = params.get("stop");
  const mandal = (window.SMART_MOVE_MANDALS || []).find((item) => item.id === mandalId);
  const route = mandal?.routes.find((item) => item.id === routeId) || null;
  const routeStops = route && Array.isArray(route.stops) ? route.stops : [];
  const tracking = route?.tracking || null;
  const busLocation = tracking?.location || tracking || null;
  const hasBusCoordinates = Number.isFinite(busLocation?.latitude)
    && Number.isFinite(busLocation?.longitude);
  const boardingStop = mandal?.busStops.find((stop) => stop.id === boardingStopId)
    || routeStops.find((stop) => stop.id === boardingStopId)
    || null;
  let passengerLocation = null;
  let activeView = "map";

  const statusElement = document.getElementById("trackingStatus");
  const statusText = document.getElementById("trackingStatusText");
  const locationFeedback = document.getElementById("locationFeedback");
  const mapCanvas = document.getElementById("trackingMap");
  const mapEmpty = document.getElementById("trackingMapEmpty");
  const mapCaption = document.getElementById("mapCaption");
  const timeline = document.getElementById("trackingTimeline");
  const timelinePanel = document.getElementById("timelinePanel");
  const mapPanel = document.getElementById("trackingMapPanel");
  const remainingStops = document.getElementById("remainingStops");

  function displayValue(value, fallback = "Not available") {
    return value === undefined || value === null || value === "" ? fallback : String(value);
  }

  function routeEndpoints() {
    return {
      start: route?.startingPoint || route?.startPoint || routeStops[0]?.name || "",
      destination: route?.destination || routeStops[routeStops.length - 1]?.name || ""
    };
  }

  function findStop(stopId) {
    return routeStops.find((stop) => stop.id === stopId) || null;
  }

  function currentStopIndex() {
    const currentStopId = tracking?.currentStopId || tracking?.currentStop?.id;
    return currentStopId ? routeStops.findIndex((stop) => stop.id === currentStopId) : -1;
  }

  function nextStopData() {
    const nextStopId = tracking?.nextStopId || tracking?.nextStop?.id;
    if (nextStopId) return findStop(nextStopId) || tracking.nextStop;
    if (typeof tracking?.nextStop === "string") return { name: tracking.nextStop };
    const index = currentStopIndex();
    return index >= 0 ? routeStops[index + 1] || null : null;
  }

  function setTrackingStatus() {
    let label = "Bus location not available";
    let className = "status-unavailable";
    if (route) {
      if (tracking?.status === "live" && hasBusCoordinates) {
        label = "Live tracking available";
        className = "status-live";
      } else if (hasBusCoordinates) {
        label = "Last location received";
        className = "status-stale";
      } else {
        label = "Tracking temporarily unavailable";
        className = "status-unavailable";
      }
    }

    statusElement.className = `tracking-status ${className}`;
    statusText.textContent = label;
  }

  function formatLastUpdated(value) {
    if (!value) return "Not available";
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleString();
  }

  function updateInformationPanel() {
    const endpoints = routeEndpoints();
    const nextStop = nextStopData();
    const liveStop = tracking?.currentStopId ? findStop(tracking.currentStopId) : null;
    const currentLocation = tracking?.currentLocationLabel
      || liveStop?.name
      || (hasBusCoordinates ? "GPS location received" : "Not available");
    const estimatedArrival = tracking?.estimatedArrival || route?.estimatedArrival;
    const routeName = route?.name || (route?.routeNumber ? `Route ${route.routeNumber}` : "");

    document.getElementById("busNumber").textContent = displayValue(route?.busNumber || tracking?.busNumber);
    document.getElementById("routeName").textContent = displayValue(routeName);
    document.getElementById("startingPoint").textContent = displayValue(endpoints.start);
    document.getElementById("destination").textContent = displayValue(endpoints.destination);
    document.getElementById("currentLocation").textContent = currentLocation;
    document.getElementById("nextStop").textContent = displayValue(nextStop?.name || tracking?.nextStopName);
    document.getElementById("arrivalTime").textContent = displayValue(estimatedArrival);
    document.getElementById("lastUpdated").textContent = formatLastUpdated(tracking?.lastUpdated);

    document.getElementById("boardInstruction").textContent = boardingStop?.name
      || "Choose a verified boarding stop in the route details.";
    document.getElementById("nextStopInstruction").textContent = displayValue(nextStop?.name || tracking?.nextStopName);
    const index = currentStopIndex();
    const countRemaining = index >= 0 ? Math.max(routeStops.length - index - 1, 0) : null;
    document.getElementById("remainingInstruction").textContent = countRemaining === null
      ? "Not available"
      : String(countRemaining);
    document.getElementById("destinationInstruction").textContent = displayValue(endpoints.destination);
    document.getElementById("arrivalInstruction").textContent = estimatedArrival
      ? `Estimated arrival: ${estimatedArrival}. Prepare before the destination stop.`
      : "Arrival estimate is not available. Watch for verified stop updates.";
    remainingStops.textContent = countRemaining === null
      ? "Stops remaining: not available"
      : `Stops remaining: ${countRemaining}`;

    const subtitle = document.getElementById("trackingSubtitle");
    subtitle.textContent = route
      ? `${mandal.name}, ASR District · ${displayValue(routeName, "Route details pending")}`
      : "Route and GPS data are shown only when provided by an authorised source.";
  }

  function renderTimeline() {
    timeline.replaceChildren();
    if (!route || routeStops.length === 0) {
      const empty = document.createElement("li");
      empty.className = "timeline-empty";
      empty.textContent = "Route information will be updated soon. A verified stop sequence is required to show tracking progress.";
      timeline.append(empty);
      return;
    }

    const currentIndex = currentStopIndex();
    const destinationIndex = routeStops.length - 1;
    routeStops.forEach((stop, index) => {
      const item = document.createElement("li");
      item.className = "tracking-stop";
      if (index === 0) item.classList.add("is-start");
      if (index === destinationIndex) item.classList.add("is-destination");
      if (stop.id === boardingStopId) item.classList.add("is-boarding");

      let state = "Progress unavailable";
      if (currentIndex >= 0) {
        if (index < currentIndex) {
          item.classList.add("is-passed");
          state = "Passed";
        } else if (index === currentIndex) {
          item.classList.add("is-current");
          state = "Current stop";
        } else {
          item.classList.add("is-upcoming");
          state = "Upcoming";
        }
      } else {
        item.classList.add("is-upcoming");
      }

      const marker = document.createElement("span");
      marker.className = "tracking-stop-marker";
      const content = document.createElement("div");
      const name = document.createElement("strong");
      name.textContent = stop.name;
      const note = document.createElement("small");
      if (index === 0) note.textContent = "Starting point";
      else if (index === destinationIndex) note.textContent = "Destination";
      else note.textContent = "Intermediate stop";
      if (stop.id === boardingStopId) {
        note.textContent = `${note.textContent} · Your boarding stop`;
      }
      content.append(name, note);
      const stateLabel = document.createElement("span");
      stateLabel.className = "timeline-state";
      stateLabel.textContent = state;
      item.append(marker, content, stateLabel);
      timeline.append(item);
    });
  }

  function renderMap() {
    window.SMART_MOVE_TRACKING_MAP.render({
      mapElement: mapCanvas,
      emptyElement: mapEmpty,
      captionElement: mapCaption,
      route,
      boardingStopId,
      passengerLocation
    });
  }

  function setView(view) {
    activeView = view;
    const showMap = view === "map";
    mapPanel.hidden = !showMap;
    timelinePanel.hidden = showMap;
    document.getElementById("showMapButton").classList.toggle("active", showMap);
    document.getElementById("showListButton").classList.toggle("active", !showMap);
    document.getElementById("showMapButton").setAttribute("aria-pressed", String(showMap));
    document.getElementById("showListButton").setAttribute("aria-pressed", String(!showMap));
    if (showMap) renderMap();
  }

  let passengerCount = 1;
  let totalFare = 24;
  let selectedPaymentApp = "";
  let demoTransactionId = "";

  function calculateFare() {
    const distance = Number.isFinite(route?.distanceKm) ? route.distanceKm : 8;
    const farePerPassenger = 12 + (distance * 1.5);
    totalFare = Math.round(farePerPassenger * passengerCount);
  }

  function formatRupees(amount) {
    return `₹${Number(amount).toFixed(2)}`;
  }

  function showPaymentView(viewId) {
    document.querySelectorAll(".payment-view").forEach((view) => {
      view.classList.toggle("active", view.id === viewId);
    });
  }

  function updateFareSummary() {
    const endpoints = routeEndpoints();
    calculateFare();
    document.getElementById("fareBoarding").textContent = boardingStop?.name || "Not selected";
    document.getElementById("fareDestination").textContent = endpoints.destination || "Not selected";
    document.getElementById("passengerCount").textContent = String(passengerCount);
    document.getElementById("fareAmount").textContent = formatRupees(totalFare);
    document.getElementById("payNowAmount").textContent = formatRupees(totalFare);
  }

  function makeDemoTransactionId() {
    const random = Math.floor(100000 + Math.random() * 900000);
    return `SM-DEMO-${random}`;
  }

  function makeDemoTicketNumber() {
    const random = Math.floor(1000 + Math.random() * 9000);
    return `TKT-DEMO-${random}`;
  }

  function renderDemoQr() {
    const qr = document.getElementById("demoQrCode");
    qr.replaceChildren();
    for (let row = 0; row < 11; row += 1) {
      for (let column = 0; column < 11; column += 1) {
        const finder = (row < 3 && column < 3)
          || (row < 3 && column > 7)
          || (row > 7 && column < 3);
        const border = row === 0 || column === 0 || row === 10 || column === 10;
        const pattern = ((row * 3 + column * 5 + passengerCount) % 4) === 0;
        if (finder || border || pattern) {
          const dot = document.createElement("i");
          qr.append(dot);
        } else {
          qr.append(document.createElement("b"));
        }
      }
    }
  }

  function openPaymentDemo() {
    updateFareSummary();
    document.getElementById("checkoutAmount").textContent = formatRupees(totalFare);
    showPaymentView("paymentCheckout");
    document.getElementById("paymentDialog").showModal();
  }

  document.getElementById("passengerMinus").addEventListener("click", () => {
    passengerCount = Math.max(1, passengerCount - 1);
    updateFareSummary();
  });

  document.getElementById("passengerPlus").addEventListener("click", () => {
    passengerCount = Math.min(6, passengerCount + 1);
    updateFareSummary();
  });

  document.getElementById("payNowButton").addEventListener("click", openPaymentDemo);

  document.querySelectorAll(".payment-method").forEach((method) => {
    method.addEventListener("click", () => {
      selectedPaymentApp = method.dataset.app;
      document.getElementById("processingApp").textContent = selectedPaymentApp;
      document.getElementById("processingLogo").textContent =
        selectedPaymentApp === "Google Pay" ? "G Pay"
        : selectedPaymentApp === "PhonePe" ? "Pe"
        : selectedPaymentApp === "Paytm" ? "Paytm"
        : selectedPaymentApp === "UPI QR Code" ? "QR" : "UPI";
      document.getElementById("processingAmount").textContent = formatRupees(totalFare);
      showPaymentView("paymentProcessing");
    });
  });

  document.getElementById("simulateSuccess").addEventListener("click", () => {
    demoTransactionId = makeDemoTransactionId();
    document.getElementById("successAmount").textContent = formatRupees(totalFare);
    document.getElementById("successTransactionId").textContent = demoTransactionId;
    document.getElementById("successResult").hidden = false;
    document.getElementById("failureResult").hidden = true;
    showPaymentView("paymentResult");
  });

  document.getElementById("simulateFailure").addEventListener("click", () => {
    document.getElementById("failureAmount").textContent = formatRupees(totalFare);
    document.getElementById("successResult").hidden = true;
    document.getElementById("failureResult").hidden = false;
    showPaymentView("paymentResult");
  });

  document.getElementById("tryAgainButton").addEventListener("click", () => {
    showPaymentView("paymentCheckout");
  });

  document.getElementById("continueToTicket").addEventListener("click", () => {
    const endpoints = routeEndpoints();
    const passengerName = sessionStorage.getItem("smartMoveUser") || "Garret";
    const utid = window.SMART_MOVE_TRAVEL_ID_DEMO?.passenger?.travelId || "SM-DEMO-7F3A92";
    document.getElementById("ticketBoarding").textContent = boardingStop?.name || "Not selected";
    document.getElementById("ticketDestination").textContent = endpoints.destination || "Not selected";
    document.getElementById("ticketPassengerName").textContent = passengerName;
    document.getElementById("ticketUtid").textContent = utid;
    document.getElementById("ticketDate").textContent = new Date().toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
    document.getElementById("ticketPassengerCount").textContent = String(passengerCount);
    document.getElementById("ticketNumber").textContent = makeDemoTicketNumber();
    document.getElementById("ticketFare").textContent = formatRupees(totalFare);
    renderDemoQr();
    showPaymentView("demoTicketView");
  });

  document.getElementById("ticketDoneButton").addEventListener("click", () => {
    document.getElementById("paymentDialog").close();
  });

  document.getElementById("paymentBackButton").addEventListener("click", () => {
    const activeViewElement = document.querySelector(".payment-view.active");
    if (activeViewElement?.id === "paymentProcessing" || activeViewElement?.id === "paymentResult") {
      showPaymentView("paymentCheckout");
    } else if (activeViewElement?.id === "demoTicketView") {
      showPaymentView("paymentResult");
    } else {
      document.getElementById("paymentDialog").close();
    }
  });

  document.getElementById("paymentDialog").addEventListener("click", (event) => {
    if (event.target === event.currentTarget) event.currentTarget.close();
  });

  updateFareSummary();

  function initializeTracking() {
    const endpoints = routeEndpoints();
    const routeName = route?.name || (route?.routeNumber ? `Route ${route.routeNumber}` : "");
    setTrackingStatus();
    updateInformationPanel();
    renderTimeline();
    document.getElementById("routeName").textContent = displayValue(routeName);
    document.getElementById("startingPoint").textContent = displayValue(endpoints.start);
    document.getElementById("destination").textContent = displayValue(endpoints.destination);
    mapCaption.textContent = route
      ? "Waiting for authorised GPS and route updates."
      : "Bus GPS and route details are unavailable.";

    const backLink = document.getElementById("backToRouteLink");
    if (mandal && route) {
      const stopSegment = boardingStopId ? `/stop/${encodeURIComponent(boardingStopId)}` : "";
      backLink.href = `passenger-dashboard.html#mandal/${encodeURIComponent(mandal.id)}${stopSegment}/route/${encodeURIComponent(route.id)}`;
    }
    document.title = routeName
      ? `Live Tracking · ${routeName} | SMART MOVE`
      : "Live Bus Tracking | SMART MOVE";
    setView("map");
  }

  document.getElementById("showMapButton").addEventListener("click", () => setView("map"));
  document.getElementById("showListButton").addEventListener("click", () => setView("list"));
  document.getElementById("locateMeButton").addEventListener("click", (event) => {
    const button = event.currentTarget;
    if (!navigator.geolocation) {
      locationFeedback.textContent = "Location permission is not supported by this browser.";
      return;
    }

    button.disabled = true;
    locationFeedback.textContent = "Requesting your location permission...";
    navigator.geolocation.getCurrentPosition(
      (position) => {
        passengerLocation = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        };
        locationFeedback.textContent = "Your location is shown on this map only. OpenStreetMap provides the map tiles.";
        button.disabled = false;
        if (activeView === "map") renderMap();
      },
      (error) => {
        const messages = {
          1: "Location permission was denied. You can enable it in your browser settings.",
          2: "Your location could not be determined.",
          3: "The location request timed out. Please try again."
        };
        locationFeedback.textContent = messages[error.code] || "Your location is unavailable.";
        button.disabled = false;
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 30000 }
    );
  });

  initializeTracking();
});
