document.addEventListener("DOMContentLoaded", () => {
  const demo = window.SMART_MOVE_TRAVEL_ID_DEMO;
  const profileForm = document.getElementById("profileForm");
  const profileReadOnly = document.getElementById("profileReadOnly");
  const editProfileButton = document.getElementById("editProfileButton");
  const preferencesForm = document.getElementById("preferencesForm");
  const passwordForm = document.getElementById("passwordForm");
  const navToggle = document.getElementById("navToggle");
  const sidebar = document.querySelector(".sidebar");
  const navLinks = [...document.querySelectorAll(".nav-link")];
  const photoUpload = document.getElementById("photoUpload");
  const profilePhotoPlaceholder = document.getElementById("profilePhotoPlaceholder");
  const profilePhotoImage = document.getElementById("profilePhotoImage");
  const editPhotoPlaceholder = document.getElementById("editPhotoPlaceholder");
  const editPhotoImage = document.getElementById("editPhotoImage");
  const preferenceControls = {
    language: [
      document.getElementById("preferenceLanguage"),
      document.getElementById("accessibilityLanguage")
    ],
    voiceAssistant: [
      document.getElementById("voicePreference"),
      document.getElementById("voiceAccessibilityToggle")
    ],
    travelNotifications: [document.getElementById("travelNotifications")],
    ticketNotifications: [document.getElementById("ticketNotifications")],
    mapView: [document.getElementById("mapViewPreference")],
    textSize: [document.getElementById("textSizePreference")],
    highContrast: [document.getElementById("highContrastToggle")],
    simpleNavigation: [document.getElementById("simpleNavigationToggle")]
  };
  const largeTextToggle = document.getElementById("largeTextToggle");

  let savedProfile = {
    fullName: demo?.passenger?.name || "Demo Passenger",
    travelId: demo?.passenger?.travelId || "Travel ID unavailable",
    mobile: "+91 00000 00000",
    email: "demo.passenger@example.test",
    language: "English",
    photoDataUrl: ""
  };
  let savedPreferences = {
    language: "English",
    voiceAssistant: true,
    travelNotifications: true,
    ticketNotifications: false,
    mapView: "List",
    textSize: "normal",
    highContrast: false,
    simpleNavigation: false
  };
  let draftPhotoDataUrl = "";

  function displayPhoto(dataUrl, summary = false) {
    const image = summary ? profilePhotoImage : editPhotoImage;
    const placeholder = summary ? profilePhotoPlaceholder : editPhotoPlaceholder;
    if (dataUrl) {
      image.src = dataUrl;
      image.hidden = false;
      placeholder.hidden = true;
    } else {
      image.removeAttribute("src");
      image.hidden = true;
      placeholder.hidden = false;
    }
  }

  function renderProfile() {
    document.getElementById("profileName").textContent = savedProfile.fullName;
    document.getElementById("profileTravelId").textContent = savedProfile.travelId;
    document.getElementById("travelInfoId").textContent = savedProfile.travelId;
    document.getElementById("profileMobile").textContent = savedProfile.mobile;
    document.getElementById("profileEmail").textContent = savedProfile.email;
    document.getElementById("profileLanguage").textContent = savedProfile.language;
    document.getElementById("readName").textContent = savedProfile.fullName;
    document.getElementById("readMobile").textContent = savedProfile.mobile;
    document.getElementById("readEmail").textContent = savedProfile.email;
    document.getElementById("readLanguage").textContent = savedProfile.language;
    displayPhoto(savedProfile.photoDataUrl, true);
  }

  function fillProfileForm(profile) {
    document.getElementById("editFullName").value = profile.fullName;
    document.getElementById("editMobile").value = profile.mobile;
    document.getElementById("editEmail").value = profile.email;
    document.getElementById("editLanguage").value = profile.language;
    draftPhotoDataUrl = profile.photoDataUrl;
    displayPhoto(draftPhotoDataUrl);
    photoUpload.value = "";
    document.getElementById("photoStatus").textContent = "";
  }

  function setPreferencesControls(preferences) {
    Object.entries(preferenceControls).forEach(([key, controls]) => {
      controls.forEach((control) => {
        if (control.type === "checkbox") {
          control.checked = Boolean(preferences[key]);
        } else {
          control.value = preferences[key];
        }
      });
    });
    largeTextToggle.checked = preferences.textSize === "large";
    applyPreferences(preferences);
  }

  function readPreferences() {
    return {
      language: document.getElementById("preferenceLanguage").value,
      voiceAssistant: document.getElementById("voicePreference").checked,
      travelNotifications: document.getElementById("travelNotifications").checked,
      ticketNotifications: document.getElementById("ticketNotifications").checked,
      mapView: document.getElementById("mapViewPreference").value,
      textSize: largeTextToggle.checked ? "large" : "normal",
      highContrast: document.getElementById("highContrastToggle").checked,
      simpleNavigation: document.getElementById("simpleNavigationToggle").checked
    };
  }

  function applyPreferences(preferences) {
    document.body.classList.toggle("large-text", preferences.textSize === "large");
    document.body.classList.toggle("high-contrast", preferences.highContrast);
    document.body.classList.toggle("simple-navigation", preferences.simpleNavigation);
    document.documentElement.dataset.preferredLanguage = preferences.language;
    document.getElementById("profileLanguage").textContent = preferences.language;
  }

  function syncPreferenceControls(source) {
    const group = Object.values(preferenceControls).find((controls) => controls.includes(source));
    if (group) {
      group.forEach((control) => {
        if (control !== source) {
          if (control.type === "checkbox") control.checked = source.checked;
          else control.value = source.value;
        }
      });
    }
    if (source === largeTextToggle || source === preferenceControls.textSize[0]) {
      const large = source === largeTextToggle ? source.checked : source.value === "large";
      largeTextToggle.checked = large;
      preferenceControls.textSize[0].value = large ? "large" : "normal";
    }
    const preferences = readPreferences();
    applyPreferences(preferences);
    document.getElementById("preferencesStatus").textContent = "Unsaved preference changes are applied on this page only.";
    document.getElementById("accessibilityStatus").textContent = "Preference preview updated. Save Preferences to keep it for this page session.";
  }

  function showProfileEditor(show) {
    profileForm.hidden = !show;
    profileReadOnly.hidden = show;
    editProfileButton.hidden = show;
    if (show) {
      fillProfileForm(savedProfile);
      document.getElementById("profileFormStatus").textContent = "";
      document.getElementById("profileReadOnlyStatus").textContent = "";
      profileForm.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  function renderTravelData() {
    const journeys = demo?.passenger?.journeys || [];
    const historyBody = document.getElementById("journeyHistoryBody");
    const recentTickets = document.getElementById("recentTicketsList");
    const destinations = document.getElementById("frequentDestinations");
    historyBody.replaceChildren();
    recentTickets.replaceChildren();
    destinations.replaceChildren();

    if (!journeys.length) {
      const row = document.createElement("tr");
      const cell = document.createElement("td");
      cell.colSpan = 4;
      cell.textContent = "No sample journey history is available.";
      row.append(cell);
      historyBody.append(row);
      recentTickets.textContent = "No sample tickets are available.";
      destinations.textContent = "No sample destinations are available.";
      return;
    }

    const destinationCounts = new Map();
    journeys.forEach((journey, index) => {
      const row = document.createElement("tr");
      [journey.origin, journey.destination, journey.date].forEach((value) => {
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
      historyBody.append(row);

      const reference = `SM-TKT-DEMO-${String(index + 1).padStart(3, "0")}`;
      const ticket = document.createElement("article");
      ticket.className = "recent-ticket";
      const detail = document.createElement("span");
      const ticketReference = document.createElement("strong");
      ticketReference.textContent = reference;
      const route = document.createElement("small");
      route.textContent = `${journey.origin} → ${journey.destination} · ${journey.date}`;
      detail.append(ticketReference, route);
      const ticketStatus = document.createElement("span");
      ticketStatus.className = "journey-status";
      ticketStatus.textContent = "Sample · not issued";
      ticket.append(detail, ticketStatus);
      recentTickets.append(ticket);
      destinationCounts.set(journey.destination, (destinationCounts.get(journey.destination) || 0) + 1);
    });

    [...destinationCounts.entries()]
      .sort((first, second) => second[1] - first[1] || first[0].localeCompare(second[0]))
      .forEach(([destination, count]) => {
        const item = document.createElement("li");
        item.textContent = `${destination} · ${count} sample ${count === 1 ? "journey" : "journeys"}`;
        destinations.append(item);
      });
  }

  function updateActiveNavigation() {
    const activeId = window.location.hash.slice(1) || "profileOverview";
    navLinks.forEach((link) => {
      const active = link.hash.slice(1) === activeId;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  navToggle.addEventListener("click", () => {
    const open = sidebar.classList.toggle("nav-open");
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close profile navigation" : "Open profile navigation");
  });
  navLinks.forEach((link) => link.addEventListener("click", () => {
    sidebar.classList.remove("nav-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open profile navigation");
  }));
  window.addEventListener("hashchange", updateActiveNavigation);

  editProfileButton.addEventListener("click", () => showProfileEditor(true));
  document.getElementById("cancelProfileButton").addEventListener("click", () => {
    fillProfileForm(savedProfile);
    showProfileEditor(false);
    document.getElementById("profileReadOnlyStatus").textContent = "Changes cancelled. Your saved demo profile was restored.";
  });
  profileForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!profileForm.reportValidity()) return;
    const editedProfile = {
      ...savedProfile,
      fullName: document.getElementById("editFullName").value.trim(),
      mobile: document.getElementById("editMobile").value.trim(),
      email: document.getElementById("editEmail").value.trim(),
      language: document.getElementById("editLanguage").value,
      photoDataUrl: draftPhotoDataUrl
    };
    if (!editedProfile.fullName || !editedProfile.mobile || !editedProfile.email) {
      document.getElementById("profileFormStatus").textContent = "Enter a name, mobile number and valid email address.";
      return;
    }
    savedProfile = editedProfile;
    document.getElementById("profileFormStatus").textContent = "Changes applied to this page only. Nothing was uploaded or saved.";
    renderProfile();
    savedPreferences = { ...savedPreferences, language: savedProfile.language };
    setPreferencesControls(savedPreferences);
    document.getElementById("profileReadOnlyStatus").textContent = "Profile changes applied to this page only. Nothing was uploaded or saved.";
    window.setTimeout(() => showProfileEditor(false), 350);
  });

  photoUpload.addEventListener("change", () => {
    const file = photoUpload.files?.[0];
    const photoStatus = document.getElementById("photoStatus");
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
      photoStatus.textContent = "Choose a PNG, JPEG or WebP image.";
      photoUpload.value = "";
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      photoStatus.textContent = "Image is over 2 MB. Choose a smaller file.";
      photoUpload.value = "";
      return;
    }
    const reader = new FileReader();
    reader.addEventListener("load", () => {
      if (typeof reader.result !== "string") {
        photoStatus.textContent = "The selected image could not be previewed.";
        return;
      }
      draftPhotoDataUrl = reader.result;
      displayPhoto(draftPhotoDataUrl);
      photoStatus.textContent = "Local image preview ready. It has not been uploaded.";
    });
    reader.addEventListener("error", () => {
      photoStatus.textContent = "The selected image could not be read. Please choose another file.";
    });
    reader.readAsDataURL(file);
  });

  Object.values(preferenceControls).flat().forEach((control) => {
    control.addEventListener("change", () => syncPreferenceControls(control));
  });
  largeTextToggle.addEventListener("change", () => syncPreferenceControls(largeTextToggle));

  preferencesForm.addEventListener("submit", (event) => {
    event.preventDefault();
    savedPreferences = readPreferences();
    savedProfile.language = savedPreferences.language;
    if (!profileForm.hidden) document.getElementById("editLanguage").value = savedPreferences.language;
    renderProfile();
    setPreferencesControls(savedPreferences);
    document.getElementById("preferencesStatus").textContent = "Preferences updated for this page session only. They reset when the page reloads.";
    document.getElementById("accessibilityStatus").textContent = "Preferences applied locally. No settings were sent or stored.";
  });
  document.getElementById("cancelPreferencesButton").addEventListener("click", () => {
    setPreferencesControls(savedPreferences);
    document.getElementById("preferencesStatus").textContent = "Unsaved preference changes cancelled.";
    document.getElementById("accessibilityStatus").textContent = "Saved in-memory preferences restored.";
  });

  passwordForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const currentPassword = document.getElementById("currentPassword");
    const newPassword = document.getElementById("newPassword");
    const confirmPassword = document.getElementById("confirmPassword");
    const status = document.getElementById("passwordStatus");
    if (!currentPassword.value || !newPassword.value || !confirmPassword.value) {
      status.textContent = "Complete all three fields to check the demo form. Nothing will be saved or changed.";
      return;
    }
    if (newPassword.value !== confirmPassword.value) {
      status.textContent = "The new password fields do not match. No password was changed.";
      confirmPassword.focus();
      return;
    }
    status.textContent = "Password changes are unavailable in this demo. No password was checked, changed or stored.";
    passwordForm.reset();
  });

  renderProfile();
  renderTravelData();
  setPreferencesControls(savedPreferences);
  updateActiveNavigation();
});
