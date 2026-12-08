document.addEventListener("DOMContentLoaded", () => {
  const mandals = Array.isArray(window.SMART_MOVE_MANDALS) ? window.SMART_MOVE_MANDALS : [];
  const travelDemo = window.SMART_MOVE_TRAVEL_ID_DEMO?.passenger;
  const views = {
    overview: "Dashboard Overview",
    mandals: "Mandal Management",
    stops: "Bus Stop Management",
    routes: "Route Management",
    buses: "Bus Management",
    passengers: "Passenger Management",
    conductors: "Conductor Management",
    tickets: "Ticket Management",
    reports: "Reports & Analytics",
    notifications: "Notifications",
    settings: "Settings"
  };
  const state = {
    stops: [],
    routes: [],
    buses: [{
      id: "BUS-DEMO-001",
      busNumber: "BUS-DEMO-001",
      assignedRoute: "",
      conductorId: "CD-DEMO-001",
      status: "Demo parked",
      isDemo: true
    }],
    passengers: [{
      id: travelDemo?.travelId || "SM-DEMO-7F3A92",
      name: travelDemo?.name || "Demo Passenger",
      role: "Passenger",
      contact: "Not provided",
      status: "Demo sample",
      isDemo: true
    }],
    conductors: [{
      id: "CD-DEMO-001",
      name: "Demo Conductor",
      role: "Conductor",
      contact: "Not provided",
      status: "Demo profile",
      isDemo: true
    }],
    tickets: Array.isArray(travelDemo?.journeys) ? travelDemo.journeys.map((journey, index) => ({
      id: `SM-TKT-DEMO-${String(index + 1).padStart(3, "0")}`,
      passengerId: travelDemo.travelId,
      origin: journey.origin,
      destination: journey.destination,
      date: journey.date,
      status: "DEMO · NOT VALID FOR TRAVEL",
      isDemo: true
    })) : [],
    announcements: [],
    mandalNotes: Object.create(null),
    adminName: "Demo Admin",
    reportPeriod: "weekly"
  };

  const navButtons = [...document.querySelectorAll(".nav-link[data-view]")];
  const viewPanels = [...document.querySelectorAll("[data-view-panel]")];
  const viewTitle = document.getElementById("viewTitle");
  const sidebar = document.getElementById("adminSidebar");
  const navToggle = document.getElementById("navToggle");
  let selectedMandalId = "";
  let editingRecord = null;
  let idSequence = 1;

  function makeElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function mandalById(id) {
    return mandals.find((mandal) => mandal.id === id);
  }

  function mandalName(id) {
    return mandalById(id)?.name || "Mandal not selected";
  }

  function getVerifiedStops() {
    return mandals.flatMap((mandal) => (Array.isArray(mandal.busStops) ? mandal.busStops : []).map((stop, index) => {
      const locationAvailable = Boolean(stop?.location || stop?.coordinates || (stop?.latitude != null && stop?.longitude != null));
      return {
        id: `${mandal.id}-verified-stop-${stop?.id || index}`,
        stopName: stop?.name || stop?.stopName || "Verified bus stop",
        mandalId: mandal.id,
        village: stop?.village || stop?.villageName || "",
        locationNote: locationAvailable ? "Verified location available" : "Not provided",
        isDemo: false,
        source: stop
      };
    }));
  }

  function getVerifiedRoutes() {
    return mandals.flatMap((mandal) => (Array.isArray(mandal.routes) ? mandal.routes : []).map((route, index) => {
      const intermediate = route.intermediateStops || route.stops || [];
      return {
        id: `${mandal.id}-verified-route-${route.id || index}`,
        routeName: route.name || route.routeName || route.number || route.routeNumber || "Verified route",
        mandalId: mandal.id,
        origin: route.origin || route.startingPoint || route.start || "",
        destination: route.destination || route.destinationPoint || route.end || "",
        intermediateStops: Array.isArray(intermediate) ? intermediate.map((stop) => typeof stop === "string" ? stop : stop?.name || "").filter(Boolean).join(", ") : String(intermediate || ""),
        isDemo: false,
        source: route
      };
    }));
  }

  function allStops() {
    return [...getVerifiedStops(), ...state.stops];
  }

  function allRoutes() {
    return [...getVerifiedRoutes(), ...state.routes];
  }

  function selectView(viewName) {
    if (!views[viewName]) return;
    viewPanels.forEach((panel) => {
      const active = panel.dataset.viewPanel === viewName;
      panel.hidden = !active;
      panel.classList.toggle("active", active);
    });
    navButtons.forEach((button) => {
      const active = button.dataset.view === viewName;
      button.classList.toggle("active", active);
      if (active) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });
    viewTitle.textContent = views[viewName];
    sidebar.classList.remove("nav-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open dashboard navigation");
    if (viewName !== "mandals" && location.hash.startsWith("#mandal/")) {
      history.replaceState(null, "", `${location.pathname}${location.search}`);
    }
  }

  navButtons.forEach((button) => button.addEventListener("click", () => selectView(button.dataset.view)));
  document.querySelectorAll("[data-go-view]").forEach((button) => {
    button.addEventListener("click", () => selectView(button.dataset.goView));
  });
  document.getElementById("profileShortcut").addEventListener("click", () => selectView("settings"));
  navToggle.addEventListener("click", () => {
    const open = !sidebar.classList.contains("nav-open");
    sidebar.classList.toggle("nav-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close dashboard navigation" : "Open dashboard navigation");
  });

  function addTableAction(container, label, action, className) {
    const button = makeElement("button", `button button-small ${className || "button-secondary"}`, label);
    button.type = "button";
    button.addEventListener("click", action);
    container.append(button);
  }

  function addBadge(cell, text, isDemo) {
    cell.append(makeElement("span", `record-badge${isDemo ? " demo" : ""}`, text));
  }

  function emptyTable(tbody, columnCount, message) {
    const row = makeElement("tr");
    const cell = makeElement("td", "empty-row", message);
    cell.colSpan = columnCount;
    row.append(cell);
    tbody.replaceChildren(row);
  }

  function filterRecords(records, query, mandalId, status) {
    const normalized = query.trim().toLocaleLowerCase();
    return records.filter((record) => {
      const haystack = Object.values(record).filter((value) => typeof value === "string").join(" ").toLocaleLowerCase();
      return (!normalized || haystack.includes(normalized))
        && (!mandalId || record.mandalId === mandalId)
        && (!status || record.status === status);
    });
  }

  function createMandalOptions(select, includeAll) {
    select.replaceChildren();
    const first = new Option(includeAll ? "All mandals" : "Choose a mandal", includeAll ? "" : "");
    select.add(first);
    mandals.forEach((mandal) => select.add(new Option(mandal.name, mandal.id)));
  }

  function createAnnouncementMandalOptions() {
    const select = document.getElementById("announcementMandal");
    select.replaceChildren(new Option("Choose a mandal", ""));
    select.add(new Option("All ASR District mandals", "all"));
    mandals.forEach((mandal) => select.add(new Option(mandal.name, mandal.id)));
  }

  createMandalOptions(document.getElementById("stopMandalFilter"), true);
  createMandalOptions(document.getElementById("routeMandalFilter"), true);
  createAnnouncementMandalOptions();

  function countForMandal(mandalId, records) {
    return records.filter((record) => record.mandalId === mandalId).length;
  }

  function openMandal(mandalId) {
    const mandal = mandalById(mandalId);
    if (!mandal) return;
    selectedMandalId = mandalId;
    selectView("mandals");
    history.replaceState(null, "", `${location.pathname}${location.search}#mandal/${mandalId}`);
    document.getElementById("mandalDetail").hidden = false;
    renderMandalDetail();
    document.getElementById("mandalDetail").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderMandals() {
    const grid = document.getElementById("mandalGrid");
    const verifiedStops = getVerifiedStops();
    const verifiedRoutes = getVerifiedRoutes();
    grid.replaceChildren();
    mandals.forEach((mandal) => {
      const card = makeElement("article", "mandal-card");
      const top = makeElement("div", "mandal-card-top");
      const pin = makeElement("span", "mandal-pin");
      pin.setAttribute("aria-hidden", "true");
      pin.innerHTML = '<svg viewBox="0 0 24 24"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>';
      top.append(pin, makeElement("h3", "", mandal.name));
      const statePill = makeElement("span", "mandal-state", "NO VERIFIED DATA");
      top.append(statePill);
      const detail = makeElement("p", "", state.mandalNotes[mandal.id] || "Information not available yet.");
      const facts = makeElement("div", "mandal-card-facts");
      const verifiedStopCount = countForMandal(mandal.id, verifiedStops);
      const verifiedRouteCount = countForMandal(mandal.id, verifiedRoutes);
      const demoStopCount = countForMandal(mandal.id, state.stops);
      const demoRouteCount = countForMandal(mandal.id, state.routes);
      facts.append(
        makeElement("span", "", `Verified stops: ${verifiedStopCount}`),
        makeElement("span", "", `Verified routes: ${verifiedRouteCount}`),
        makeElement("span", "", `Demo entries: ${demoStopCount + demoRouteCount}`)
      );
      const actions = makeElement("div", "mandal-card-actions");
      addTableAction(actions, "View", () => openMandal(mandal.id), "button-secondary");
      addTableAction(actions, "Edit", () => openEditor("mandal", mandal.id), "button-secondary");
      card.append(top, detail, facts, actions);
      grid.append(card);
    });
  }

  function renderMandalDetail() {
    const mandal = mandalById(selectedMandalId);
    if (!mandal) return;
    document.getElementById("mandalDetailTitle").textContent = mandal.name;
    const facts = document.getElementById("mandalDetailFacts");
    facts.replaceChildren();
    const verifiedStops = countForMandal(mandal.id, getVerifiedStops());
    const verifiedRoutes = countForMandal(mandal.id, getVerifiedRoutes());
    const demoStops = countForMandal(mandal.id, state.stops);
    const demoRoutes = countForMandal(mandal.id, state.routes);
    [
      ["Verified bus stops", `${verifiedStops}`],
      ["Verified routes", `${verifiedRoutes}`],
      ["Demo-only entries", `${demoStops + demoRoutes}`]
    ].forEach(([label, value]) => {
      const fact = makeElement("div", "detail-fact");
      fact.append(makeElement("span", "", label), makeElement("strong", "", value));
      facts.append(fact);
    });
    const note = state.mandalNotes[mandal.id] || "Transport service status: Information not available yet.";
    document.getElementById("mandalDetailNote").textContent = `Service information · ${note}`;
    document.getElementById("mandalDetail").hidden = false;
  }

  function renderStats() {
    const verifiedStops = getVerifiedStops().length;
    const verifiedRoutes = getVerifiedRoutes().length;
    const stats = [
      { label: "Total mandals", value: mandals.length, note: "ASR District · listed mandals", icon: "⌖", iconClass: "icon-blue" },
      { label: "Registered bus stops", value: verifiedStops, note: "Verified records in shared data", icon: "⌘", iconClass: "icon-cyan" },
      { label: "Available routes", value: verifiedRoutes, note: "Verified route records loaded", icon: "⇢", iconClass: "icon-navy" },
      { label: "Registered buses", value: state.buses.length, note: "Sample registry · demo only", icon: "▰", iconClass: "icon-violet" },
      { label: "Registered passengers", value: state.passengers.length, note: "Sample registry · demo only", icon: "♙", iconClass: "icon-blue" },
      { label: "Active conductors", value: state.conductors.length, note: "Sample profiles · demo only", icon: "♧", iconClass: "icon-cyan" }
    ];
    const container = document.getElementById("overviewStats");
    container.replaceChildren();
    stats.forEach((stat) => {
      const card = makeElement("article", "stat-card");
      const top = makeElement("div", "stat-top");
      top.append(makeElement("span", "stat-label", stat.label), makeElement("span", `stat-icon ${stat.iconClass}`, stat.icon));
      card.append(top, makeElement("strong", "stat-value", String(stat.value)), makeElement("span", "stat-foot", stat.note));
      container.append(card);
    });
  }

  const chartSeries = {
    weekly: {
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      passengers: [8, 13, 10, 17, 15, 22, 18],
      tickets: [5, 9, 7, 12, 10, 16, 13],
      routes: [{ label: "Demo route A", value: 64 }, { label: "Demo route B", value: 43 }, { label: "Demo route C", value: 27 }]
    },
    monthly: {
      labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
      passengers: [45, 59, 52, 72],
      tickets: [28, 37, 31, 48],
      routes: [{ label: "Demo route A", value: 71 }, { label: "Demo route B", value: 56 }, { label: "Demo route C", value: 39 }]
    }
  };

  function renderVerticalChart(containerId, labels, values, ariaLabel) {
    const chart = document.getElementById(containerId);
    if (!chart) return;
    chart.replaceChildren();
    const max = Math.max(1, ...values);
    chart.setAttribute("aria-label", ariaLabel);
    labels.forEach((label, index) => {
      const column = makeElement("div", "chart-column");
      const slot = makeElement("div", "bar-slot");
      const value = values[index] || 0;
      const bar = makeElement("span", "bar");
      bar.style.height = `${Math.max(3, (value / max) * 70)}px`;
      bar.title = `${label}: ${value} illustrative demo units`;
      bar.setAttribute("aria-hidden", "true");
      slot.append(bar, makeElement("span", "bar-value", String(value)));
      column.append(slot, makeElement("span", "bar-label", label));
      chart.append(column);
    });
  }

  function renderHorizontalChart(containerId, series) {
    const chart = document.getElementById(containerId);
    if (!chart) return;
    chart.replaceChildren();
    const max = Math.max(1, ...series.map((item) => item.value));
    series.forEach((item) => {
      const row = makeElement("div", "horizontal-row");
      row.append(makeElement("span", "horizontal-label", item.label));
      const track = makeElement("span", "horizontal-track");
      const fill = makeElement("span", "horizontal-fill");
      fill.style.width = `${Math.max(2, (item.value / max) * 100)}%`;
      fill.title = `${item.value} illustrative demo units`;
      track.append(fill);
      row.append(track, makeElement("span", "horizontal-value", String(item.value)));
      chart.append(row);
    });
  }

  function renderMandalChart(containerId) {
    const chart = document.getElementById(containerId);
    if (!chart) return;
    chart.replaceChildren();
    const stops = getVerifiedStops();
    const routes = getVerifiedRoutes();
    mandals.forEach((mandal) => {
      const row = makeElement("div", "mandal-row");
      row.setAttribute("aria-label", `${mandal.name}: ${countForMandal(mandal.id, stops)} verified stops, ${countForMandal(mandal.id, routes)} verified routes`);
      row.append(
        makeElement("span", "mandal-row-name", mandal.name),
        makeElement("span", "mandal-count", `Stops ${countForMandal(mandal.id, stops)}`),
        makeElement("span", "mandal-count", `Routes ${countForMandal(mandal.id, routes)}`)
      );
      chart.append(row);
    });
  }

  function renderCharts(period) {
    const data = chartSeries[period] || chartSeries.weekly;
    renderVerticalChart("passengerActivityChart", data.labels, data.passengers, "Illustrative demo passenger activity; not actual district data");
    renderVerticalChart("ticketActivityChart", data.labels, data.tickets, "Illustrative demo ticket preview activity; no tickets issued");
    renderHorizontalChart("routeUsageChart", data.routes);
    renderMandalChart("mandalInfoChart");
    renderVerticalChart("reportPassengerChart", data.labels, data.passengers, "Illustrative demo passenger activity; not actual district data");
    renderVerticalChart("reportTicketChart", data.labels, data.tickets, "Illustrative demo ticket preview activity; no tickets issued");
    renderHorizontalChart("reportRouteChart", data.routes);
    renderMandalChart("reportMandalChart");
    const periodLabel = period === "monthly" ? "Monthly demo report" : "Weekly demo report";
    const summary = document.getElementById("reportSummary");
    summary.replaceChildren();
    [
      ["Period", periodLabel],
      ["Verified stops", getVerifiedStops().length],
      ["Verified routes", getVerifiedRoutes().length],
      ["Live GPS buses", "Not connected"]
    ].forEach(([label, value]) => {
      const card = makeElement("div", "report-summary-card");
      card.append(makeElement("span", "", label), makeElement("strong", "", String(value)));
      summary.append(card);
    });
  }

  function renderStops() {
    const records = filterRecords(
      allStops(),
      document.getElementById("stopSearch").value,
      document.getElementById("stopMandalFilter").value,
      ""
    );
    const tbody = document.getElementById("stopsTableBody");
    tbody.replaceChildren();
    records.forEach((stop) => {
      const row = makeElement("tr");
      const nameCell = makeElement("td");
      nameCell.append(makeElement("span", "table-primary", stop.stopName));
      if (stop.locationNote) nameCell.append(makeElement("span", "table-secondary", stop.locationNote));
      const mandalCell = makeElement("td", "", mandalName(stop.mandalId));
      const locationCell = makeElement("td", "", [stop.village, stop.locationNote].filter(Boolean).join(" · ") || "Information not available yet");
      const typeCell = makeElement("td");
      addBadge(typeCell, stop.isDemo ? "DEMO" : "VERIFIED SOURCE", stop.isDemo);
      const actionCell = makeElement("td");
      const actions = makeElement("div", "table-actions");
      addTableAction(actions, "View", () => openEditor("stop", stop.id, true), "button-secondary");
      if (stop.isDemo) {
        addTableAction(actions, "Edit", () => openEditor("stop", stop.id), "button-secondary");
        addTableAction(actions, "Delete", () => deleteRecord("stop", stop.id), "button-danger");
      }
      actionCell.append(actions);
      row.append(nameCell, mandalCell, locationCell, typeCell, actionCell);
      tbody.append(row);
    });
    if (!records.length) emptyTable(tbody, 5, "No stop records to display.");
    document.getElementById("stopsEmpty").hidden = records.length > 0;
    document.getElementById("stopCount").textContent = `${records.length} record${records.length === 1 ? "" : "s"}`;
  }

  function renderRoutes() {
    const records = filterRecords(
      allRoutes(),
      document.getElementById("routeSearch").value,
      document.getElementById("routeMandalFilter").value,
      ""
    );
    const tbody = document.getElementById("routesTableBody");
    tbody.replaceChildren();
    records.forEach((route) => {
      const row = makeElement("tr");
      const nameCell = makeElement("td");
      nameCell.append(makeElement("span", "table-primary", route.routeName));
      const fields = [
        mandalName(route.mandalId),
        route.origin || "Information not available yet",
        route.destination || "Information not available yet",
        route.intermediateStops || "Information not available yet"
      ].map((text) => makeElement("td", "", text));
      const typeCell = makeElement("td");
      addBadge(typeCell, route.isDemo ? "DEMO · NOT VERIFIED" : "VERIFIED SOURCE", route.isDemo);
      const actionCell = makeElement("td");
      const actions = makeElement("div", "table-actions");
      addTableAction(actions, "View", () => openEditor("route", route.id, true), "button-secondary");
      if (route.isDemo) {
        addTableAction(actions, "Edit", () => openEditor("route", route.id), "button-secondary");
        addTableAction(actions, "Delete", () => deleteRecord("route", route.id), "button-danger");
      }
      actionCell.append(actions);
      row.append(nameCell, ...fields, typeCell, actionCell);
      tbody.append(row);
    });
    if (!records.length) emptyTable(tbody, 7, "No route records to display.");
    document.getElementById("routesEmpty").hidden = records.length > 0;
    document.getElementById("routeCount").textContent = `${records.length} record${records.length === 1 ? "" : "s"}`;
  }

  function assignedRouteName(routeId) {
    return state.routes.find((route) => route.id === routeId)?.routeName || "No verified route assigned";
  }

  function conductorName(conductorId) {
    return state.conductors.find((conductor) => conductor.id === conductorId)?.name || "Not assigned";
  }

  function renderBuses() {
    const records = filterRecords(state.buses, document.getElementById("busSearch").value, "", document.getElementById("busStatusFilter").value);
    const tbody = document.getElementById("busesTableBody");
    tbody.replaceChildren();
    records.forEach((bus) => {
      const row = makeElement("tr");
      const idCell = makeElement("td");
      idCell.append(makeElement("span", "table-primary", bus.busNumber), makeElement("span", "table-secondary", "Demo ID · not registered"));
      const statusCell = makeElement("td");
      addBadge(statusCell, bus.status, true);
      const actionsCell = makeElement("td");
      const actions = makeElement("div", "table-actions");
      addTableAction(actions, "View", () => openEditor("bus", bus.id, true), "button-secondary");
      addTableAction(actions, "Edit", () => openEditor("bus", bus.id), "button-secondary");
      addTableAction(actions, "Delete", () => deleteRecord("bus", bus.id), "button-danger");
      actionsCell.append(actions);
      row.append(idCell, makeElement("td", "", assignedRouteName(bus.assignedRoute)), makeElement("td", "", conductorName(bus.conductorId)), statusCell, actionsCell);
      tbody.append(row);
    });
    if (!records.length) emptyTable(tbody, 5, "No demo bus records to display.");
    document.getElementById("busesEmpty").hidden = records.length > 0;
    document.getElementById("busCount").textContent = `${records.length} demo record${records.length === 1 ? "" : "s"}`;
  }

  function renderPeople(type) {
    const isPassenger = type === "passenger";
    const plural = isPassenger ? "passengers" : "conductors";
    const records = filterRecords(
      state[plural],
      document.getElementById(`${type}Search`).value,
      "",
      document.getElementById(`${type}StatusFilter`).value
    );
    const tbody = document.getElementById(`${plural}TableBody`);
    tbody.replaceChildren();
    records.forEach((record) => {
      const row = makeElement("tr");
      const idCell = makeElement("td");
      idCell.append(makeElement("span", "table-primary", record.id), makeElement("span", "table-secondary", "Demo identifier"));
      const statusCell = makeElement("td");
      addBadge(statusCell, record.status, true);
      const actionsCell = makeElement("td");
      const actions = makeElement("div", "table-actions");
      addTableAction(actions, "View", () => openEditor(type, record.id, true), "button-secondary");
      addTableAction(actions, "Edit", () => openEditor(type, record.id), "button-secondary");
      actionsCell.append(actions);
      row.append(idCell, makeElement("td", "", record.name), makeElement("td", "", record.role), makeElement("td", "", record.contact || "Not provided"), statusCell, actionsCell);
      tbody.append(row);
    });
    if (!records.length) emptyTable(tbody, 6, `No demo ${type} records to display.`);
    document.getElementById(`${type}Count`).textContent = `${records.length} demo record${records.length === 1 ? "" : "s"}`;
    document.getElementById(`${plural}Empty`).hidden = records.length > 0;
  }

  function renderTickets() {
    const records = filterRecords(state.tickets, document.getElementById("ticketSearch").value, "", document.getElementById("ticketStatusFilter").value);
    const tbody = document.getElementById("ticketsTableBody");
    tbody.replaceChildren();
    records.forEach((ticket) => {
      const row = makeElement("tr");
      const idCell = makeElement("td");
      idCell.append(makeElement("span", "table-primary", ticket.id), makeElement("span", "table-secondary", "DEMO · NOT VALID FOR TRAVEL"));
      const journeyCell = makeElement("td", "", `${ticket.origin} → ${ticket.destination}`);
      const statusCell = makeElement("td");
      addBadge(statusCell, "DEMO · NOT VALID", true);
      const actionsCell = makeElement("td");
      const actions = makeElement("div", "table-actions");
      addTableAction(actions, "View", () => openEditor("ticket", ticket.id, true), "button-secondary");
      actionsCell.append(actions);
      row.append(idCell, makeElement("td", "", ticket.passengerId), journeyCell, makeElement("td", "", ticket.date), statusCell, actionsCell);
      tbody.append(row);
    });
    if (!records.length) emptyTable(tbody, 6, "No demo ticket records to display.");
    document.getElementById("ticketsEmpty").hidden = records.length > 0;
    document.getElementById("ticketCount").textContent = `${records.length} demo record${records.length === 1 ? "" : "s"}`;
  }

  function setTextFilter(id, render) {
    document.getElementById(id).addEventListener("input", render);
  }

  setTextFilter("stopSearch", renderStops);
  document.getElementById("stopMandalFilter").addEventListener("change", renderStops);
  setTextFilter("routeSearch", renderRoutes);
  document.getElementById("routeMandalFilter").addEventListener("change", renderRoutes);
  setTextFilter("busSearch", renderBuses);
  document.getElementById("busStatusFilter").addEventListener("change", renderBuses);
  setTextFilter("passengerSearch", () => renderPeople("passenger"));
  document.getElementById("passengerStatusFilter").addEventListener("change", () => renderPeople("passenger"));
  setTextFilter("conductorSearch", () => renderPeople("conductor"));
  document.getElementById("conductorStatusFilter").addEventListener("change", () => renderPeople("conductor"));
  setTextFilter("ticketSearch", renderTickets);
  document.getElementById("ticketStatusFilter").addEventListener("change", renderTickets);

  function editorRecord(kind, id) {
    if (kind === "stop") return allStops().find((record) => record.id === id);
    if (kind === "route") return allRoutes().find((record) => record.id === id);
    if (kind === "mandal") return mandalById(id);
    if (kind === "ticket") return state.tickets.find((record) => record.id === id);
    const plural = kind === "bus" ? "buses" : kind === "passenger" ? "passengers" : "conductors";
    return state[plural].find((record) => record.id === id);
  }

  function editorSchema(kind, record) {
    const mandalOptions = mandals.map((mandal) => ({ value: mandal.id, label: mandal.name }));
    const routeOptions = [{ value: "", label: "No verified route assigned" }, ...state.routes.map((route) => ({ value: route.id, label: `${route.routeName} · DEMO` }))];
    const conductorOptions = [{ value: "", label: "Not assigned" }, ...state.conductors.map((conductor) => ({ value: conductor.id, label: `${conductor.name} · DEMO` }))];
    if (kind === "stop") return {
      title: record ? "Edit demo bus stop" : "Add demo bus stop",
      fields: [
        { name: "stopName", label: "Bus stop name", required: true },
        { name: "mandalId", label: "Mandal", type: "select", options: mandalOptions, required: true },
        { name: "village", label: "Nearby village (optional)" },
        { name: "locationNote", label: "Location note (optional)" }
      ]
    };
    if (kind === "route") return {
      title: record ? "Edit demo route" : "Add demo route",
      fields: [
        { name: "routeName", label: "Route name / demo ID", required: true },
        { name: "mandalId", label: "Mandal", type: "select", options: mandalOptions, required: true },
        { name: "origin", label: "Starting point", required: true },
        { name: "destination", label: "Destination", required: true },
        { name: "intermediateStops", label: "Intermediate stops · enter in travel order, separated by commas", type: "textarea" }
      ]
    };
    if (kind === "bus") return {
      title: record ? "Edit demo bus" : "Add demo bus",
      fields: [
        { name: "busNumber", label: "Bus number / demo ID", required: true },
        { name: "assignedRoute", label: "Assigned route", type: "select", options: routeOptions },
        { name: "conductorId", label: "Assigned conductor", type: "select", options: conductorOptions },
        { name: "status", label: "Demo status", type: "select", options: [{ value: "Demo assigned", label: "Demo assigned" }, { value: "Demo parked", label: "Demo parked" }], required: true }
      ]
    };
    if (kind === "passenger" || kind === "conductor") return {
      title: record ? `Edit demo ${kind}` : `Add demo ${kind}`,
      fields: [
        { name: "id", label: "Demo ID", required: true },
        { name: "name", label: "Name", required: true },
        { name: "role", label: "Role", readonly: true },
        { name: "contact", label: "Contact · leave as Not provided for sample data" },
        { name: "status", label: "Demo account status", type: "select", options: kind === "passenger" ? [{ value: "Demo sample", label: "Demo sample" }, { value: "Demo inactive", label: "Demo inactive" }] : [{ value: "Demo profile", label: "Demo profile" }, { value: "Demo inactive", label: "Demo inactive" }] }
      ]
    };
    if (kind === "mandal") return {
      title: `Edit ${record?.name || "mandal"} demo note`,
      fields: [{ name: "note", label: "Service note · demo only", type: "textarea", value: state.mandalNotes[record?.id] || "Information not available yet." }]
    };
    if (kind === "ticket") return {
      title: "View demo ticket record",
      fields: [
        { name: "id", label: "Demo ticket reference", readonly: true },
        { name: "passengerId", label: "Passenger demo ID", readonly: true },
        { name: "origin", label: "Starting point", readonly: true },
        { name: "destination", label: "Destination", readonly: true },
        { name: "date", label: "Date", readonly: true },
        { name: "status", label: "Status", readonly: true }
      ]
    };
    return { title: "View demo record", fields: [] };
  }

  function appendEditorField(container, definition, record, readonly) {
    const label = makeElement("label", "field-label", definition.label);
    const value = definition.value ?? record?.[definition.name] ?? "";
    let input;
    if (definition.type === "select") {
      input = document.createElement("select");
      definition.options.forEach((option) => input.add(new Option(option.label, option.value)));
      input.value = value;
      if (readonly) input.disabled = true;
    } else if (definition.type === "textarea") {
      input = document.createElement("textarea");
      input.rows = 3;
      input.value = Array.isArray(value) ? value.join(", ") : value;
      input.readOnly = readonly;
    } else {
      input = document.createElement("input");
      input.type = "text";
      input.value = value;
      input.readOnly = readonly || definition.readonly === true;
    }
    input.name = definition.name;
    input.id = `editor-${definition.name}`;
    input.required = definition.required === true && !readonly;
    label.htmlFor = input.id;
    label.append(input);
    container.append(label);
  }

  function openEditor(kind, recordId, readonly) {
    const record = recordId ? editorRecord(kind, recordId) : null;
    if (recordId && !record) return;
    if (record && record.isDemo === false && !readonly) return;
    editingRecord = { kind, id: recordId || "", readonly: Boolean(readonly), record };
    const schema = editorSchema(kind, record);
    document.getElementById("dialogTitle").textContent = schema.title;
    const fields = document.getElementById("recordFields");
    fields.replaceChildren();
    schema.fields.forEach((field) => appendEditorField(fields, field, record, Boolean(readonly)));
    document.getElementById("dialogNote").textContent = readonly
      ? "This record is read-only. Demo samples are not verified accounts, routes, or tickets."
      : "This edit stays in this page's memory. Demo stops and routes do not update passenger data or live services.";
    document.getElementById("dialogSaveButton").hidden = Boolean(readonly);
    document.getElementById("cancelDialogButton").textContent = readonly ? "Close" : "Cancel";
    document.getElementById("recordDialog").showModal();
  }

  function nextId(prefix) {
    const id = `${prefix}-DEMO-${String(idSequence).padStart(3, "0")}`;
    idSequence += 1;
    return id;
  }

  function applyEditorValues(entry, values) {
    const { kind, id, record } = entry;
    if (kind === "mandal") {
      state.mandalNotes[id] = values.note.trim() || "Information not available yet.";
      return;
    }
    const collectionName = kind === "stop" ? "stops" : kind === "route" ? "routes" : kind === "bus" ? "buses" : `${kind}s`;
    const collection = state[collectionName];
    if (!collection) return;
    const updated = { ...(record || {}), ...values, isDemo: true };
    if (kind === "stop") updated.id = id || nextId("STOP");
    if (kind === "route") {
      updated.id = id || nextId("ROUTE");
      updated.intermediateStops = values.intermediateStops.trim();
    }
    if (kind === "bus") updated.id = id || nextId("BUS");
    if (kind === "passenger" || kind === "conductor") {
      updated.id = id || nextId(kind.toUpperCase());
      updated.role = kind === "passenger" ? "Passenger" : "Conductor";
    }
    if (id) {
      const index = collection.findIndex((item) => item.id === id);
      if (index >= 0) collection[index] = updated;
    } else {
      collection.push(updated);
    }
  }

  document.getElementById("recordForm").addEventListener("submit", (event) => {
    event.preventDefault();
    if (!editingRecord || editingRecord.readonly) return;
    const formData = new FormData(event.currentTarget);
    const values = Object.fromEntries(formData.entries());
    applyEditorValues(editingRecord, values);
    document.getElementById("recordDialog").close();
    editingRecord = null;
    renderAll();
  });

  function closeEditor() {
    document.getElementById("recordDialog").close();
    editingRecord = null;
  }

  document.getElementById("closeDialogButton").addEventListener("click", closeEditor);
  document.getElementById("cancelDialogButton").addEventListener("click", closeEditor);
  document.getElementById("recordDialog").addEventListener("click", (event) => {
    if (event.target === event.currentTarget) closeEditor();
  });

  function deleteRecord(kind, id) {
    const confirmed = window.confirm("Delete this demo record from the current page session? This cannot affect any real transport data.");
    if (!confirmed) return;
    const collectionName = kind === "stop" ? "stops" : kind === "route" ? "routes" : "buses";
    state[collectionName] = state[collectionName].filter((record) => record.id !== id);
    renderAll();
  }

  document.getElementById("addStopButton").addEventListener("click", () => openEditor("stop"));
  document.getElementById("addRouteButton").addEventListener("click", () => openEditor("route"));
  document.getElementById("addBusButton").addEventListener("click", () => openEditor("bus"));
  document.getElementById("closeMandalDetail").addEventListener("click", () => {
    document.getElementById("mandalDetail").hidden = true;
    selectedMandalId = "";
    if (location.hash.startsWith("#mandal/")) history.replaceState(null, "", `${location.pathname}${location.search}`);
  });
  document.getElementById("editMandalButton").addEventListener("click", () => {
    if (selectedMandalId) openEditor("mandal", selectedMandalId);
  });
  document.getElementById("viewMandalStopsButton").addEventListener("click", () => {
    if (selectedMandalId) document.getElementById("stopMandalFilter").value = selectedMandalId;
    renderStops();
    selectView("stops");
  });
  document.getElementById("viewMandalRoutesButton").addEventListener("click", () => {
    if (selectedMandalId) document.getElementById("routeMandalFilter").value = selectedMandalId;
    renderRoutes();
    selectView("routes");
  });

  function renderAnnouncements() {
    const container = document.getElementById("announcementList");
    container.replaceChildren();
    state.announcements.forEach((announcement) => {
      const card = makeElement("article", "announcement-card");
      card.append(
        makeElement("strong", "", announcement.title),
        makeElement("span", "", `${announcement.mandalName} · DEMO PREVIEW · NOT SENT`),
        makeElement("p", "", announcement.description)
      );
      container.append(card);
    });
    document.getElementById("announcementsEmpty").hidden = state.announcements.length > 0;
  }

  function updateAnnouncementPreview() {
    const title = document.getElementById("announcementTitle").value.trim();
    const mandalId = document.getElementById("announcementMandal").value;
    const description = document.getElementById("announcementDescription").value.trim();
    document.getElementById("announcementPreviewTitle").textContent = title || "Your title will appear here";
    document.getElementById("announcementPreviewMandal").textContent = mandalId === "all" ? "All ASR District mandals" : mandalId ? mandalName(mandalId) : "Choose a target mandal";
    document.getElementById("announcementPreviewDescription").textContent = description || "Type a message to preview it locally.";
  }

  ["announcementTitle", "announcementMandal", "announcementDescription"].forEach((id) => {
    document.getElementById(id).addEventListener("input", updateAnnouncementPreview);
    document.getElementById(id).addEventListener("change", updateAnnouncementPreview);
  });

  document.getElementById("announcementForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const title = document.getElementById("announcementTitle").value.trim();
    const mandalId = document.getElementById("announcementMandal").value;
    const description = document.getElementById("announcementDescription").value.trim();
    if (!title || !mandalId || !description) return;
    state.announcements.unshift({
      id: nextId("ANNOUNCEMENT"),
      title,
      mandalId,
      mandalName: mandalId === "all" ? "All ASR District mandals" : mandalName(mandalId),
      description
    });
    renderAnnouncements();
    document.getElementById("announcementStatus").textContent = "Demo preview created in this page only. It was not sent or saved.";
  });

  function applySettings() {
    const form = document.getElementById("settingsForm");
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      state.adminName = document.getElementById("adminNameInput").value.trim() || "Demo Admin";
      document.getElementById("adminNameDisplay").textContent = state.adminName;
      document.getElementById("welcomeAdminName").textContent = state.adminName;
      document.body.classList.toggle("high-contrast", document.getElementById("adminTheme").value === "contrast");
      document.body.classList.toggle("compact-view", document.getElementById("adminDensity").value === "compact");
      const language = document.getElementById("adminLanguage").value;
      document.documentElement.lang = language === "తెలుగు" ? "te" : language === "हिन्दी" ? "hi" : language === "ଓଡ଼ିଆ" ? "or" : "en";
      const notificationsEnabled = document.getElementById("adminNotificationPreference").checked;
      document.getElementById("settingsStatus").textContent =
        `Settings applied on this page only. Language is a preference, not a translation; demo notifications ${notificationsEnabled ? "are enabled" : "are disabled"}.`;
    });
  }
  applySettings();

  document.getElementById("reportPeriod").addEventListener("change", (event) => {
    state.reportPeriod = event.currentTarget.value;
    renderCharts(state.reportPeriod);
  });

  document.getElementById("exportReportButton").addEventListener("click", () => {
    const period = state.reportPeriod === "monthly" ? "Monthly demo" : "Weekly demo";
    const rows = [
      ["SMART MOVE — DEMO REPORT — NOT ACTUAL DISTRICT STATISTICS"],
      ["Report period", period],
      ["Mandal", "Verified bus stops", "Verified routes"]
    ];
    mandals.forEach((mandal) => rows.push([
      mandal.name,
      String(countForMandal(mandal.id, getVerifiedStops())),
      String(countForMandal(mandal.id, getVerifiedRoutes()))
    ]));
    const csv = rows.map((row) => row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const download = document.createElement("a");
    download.href = url;
    download.download = `smart-move-${state.reportPeriod}-demo-report.csv`;
    document.body.append(download);
    download.click();
    download.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 0);
  });

  function renderAll() {
    renderStats();
    renderMandals();
    if (selectedMandalId) renderMandalDetail();
    renderStops();
    renderRoutes();
    renderBuses();
    renderPeople("passenger");
    renderPeople("conductor");
    renderTickets();
    renderCharts(state.reportPeriod);
    renderAnnouncements();
  }

  const initialMandalId = location.hash.startsWith("#mandal/") ? location.hash.slice("#mandal/".length) : "";
  renderAll();
  if (mandalById(initialMandalId)) openMandal(initialMandalId);
  else selectView("overview");
});
