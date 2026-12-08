(() => {
  let activeMap = null;

  function hasCoordinates(point) {
    return Number.isFinite(point?.latitude) && Number.isFinite(point?.longitude);
  }

  function showUnavailable(element, title, message) {
    element.replaceChildren();
    element.hidden = false;
    const heading = document.createElement("h3");
    heading.textContent = title;
    const description = document.createElement("p");
    description.textContent = message;
    element.append(heading, description);
  }

  function addTileLayer(map) {
    window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19
    }).addTo(map);
  }

  function render({ mapElement, emptyElement, captionElement, route, boardingStopId, passengerLocation }) {
    emptyElement.hidden = true;
    if (activeMap) {
      activeMap.remove();
      activeMap = null;
    }
    mapElement.replaceChildren();

    const routeStops = Array.isArray(route?.stops) ? route.stops : [];
    const stopPoints = routeStops.filter(hasCoordinates);
    const tracking = route?.tracking || null;
    const busLocation = tracking?.location || tracking || null;
    const hasBusCoordinates = hasCoordinates(busLocation);
    const hasRouteLocation = stopPoints.length > 0 || hasBusCoordinates;
    const hasPassengerLocation = hasCoordinates(passengerLocation);

    if (!window.L) {
      showUnavailable(emptyElement, "Interactive map unavailable", "The map could not be loaded. Check your connection and try again.");
      return;
    }
    if (!hasRouteLocation && !hasPassengerLocation) {
      showUnavailable(
        emptyElement,
        route ? "Bus location not available" : "No selected bus route",
        "No verified route coordinates or authorised bus GPS location are available. No simulated movement is shown."
      );
      return;
    }

    const center = hasBusCoordinates
      ? [busLocation.latitude, busLocation.longitude]
      : hasPassengerLocation
        ? [passengerLocation.latitude, passengerLocation.longitude]
        : [stopPoints[0].latitude, stopPoints[0].longitude];
    activeMap = window.L.map(mapElement, { scrollWheelZoom: true }).setView(center, 12);
    addTileLayer(activeMap);

    const bounds = [];
    const completeStopPath = routeStops.length > 1 && routeStops.every(hasCoordinates);
    const path = Array.isArray(route?.pathCoordinates) && route.pathCoordinates.length > 1
      ? route.pathCoordinates
      : completeStopPath
        ? routeStops.map((stop) => [stop.latitude, stop.longitude])
        : [];
    if (path.length > 1) {
      window.L.polyline(path, { color: "#0878E8", weight: 5, opacity: .84 }).addTo(activeMap);
      path.forEach((point) => bounds.push(point));
    }

    stopPoints.forEach((stop) => {
      const coordinates = [stop.latitude, stop.longitude];
      bounds.push(coordinates);
      const isStart = stop.id === routeStops[0]?.id;
      const isDestination = stop.id === routeStops[routeStops.length - 1]?.id;
      const isBoarding = stop.id === boardingStopId;
      const marker = window.L.circleMarker(coordinates, {
        radius: isBoarding ? 10 : 7,
        color: isBoarding ? "#08BBD0" : "#FFFFFF",
        weight: isBoarding ? 4 : 2,
        fillColor: isStart ? "#073B73" : isDestination ? "#08BBD0" : "#0878E8",
        fillOpacity: 1
      }).addTo(activeMap);

      const popup = document.createElement("div");
      const name = document.createElement("strong");
      name.textContent = stop.name;
      popup.append(name);
      if (isBoarding) {
        const selected = document.createElement("div");
        selected.textContent = "Your selected boarding stop";
        popup.append(selected);
      }
      marker.bindPopup(popup);
    });

    if (hasBusCoordinates) {
      const busMarker = window.L.divIcon({
        className: "",
        html: '<span class="bus-location-marker"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 17h14M7 17v2m10-2v2M6 13V7a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v6M6 13h12"/><circle cx="8" cy="16" r="1"/><circle cx="16" cy="16" r="1"/></svg></span>',
        iconSize: [34, 34],
        iconAnchor: [17, 17]
      });
      window.L.marker([busLocation.latitude, busLocation.longitude], { icon: busMarker })
        .addTo(activeMap)
        .bindPopup("Authorised bus GPS location");
      bounds.push([busLocation.latitude, busLocation.longitude]);
    }

    if (hasPassengerLocation) {
      const passengerMarker = window.L.circleMarker(
        [passengerLocation.latitude, passengerLocation.longitude],
        { radius: 8, color: "#FFFFFF", weight: 3, fillColor: "#259773", fillOpacity: 1 }
      ).addTo(activeMap);
      passengerMarker.bindPopup("Your location");
      bounds.push([passengerLocation.latitude, passengerLocation.longitude]);
    }

    if (bounds.length > 1) activeMap.fitBounds(bounds, { padding: [30, 30], maxZoom: 15 });
    else activeMap.setView(center, 14);

    captionElement.textContent = hasBusCoordinates
      ? tracking?.status === "live" ? "Live GPS location from the authorised source." : "Last location received from the authorised source."
      : hasPassengerLocation && !hasRouteLocation
        ? "Your location is shown; bus route data is unavailable."
        : path.length > 1
          ? "Verified route path and stop locations."
          : "Verified stop locations; route path is unavailable.";
  }

  window.SMART_MOVE_TRACKING_MAP = { render };
})();
