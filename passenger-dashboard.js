const mandals = window.SMART_MOVE_MANDALS;

document.addEventListener("DOMContentLoaded", () => {
  const welcomeBanner = document.getElementById("welcomeBanner");
  const logoutButton = document.getElementById("logoutButton");
  const demoUser = sessionStorage.getItem("smartMoveUser");

  if (welcomeBanner) {
    welcomeBanner.textContent = demoUser
      ? `Welcome to SMART MOVE, ${demoUser}!`
      : "";
  }

  if (logoutButton) {
    logoutButton.addEventListener("click", () => {
      sessionStorage.removeItem("smartMoveUser");
      window.location.href = "index.html";
    });
  }

  const grid = document.getElementById("mandalGrid");
  const selectionView = document.getElementById("mandalSelection");
  const detailsView = document.getElementById("mandalDetails");
  const routeExplorer = document.getElementById("routeExplorer");
  const routeDetails = document.getElementById("routeDetails");
  const selectedMandalName = document.getElementById("selectedMandalName");
  const selectedMandalDescription = document.getElementById("selectedMandalDescription");
  const searchInput = document.getElementById("stopSearch");
  const clearSearchButton = document.getElementById("clearSearch");
  const villageFilter = document.getElementById("villageFilter");
  const villageChips = document.getElementById("villageChips");
  const distanceSort = document.getElementById("distanceSort");
  const listViewButton = document.getElementById("listViewButton");
  const mapViewButton = document.getElementById("mapViewButton");
  const listView = document.getElementById("listView");
  const mapView = document.getElementById("mapView");
  const stopList = document.getElementById("stopList");
  const mapCanvas = document.getElementById("stopsMap");
  const mapEmptyState = document.getElementById("mapEmptyState");
  const stopFeedback = document.getElementById("stopFeedback");
  const currentStep = document.getElementById("currentStep");
  const voiceAssistantLink = document.querySelector(".voice-assistant-nav");
  const backButton = document.getElementById("backToMandals");
  const backToStopsButton = document.getElementById("backToStops");
  const backToRoutesButton = document.getElementById("backToRoutes");
  const routeMandalSelect = document.getElementById("routeMandalSelect");
  const routeStopSelect = document.getElementById("routeStopSelect");
  const routeOriginSearch = document.getElementById("routeOriginSearch");
  const routeDestinationSearch = document.getElementById("routeDestinationSearch");
  const routeSearchForm = document.getElementById("routeSearchForm");
  const routeContext = document.getElementById("routeContext");
  const routeList = document.getElementById("routeList");
  const routeCount = document.getElementById("routeCount");
  const routeSearchFeedback = document.getElementById("routeSearchFeedback");
  const routeDetailTitle = document.getElementById("routeDetailTitle");
  const routeDetailContext = document.getElementById("routeDetailContext");
  const routeStartPoint = document.getElementById("routeStartPoint");
  const routeDestination = document.getElementById("routeDestination");
  const routeDistance = document.getElementById("routeDistance");
  const routeDuration = document.getElementById("routeDuration");
  const routeTimeline = document.getElementById("routeTimeline");
  const routeMapCanvas = document.getElementById("routeMap");
  const routeMapEmpty = document.getElementById("routeMapEmpty");
  const boardingPointSelect = document.getElementById("boardingPointSelect");
  const destinationPointSelect = document.getElementById("destinationPointSelect");
  const startDemoJourneyButton = document.getElementById("startDemoJourneyButton");
  let activeMandal = null;
  let activeRoute = null;
  let activeMap = null;
  let activeRouteMap = null;
  let activeView = "list";
  let selectedStopId = "";
  let activeJourneyStops = [];
  let journeyProgressIndex = 0;
  let demoJourneyTimer = null;

  const locationIcon = `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/>
      <circle cx="12" cy="10" r="2.5"/>
    </svg>`;
  const arrowIcon = `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14m-6-6 6 6-6 6"/>
    </svg>`;
  const routeIcon = `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/>
      <path d="M8 18h4a4 4 0 0 0 4-4V10a4 4 0 0 1 4-4"/>
    </svg>`;

  grid.innerHTML = mandals.map((mandal) => `
    <button class="mandal-card" type="button" data-mandal-id="${mandal.id}" aria-label="Explore ${mandal.name}">
      <span class="card-icon">${locationIcon}</span>
      <h2>${mandal.name}</h2>
      <p>View bus stops and routes for ${mandal.name}.</p>
      <span class="card-action">Explore ${arrowIcon}</span>
    </button>
  `).join("");

  mandals.forEach((mandal) => routeMandalSelect.add(new Option(mandal.name, mandal.id)));

  function hasCoordinates(stop) {
    return Number.isFinite(stop.latitude) && Number.isFinite(stop.longitude);
  }

  function getGoogleMapsUrl(stop) {
    const query = hasCoordinates(stop)
      ? `${stop.latitude.toFixed(6)},${stop.longitude.toFixed(6)}`
      : `${stop.name}, ${stop.village || activeMandal.name}`;
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  }

  function getVisibleStops() {
    if (!activeMandal) return [];
    const query = searchInput.value.trim().toLocaleLowerCase();
    const village = villageFilter.value;
    let stops = activeMandal.busStops.filter((stop) => {
      const matchesName = !query || stop.name.toLocaleLowerCase().includes(query);
      const matchesVillage = !village || stop.village === village;
      return matchesName && matchesVillage;
    });

    if (distanceSort.value === "name") {
      stops = stops.slice().sort((first, second) =>
        String(first.name || "").localeCompare(String(second.name || ""))
      );
    } else if (distanceSort.value === "distance") {
      stops = stops.slice().sort((first, second) => {
        const firstDistance = Number.isFinite(first.distanceKm) ? first.distanceKm : Infinity;
        const secondDistance = Number.isFinite(second.distanceKm) ? second.distanceKm : Infinity;
        return firstDistance - secondDistance;
      });
    }

    return stops;
  }

  function createEmptyState(title, message, actionLabel, actionHandler) {
    const emptyState = document.createElement("div");
    emptyState.className = "empty-state";

    const icon = document.createElement("span");
    icon.className = "empty-icon";
    icon.innerHTML = locationIcon;

    const heading = document.createElement("h3");
    heading.textContent = title;

    const description = document.createElement("p");
    description.textContent = message;

    emptyState.append(icon, heading, description);
    if (actionLabel && actionHandler) {
      const action = document.createElement("button");
      action.className = "empty-action";
      action.type = "button";
      action.textContent = actionLabel;
      action.addEventListener("click", actionHandler);
      emptyState.append(action);
    }
    return emptyState;
  }

  function appendMetadata(container, text) {
    const item = document.createElement("span");
    item.textContent = text;
    container.append(item);
  }

  function renderStopCard(stop) {
    const card = document.createElement("article");
    card.className = "stop-card";
    card.dataset.stopId = stop.id;

    const icon = document.createElement("span");
    icon.className = "stop-card-icon";
    icon.innerHTML = locationIcon;

    const info = document.createElement("div");
    info.className = "stop-card-info";
    const name = document.createElement("h3");
    name.textContent = stop.name;
    const metadata = document.createElement("div");
    metadata.className = "stop-metadata";
    if (stop.village) appendMetadata(metadata, stop.village);
    if (Number.isFinite(stop.distanceKm)) appendMetadata(metadata, `${stop.distanceKm} km`);
    if (stop.isDemo) appendMetadata(metadata, "Demo location · approximate");
    info.append(name, metadata);

    const actions = document.createElement("div");
    actions.className = "stop-actions";
    const routesButton = document.createElement("button");
    routesButton.className = "stop-action";
    routesButton.type = "button";
    routesButton.dataset.action = "routes";
    routesButton.dataset.stopId = stop.id;
    routesButton.innerHTML = `${routeIcon}View Routes`;

    const mapButton = document.createElement("button");
    mapButton.className = "stop-action";
    mapButton.type = "button";
    mapButton.dataset.action = "map";
    mapButton.dataset.stopId = stop.id;
    mapButton.disabled = !hasCoordinates(stop);
    mapButton.title = mapButton.disabled ? "Verified coordinates are not available for this stop." : "";
    mapButton.innerHTML = `${locationIcon}View on Map`;

    const googleMapsLink = document.createElement("a");
    googleMapsLink.className = "stop-action";
    googleMapsLink.href = getGoogleMapsUrl(stop);
    googleMapsLink.target = "_blank";
    googleMapsLink.rel = "noopener noreferrer";
    googleMapsLink.innerHTML = `${locationIcon}Google Maps`;

    actions.append(routesButton, mapButton, googleMapsLink);
    card.append(icon, info, actions);
    return card;
  }

  function renderList() {
    stopList.replaceChildren();
    const stops = getVisibleStops();

    if (!stops.length) {
      const hasAnyStops = activeMandal && activeMandal.busStops.length > 0;
      const filtered = searchInput.value.trim() || villageFilter.value;
      const title = hasAnyStops && filtered ? "No matching bus stops" : "No verified bus stops yet";
      const message = hasAnyStops && filtered
        ? "Try another stop name or clear the village filter."
        : `Verified bus stop information is not available for ${activeMandal.name} yet.`;
      const emptyState = createEmptyState(
        title,
        message,
        !hasAnyStops && activeMandal ? "Open Route Explorer" : "",
        !hasAnyStops && activeMandal ? () => goToRouteExplorer(activeMandal, "") : null
      );
      stopList.append(emptyState);
    } else {
      stops.forEach((stop) => stopList.append(renderStopCard(stop)));
    }

    clearSearchButton.hidden = !searchInput.value;
  }

  function showMapEmpty(message) {
    mapCanvas.replaceChildren();
    mapEmptyState.replaceChildren();
    mapEmptyState.hidden = false;

    const icon = document.createElement("span");
    icon.className = "empty-icon";
    icon.innerHTML = locationIcon;
    const heading = document.createElement("h3");
    heading.textContent = "Map locations unavailable";
    const description = document.createElement("p");
    description.textContent = message;
    mapEmptyState.append(icon, heading, description);
  }

  function renderStopMap() {
    const coordinateStops = getVisibleStops().filter(hasCoordinates);
    mapEmptyState.hidden = true;

    if (activeMap) {
      activeMap.remove();
      activeMap = null;
    }
    mapCanvas.replaceChildren();

    if (!coordinateStops.length) {
      const message = activeMandal.busStops.length
        ? "Verified map coordinates are not available for the matching bus stops."
        : `No verified bus stop coordinates are available for ${activeMandal.name} yet.`;
      showMapEmpty(message);
      return;
    }

    if (!window.L) {
      showMapEmpty("The map could not be loaded. Please check your connection and try again.");
      return;
    }

    activeMap = window.L.map(mapCanvas, { scrollWheelZoom: false });
    window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19
    }).addTo(activeMap);

    const bounds = [];
    coordinateStops.forEach((stop) => {
      const coordinates = [stop.latitude, stop.longitude];
      bounds.push(coordinates);
      const popup = document.createElement("div");
      const name = document.createElement("strong");
      name.textContent = stop.name;
      popup.append(name);
      if (stop.village) {
        const village = document.createElement("div");
        village.textContent = stop.village;
        popup.append(village);
      }
      if (stop.isDemo) {
        const demoNote = document.createElement("div");
        demoNote.textContent = "Demo location · approximate";
        popup.append(demoNote);
      }
      const googleMapsLink = document.createElement("a");
      googleMapsLink.href = getGoogleMapsUrl(stop);
      googleMapsLink.target = "_blank";
      googleMapsLink.rel = "noopener noreferrer";
      googleMapsLink.textContent = "Open in Google Maps";
      popup.append(googleMapsLink);
      window.L.marker(coordinates).addTo(activeMap).bindPopup(popup);
    });

    if (bounds.length === 1) {
      activeMap.setView(bounds[0], 14);
    } else {
      activeMap.fitBounds(bounds, { padding: [28, 28] });
    }
  }

  function updateViews() {
    renderList();
    updateVillageChipSelection();
    if (activeView === "map") renderStopMap();
  }

  function setStopView(view) {
    activeView = view;
    const showingList = view === "list";
    listView.hidden = !showingList;
    mapView.hidden = showingList;
    listViewButton.classList.toggle("active", showingList);
    mapViewButton.classList.toggle("active", !showingList);
    listViewButton.setAttribute("aria-pressed", String(showingList));
    mapViewButton.setAttribute("aria-pressed", String(!showingList));
    stopFeedback.textContent = "";
    if (!showingList) renderStopMap();
  }

  function showSelection() {
    activeMandal = null;
    selectedStopId = "";
    selectionView.hidden = false;
    detailsView.hidden = true;
    routeExplorer.hidden = true;
    routeDetails.hidden = true;
    currentStep.textContent = "STEP 1";
    updateVoiceAssistantLink(null);
    resetStopControls();
    document.title = "Choose a Mandal | SMART MOVE";
  }

  function updateRouteStopOptions(mandal, stopId) {
    routeStopSelect.replaceChildren(new Option("All stops", ""));
    mandal.busStops.forEach((stop) => routeStopSelect.add(new Option(stop.name, stop.id)));
    routeStopSelect.value = mandal.busStops.some((stop) => stop.id === stopId) ? stopId : "";
    selectedStopId = routeStopSelect.value;
  }

  function updateVoiceAssistantLink(mandal, routeId = "", stopId = "") {
    if (!mandal) {
      voiceAssistantLink.href = "voice-assistant.html";
      return;
    }
    const params = new URLSearchParams({ mandal: mandal.id });
    if (routeId) params.set("route", routeId);
    if (stopId) params.set("stop", stopId);
    voiceAssistantLink.href = `voice-assistant.html?${params.toString()}`;
  }

  function currentRouteHash() {
    const mandalId = routeMandalSelect.value;
    const stopId = routeStopSelect.value;
    return stopId
      ? `#mandal/${mandalId}/stop/${stopId}`
      : `#mandal/${mandalId}/routes`;
  }

  function showRouteExplorer(mandal, stopId = "") {
    activeMandal = mandal;
    selectionView.hidden = true;
    detailsView.hidden = true;
    routeExplorer.hidden = false;
    routeDetails.hidden = true;
    currentStep.textContent = "STEP 3";
    routeMandalSelect.value = mandal.id;
    updateRouteStopOptions(mandal, stopId);
    updateVoiceAssistantLink(mandal, "", selectedStopId);

    const boardingStop = mandal.busStops.find((stop) => stop.id === selectedStopId);
    routeContext.textContent = boardingStop
      ? `${mandal.name}, ASR District · Routes passing through ${boardingStop.name}`
      : `${mandal.name}, ASR District · Select a verified stop to narrow the results.`;
    routeSearchFeedback.textContent = "";
    renderRoutes();
    document.title = `Available Routes | ${mandal.name} | SMART MOVE`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function routeEndpoints(route) {
    const stops = Array.isArray(route.stops) ? route.stops : [];
    return {
      origin: route.startingPoint || route.startPoint || stops[0]?.name || "",
      destination: route.destination || stops[stops.length - 1]?.name || ""
    };
  }

  function getMatchingRoutes() {
    if (!activeMandal) return [];
    const originQuery = routeOriginSearch.value.trim().toLocaleLowerCase();
    const destinationQuery = routeDestinationSearch.value.trim().toLocaleLowerCase();
    const stopId = routeStopSelect.value;

    return activeMandal.routes.filter((route) => {
      const matchesSelectedStop = !stopId
        || route.stops?.some((stop) => stop.id === stopId)
        || route.stopIds?.includes(stopId);
      const endpoints = routeEndpoints(route);
      const matchesOrigin = !originQuery || endpoints.origin.toLocaleLowerCase().includes(originQuery);
      const matchesDestination = !destinationQuery
        || endpoints.destination.toLocaleLowerCase().includes(destinationQuery);
      return matchesSelectedStop && matchesOrigin && matchesDestination;
    });
  }

  function addRouteFact(container, label, value) {
    if (!value) return;
    const fact = document.createElement("div");
    fact.className = "route-fact";
    const name = document.createElement("span");
    name.textContent = label;
    const content = document.createElement("strong");
    content.textContent = value;
    fact.append(name, content);
    container.append(fact);
  }

  function renderRouteCard(route) {
    const card = document.createElement("article");
    card.className = "route-card";

    const header = document.createElement("div");
    header.className = "route-card-header";
    const title = document.createElement("div");
    const heading = document.createElement("h3");
    heading.textContent = route.name || (route.routeNumber
      ? `Route ${route.routeNumber}`
      : "Route information will be updated soon.");
    title.append(heading);
    if (route.routeNumber && route.name) {
      const number = document.createElement("p");
      number.className = "route-number";
      number.textContent = `Route ${route.routeNumber}`;
      title.append(number);
    }
    const badge = document.createElement("span");
    badge.className = "route-mandal-badge";
    badge.textContent = route.isDemo ? `${activeMandal.name} · DEMO` : activeMandal.name;
    header.append(title, badge);

    const endpoints = routeEndpoints(route);
    const journey = document.createElement("div");
    journey.className = "route-card-journey";
    const start = document.createElement("div");
    start.className = "route-card-point";
    start.innerHTML = '<span class="journey-dot start"></span>';
    const startText = document.createElement("span");
    startText.textContent = endpoints.origin || "Route information will be updated soon.";
    start.append(startText);
    const connector = document.createElement("span");
    connector.className = "route-connector";
    const end = document.createElement("div");
    end.className = "route-card-point";
    end.innerHTML = '<span class="journey-dot destination"></span>';
    const endText = document.createElement("span");
    endText.textContent = endpoints.destination || "Route information will be updated soon.";
    end.append(endText);
    journey.append(start, connector, end);

    const facts = document.createElement("div");
    facts.className = "route-card-facts";
    const intermediates = Array.isArray(route.intermediateStops)
      ? route.intermediateStops.map((stop) => typeof stop === "string" ? stop : stop.name).filter(Boolean)
      : (route.stops || []).slice(1, -1).map((stop) => stop.name).filter(Boolean);
    addRouteFact(facts, "Intermediate stops", intermediates.length ? intermediates.join(" · ") : "");
    addRouteFact(facts, "Bus type", route.busType);
    addRouteFact(facts, "Departure", route.departureTime);
    addRouteFact(facts, "Duration", route.estimatedDuration);

    const footer = document.createElement("div");
    footer.className = "route-card-footer";
    const fullRouteButton = document.createElement("button");
    fullRouteButton.type = "button";
    fullRouteButton.className = "view-route-button";
    fullRouteButton.dataset.routeId = route.id;
    fullRouteButton.textContent = "View Full Route";
    fullRouteButton.insertAdjacentHTML("beforeend", arrowIcon);
    footer.append(fullRouteButton);

    card.append(header, journey, facts, footer);
    return card;
  }

  function renderRoutes() {
    routeList.replaceChildren();
    const routes = getMatchingRoutes();
    routeCount.textContent = routes.length ? `${routes.length} found` : "";

    if (!routes.length) {
      routeList.append(createEmptyState(
        "Route information will be updated soon.",
        "No verified bus routes match this mandal, stop, and search."
      ));
      return;
    }

    routes.forEach((route) => routeList.append(renderRouteCard(route)));
  }

  function setHash(hash, replace = false) {
    const url = `${window.location.pathname}${window.location.search}${hash}`;
    if (replace) {
      window.history.replaceState(null, "", url);
    } else {
      window.history.pushState(null, "", url);
    }
  }

  function makeTimelineStop(stop, index, lastIndex, currentIndex) {
    const item = document.createElement("li");
    item.className = "timeline-stop";
    if (index === 0) item.classList.add("is-boarding");
    if (index === lastIndex) item.classList.add("is-destination");
    if (index === currentIndex) item.classList.add("is-current");
    if (index < currentIndex) item.classList.add("is-completed");
    if (index > currentIndex) item.classList.add("is-upcoming");

    const marker = document.createElement("span");
    marker.className = "timeline-marker";
    marker.setAttribute("aria-hidden", "true");
    const details = document.createElement("div");
    const name = document.createElement("strong");
    name.textContent = stop.name;
    details.append(name);

    const metadata = document.createElement("small");
    metadata.className = "timeline-number";
    metadata.textContent = `Stop ${stop.stopNumber || index + 1} · Demo sequence`;
    details.append(metadata);
    if (stop.isVerified && stop.arrivalTime) {
      const time = document.createElement("small");
      time.className = "timeline-time";
      time.textContent = `Arrival ${stop.arrivalTime}`;
      details.append(time);
    }

    const status = document.createElement("small");
    status.className = "timeline-status";
    if (index === currentIndex) status.textContent = index === lastIndex ? "Current · Destination" : "Current stop";
    else if (index === 0) status.textContent = "Boarding point";
    else if (index === lastIndex) status.textContent = "Destination";
    else if (index < currentIndex) status.textContent = "Completed";
    else status.textContent = "Upcoming";
    details.append(status);
    item.append(marker, details);
    return item;
  }

  function stopDemoJourney() {
    if (demoJourneyTimer) {
      window.clearInterval(demoJourneyTimer);
      demoJourneyTimer = null;
    }
    if (startDemoJourneyButton) {
      startDemoJourneyButton.disabled = activeJourneyStops.length < 2;
      startDemoJourneyButton.textContent = "Start Demo Journey";
    }
  }

  function selectedJourneyStops(route) {
    const stops = Array.isArray(route?.stops) ? route.stops : [];
    if (stops.length < 2) return stops.slice();
    const boardingIndex = stops.findIndex((stop) => stop.id === boardingPointSelect.value);
    const destinationIndex = stops.findIndex((stop) => stop.id === destinationPointSelect.value);
    if (boardingIndex < 0 || destinationIndex < 0 || boardingIndex === destinationIndex) return [];
    const lowerIndex = Math.min(boardingIndex, destinationIndex);
    const upperIndex = Math.max(boardingIndex, destinationIndex);
    const journey = stops.slice(lowerIndex, upperIndex + 1);
    return boardingIndex > destinationIndex ? journey.reverse() : journey;
  }

  function renderJourneyProgress() {
    routeTimeline.replaceChildren();
    if (!activeJourneyStops.length) {
      routeTimeline.append(createEmptyState(
        "Choose different boarding and destination stops",
        "The journey needs at least two distinct stops."
      ));
      return;
    }

    journeyProgressIndex = Math.min(journeyProgressIndex, activeJourneyStops.length - 1);
    activeJourneyStops.forEach((stop, index) => {
      routeTimeline.append(
        makeTimelineStop(stop, index, activeJourneyStops.length - 1, journeyProgressIndex)
      );
    });

    const percent = activeJourneyStops.length === 1
      ? 100
      : Math.round((journeyProgressIndex / (activeJourneyStops.length - 1)) * 100);
    const progressBar = document.getElementById("journeyProgressBar");
    document.getElementById("journeyProgressPercent").textContent = `${percent}%`;
    progressBar.setAttribute("aria-valuenow", String(percent));
    document.getElementById("journeyProgressFill").style.width = `${percent}%`;

    const completed = journeyProgressIndex;
    const remaining = Math.max(activeJourneyStops.length - journeyProgressIndex - 1, 0);
    document.getElementById("completedStopsText").textContent = `${completed} completed`;
    document.getElementById("remainingStopsText").textContent = `${remaining} remaining`;

    const currentStop = activeJourneyStops[journeyProgressIndex];
    const nextStop = activeJourneyStops[journeyProgressIndex + 1];
    document.getElementById("nextStopText").textContent = nextStop
      ? `Current stop: ${currentStop.name} · Next stop: ${nextStop.name}`
      : `Current stop: ${currentStop.name} · Destination reached`;
    document.getElementById("destinationArrivalMessage").textContent = nextStop
      ? `Destination: ${activeJourneyStops[activeJourneyStops.length - 1].name}. This is a simulated demo journey.`
      : `Arrived at ${currentStop.name}. Demo journey complete.`;

    const complete = journeyProgressIndex === activeJourneyStops.length - 1;
    startDemoJourneyButton.disabled = activeJourneyStops.length < 2 || Boolean(demoJourneyTimer);
    startDemoJourneyButton.textContent = demoJourneyTimer
      ? "Demo Journey Running…"
      : complete && journeyProgressIndex > 0
        ? "Replay Demo Journey"
        : "Start Demo Journey";
  }

  function updateJourneySelection(resetProgress = true) {
    if (!activeRoute) return;
    if (boardingPointSelect.value === destinationPointSelect.value) {
      const alternative = activeRoute.stops.find((stop) => stop.id !== boardingPointSelect.value);
      if (alternative) {
        if (document.activeElement === boardingPointSelect) destinationPointSelect.value = alternative.id;
        else boardingPointSelect.value = alternative.id;
      }
    }

    if (resetProgress) {
      stopDemoJourney();
      journeyProgressIndex = 0;
    }
    activeJourneyStops = selectedJourneyStops(activeRoute);
    if (activeJourneyStops.length) {
      selectedStopId = activeJourneyStops[0].id;
      routeStartPoint.textContent = activeJourneyStops[0].name;
      routeDestination.textContent = activeJourneyStops[activeJourneyStops.length - 1].name;
      routeDetailContext.textContent =
        `${activeMandal.name}, ASR District · Boarding at ${activeJourneyStops[0].name} · Destination ${activeJourneyStops[activeJourneyStops.length - 1].name}`;
      document.getElementById("trackBusLink").href =
        `live-tracking.html?mandal=${encodeURIComponent(activeMandal.id)}&route=${encodeURIComponent(activeRoute.id)}&stop=${encodeURIComponent(selectedStopId)}`;
      updateVoiceAssistantLink(activeMandal, activeRoute.id, selectedStopId);
    }
    renderJourneyProgress();
    renderRouteMap(activeRoute);
  }

  function populateJourneyPointSelects(route, boardingStopId) {
    const stops = Array.isArray(route.stops) ? route.stops : [];
    const options = stops.map((stop, index) => {
      const option = new Option(`Stop ${stop.stopNumber || index + 1} · ${stop.name}`, stop.id);
      return option;
    });
    boardingPointSelect.replaceChildren(...options.map((option) => option.cloneNode(true)));
    destinationPointSelect.replaceChildren(...options.map((option) => option.cloneNode(true)));
    const boardingIndex = stops.findIndex((stop) => stop.id === boardingStopId);
    const selectedBoardingIndex = boardingIndex >= 0 ? boardingIndex : 0;
    const destinationIndex = selectedBoardingIndex === stops.length - 1
      ? Math.max(stops.length - 2, 0)
      : stops.length - 1;
    boardingPointSelect.value = stops[selectedBoardingIndex]?.id || "";
    destinationPointSelect.value = stops[destinationIndex]?.id || "";
    boardingPointSelect.disabled = stops.length < 2;
    destinationPointSelect.disabled = stops.length < 2;
  }

  function showRouteMapEmpty(message) {
    routeMapCanvas.replaceChildren();
    routeMapEmpty.replaceChildren();
    routeMapEmpty.hidden = false;
    const heading = document.createElement("h3");
    heading.textContent = "Route map unavailable";
    const description = document.createElement("p");
    description.textContent = message;
    routeMapEmpty.append(heading, description);
  }

  function renderRouteMap(route) {
    routeMapEmpty.hidden = true;
    if (activeRouteMap) {
      activeRouteMap.remove();
      activeRouteMap = null;
    }
    routeMapCanvas.replaceChildren();

    const routeStops = Array.isArray(route.stops) ? route.stops : [];
    const points = routeStops.filter(hasCoordinates);
    if (points.length === 0) {
      showRouteMapEmpty("Route information will be updated soon.");
      return;
    }
    if (!window.L) {
      showRouteMapEmpty("The map could not be loaded. Please check your connection and try again.");
      return;
    }

    activeRouteMap = window.L.map(routeMapCanvas, { scrollWheelZoom: false });
    window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19
    }).addTo(activeRouteMap);

    const bounds = [];
    const hasCompleteStopCoordinates = routeStops.length > 1 && routeStops.every(hasCoordinates);
    const path = Array.isArray(route.pathCoordinates) && route.pathCoordinates.length > 1
      ? route.pathCoordinates
      : hasCompleteStopCoordinates
        ? routeStops.map((stop) => [stop.latitude, stop.longitude])
        : [];
    const startStopId = routeStops[0]?.id;
    const destinationStopId = routeStops[routeStops.length - 1]?.id;
    points.forEach((stop, index) => {
      const coordinates = [stop.latitude, stop.longitude];
      bounds.push(coordinates);
      const isStart = stop.id === startStopId;
      const isDestination = stop.id === destinationStopId;
      const isSelected = selectedStopId && stop.id === selectedStopId;
      const marker = window.L.circleMarker(coordinates, {
        radius: isSelected ? 10 : 7,
        color: isSelected ? "#0878E8" : "#FFFFFF",
        weight: isSelected ? 4 : 2,
        fillColor: isStart ? "#073B73" : isDestination ? "#08BBD0" : "#0878E8",
        fillOpacity: 1
      }).addTo(activeRouteMap);
      const popup = document.createElement("div");
      const name = document.createElement("strong");
      name.textContent = stop.name;
      popup.append(name);
      if (isSelected) {
        const boarding = document.createElement("div");
        boarding.textContent = "Selected boarding stop";
        popup.append(boarding);
      }
      marker.bindPopup(popup);
    });

    if (path.length > 1) {
      window.L.polyline(path, { color: "#0878E8", weight: 5, opacity: .8 }).addTo(activeRouteMap);
    }
    if (bounds.length === 1) activeRouteMap.setView(bounds[0], 14);
    else activeRouteMap.fitBounds(bounds, { padding: [28, 28] });
  }

  function showRouteDetails(mandal, stopId, route) {
    activeMandal = mandal;
    selectedStopId = stopId;
    routeMandalSelect.value = mandal.id;
    updateRouteStopOptions(mandal, stopId);
    selectionView.hidden = true;
    detailsView.hidden = true;
    routeExplorer.hidden = true;
    routeDetails.hidden = false;
    currentStep.textContent = "STEP 3";
    const routeName = route.name || (route.routeNumber
      ? `Route ${route.routeNumber}`
      : "Route information will be updated soon.");
    const orderedStops = Array.isArray(route.stops) ? route.stops : [];
    const endpoints = routeEndpoints(route);
    const stopForBoarding = mandal.busStops.find((stop) => stop.id === stopId);
    updateVoiceAssistantLink(mandal, route.id, stopId);

    routeDetailTitle.textContent = routeName;
    document.getElementById("trackBusLink").href = `live-tracking.html?mandal=${encodeURIComponent(mandal.id)}&route=${encodeURIComponent(route.id)}&stop=${encodeURIComponent(stopId)}`;
    routeDetailContext.textContent = stopForBoarding
      ? `${mandal.name}, ASR District · Boarding at ${stopForBoarding.name}`
      : `${mandal.name}, ASR District`;
    routeStartPoint.textContent = endpoints.origin || "Route information will be updated soon.";
    routeDestination.textContent = endpoints.destination || "Route information will be updated soon.";
    routeDistance.textContent = Number.isFinite(route.distanceKm)
      ? `${route.distanceKm} km`
      : "Route information will be updated soon.";
    routeDuration.textContent = route.estimatedDuration || "Route information will be updated soon.";

    routeTimeline.replaceChildren();
    const timelineStops = orderedStops.length
      ? orderedStops
      : [
          ...(endpoints.origin ? [{ name: endpoints.origin }] : []),
          ...(route.intermediateStops || []).map((stop) => typeof stop === "string" ? { name: stop } : stop),
          ...(endpoints.destination ? [{ name: endpoints.destination }] : [])
        ];
    if (timelineStops.length) {
      timelineStops.forEach((stop, index) => {
        routeTimeline.append(makeTimelineStop(stop, index, timelineStops.length - 1));
      });
    } else {
      routeTimeline.append(createEmptyState(
        "Route information will be updated soon.",
        "Verified stop-by-stop route information is not available yet."
      ));
    }

    renderRouteMap(route);
    document.title = `${routeName} | SMART MOVE`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function showStepOne() {
    activeMandal = null;
    selectedStopId = "";
    selectionView.hidden = false;
    detailsView.hidden = true;
    routeExplorer.hidden = true;
    routeDetails.hidden = true;
    currentStep.textContent = "STEP 1";
    resetStopControls();
    document.title = "Choose a Mandal | SMART MOVE";
  }

  function showStepTwo(mandal) {
    stopDemoJourney();
    activeMandal = mandal;
    activeRoute = null;
    selectedStopId = "";
    selectionView.hidden = true;
    detailsView.hidden = false;
    routeExplorer.hidden = true;
    routeDetails.hidden = true;
    currentStep.textContent = "STEP 2";
    updateVoiceAssistantLink(mandal);
    selectedMandalName.textContent = mandal.name;
    selectedMandalDescription.textContent =
      "Demo stops and approximate locations are for presentation only; they are not verified for navigation.";
    resetStopControls();
    populateVillageFilter(mandal.villages || []);
    renderVillageChips(mandal.villages || []);
    distanceSort.disabled = !mandal.busStops.length;
    updateViews();
    document.title = `${mandal.name} Bus Stops | SMART MOVE`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetStopControls() {
    searchInput.value = "";
    villageFilter.replaceChildren(new Option("All villages", ""));
    villageFilter.disabled = true;
    distanceSort.value = "none";
    distanceSort.disabled = true;
    clearSearchButton.hidden = true;
    activeView = "list";
    setStopView("list");
  }

  function populateVillageFilter(villages) {
    const villageNames = villages
      .map((village) => typeof village === "string" ? village : village.name)
      .filter(Boolean)
      .sort((first, second) => first.localeCompare(second));
    villageFilter.replaceChildren(new Option("All villages", ""));
    villageNames.forEach((village) => villageFilter.add(new Option(village, village)));
    villageFilter.disabled = villageNames.length === 0;
  }

  function renderVillageChips(villages) {
    villageChips.replaceChildren();
    const villageOptions = [
      { name: "All villages", value: "" },
      ...villages.map((village) => {
        const name = typeof village === "string" ? village : village.name;
        return { name, value: name };
      })
    ];
    villageOptions.forEach((village) => {
      const chip = document.createElement("button");
      chip.className = "village-chip";
      chip.type = "button";
      chip.textContent = village.name;
      chip.addEventListener("click", () => {
        villageFilter.value = village.value;
        updateViews();
      });
      villageChips.append(chip);
    });
    updateVillageChipSelection();
  }

  function updateVillageChipSelection() {
    villageChips.querySelectorAll(".village-chip").forEach((chip) => {
      const selected = chip.textContent === (villageFilter.value || "All villages");
      chip.classList.toggle("active", selected);
      chip.setAttribute("aria-pressed", String(selected));
    });
  }

  function updateFromHash() {
    const match = window.location.hash.match(
      /^#mandal\/([a-z0-9-]+)(?:\/(?:routes|stop\/([a-z0-9-]+)(?:\/route\/([a-z0-9-]+))?))?$/
    );
    if (!match) {
      showStepOne();
      return;
    }

    const mandal = mandals.find((item) => item.id === match[1]);
    if (!mandal) {
      showStepOne();
      return;
    }

    const stopId = match[2] || "";
    const routeId = match[3] || "";
    if (!stopId && !window.location.hash.endsWith("/routes")) {
      showStepTwo(mandal);
      return;
    }

    if (routeId) {
      const route = mandal.routes.find((item) => item.id === routeId);
      if (route) {
        showRouteDetails(mandal, stopId, route);
      } else {
        showRouteExplorer(mandal, stopId);
        routeSearchFeedback.textContent = "Route information will be updated soon.";
      }
      return;
    }

    showRouteExplorer(mandal, stopId);
  }

  function goToRouteExplorer(mandal, stopId) {
    setHash(stopId
      ? `#mandal/${mandal.id}/stop/${encodeURIComponent(stopId)}`
      : `#mandal/${mandal.id}/routes`);
    updateFromHash();
  }

  function routeMatchesSelectedStop(route, stopId) {
    return !stopId || route.stops?.some((stop) => stop.id === stopId) || route.stopIds?.includes(stopId);
  }

  grid.addEventListener("click", (event) => {
    const card = event.target.closest("[data-mandal-id]");
    if (!card) return;
    const mandal = mandals.find((item) => item.id === card.dataset.mandalId);
    if (!mandal) return;
    setHash(`#mandal/${mandal.id}`);
    updateFromHash();
  });

  searchInput.addEventListener("input", updateViews);
  villageFilter.addEventListener("change", updateViews);
  distanceSort.addEventListener("change", updateViews);
  clearSearchButton.addEventListener("click", () => {
    searchInput.value = "";
    villageFilter.value = "";
    distanceSort.value = "none";
    stopFeedback.textContent = "";
    updateViews();
    searchInput.focus();
  });
  listViewButton.addEventListener("click", () => setStopView("list"));
  mapViewButton.addEventListener("click", () => setStopView("map"));

  stopList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-action]");
    if (!button || !activeMandal) return;
    const stop = activeMandal.busStops.find((item) => item.id === button.dataset.stopId);
    if (!stop) return;

    if (button.dataset.action === "routes") {
      goToRouteExplorer(activeMandal, stop.id);
      return;
    }

    if (button.dataset.action === "map" && hasCoordinates(stop)) {
      searchInput.value = "";
      villageFilter.value = "";
      setStopView("map");
      if (activeMap) activeMap.setView([stop.latitude, stop.longitude], 15);
    }
  });

  routeMandalSelect.addEventListener("change", () => {
    const mandal = mandals.find((item) => item.id === routeMandalSelect.value);
    if (mandal) goToRouteExplorer(mandal, "");
  });

  routeStopSelect.addEventListener("change", () => {
    selectedStopId = routeStopSelect.value;
    setHash(currentRouteHash());
    updateFromHash();
  });

  routeSearchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    routeSearchFeedback.textContent = "";
    setHash(currentRouteHash());
    renderRoutes();
  });

  routeList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-route-id]");
    if (!button || !activeMandal) return;
    const route = activeMandal.routes.find((item) => item.id === button.dataset.routeId);
    if (!route || !routeMatchesSelectedStop(route, routeStopSelect.value)) return;
    setHash(`${currentRouteHash()}/route/${encodeURIComponent(route.id)}`);
    updateFromHash();
  });

  backButton.addEventListener("click", () => {
    setHash("");
    updateFromHash();
  });

  backToStopsButton.addEventListener("click", () => {
    if (!activeMandal) return;
    setHash(`#mandal/${activeMandal.id}`);
    updateFromHash();
  });

  backToRoutesButton.addEventListener("click", () => {
    if (!activeMandal) return;
    setHash(currentRouteHash());
    updateFromHash();
  });

  window.addEventListener("hashchange", updateFromHash);
  window.addEventListener("popstate", updateFromHash);
  updateFromHash();
});
