document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.getElementById("navToggle");
  const navigation = document.getElementById("primaryNavigation");
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  const mandalGrid = document.getElementById("mandalGrid");
  const localDemoMessages = [];

  function closeNavigation() {
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
  }

  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    navToggle.setAttribute("aria-label", expanded ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("is-open", !expanded);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeNavigation();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
      closeNavigation();
      navToggle.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (navToggle.getAttribute("aria-expanded") === "true" && !event.target.closest(".site-header")) {
      closeNavigation();
    }
  });

  const mandals = window.SMART_MOVE_MANDALS;
  if (Array.isArray(mandals) && mandals.length) {
    const fragment = document.createDocumentFragment();
    mandals.forEach((mandal) => {
      const link = document.createElement("a");
      link.className = "mandal-card";
      link.href = `passenger-dashboard.html#mandal/${encodeURIComponent(mandal.id)}`;
      link.setAttribute("aria-label", `Open ${mandal.name} details in the passenger dashboard`);

      const pin = document.createElement("span");
      pin.className = "mandal-pin";
      pin.setAttribute("aria-hidden", "true");
      pin.innerHTML = '<svg viewBox="0 0 24 24"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>';

      const name = document.createElement("span");
      name.className = "mandal-name";
      name.textContent = mandal.name;

      const arrow = document.createElement("span");
      arrow.className = "mandal-arrow";
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "→";

      link.append(pin, name, arrow);
      fragment.append(link);
    });
    mandalGrid.replaceChildren(fragment);
  } else {
    mandalGrid.replaceChildren();
    const message = document.createElement("p");
    message.className = "mandal-loading";
    message.textContent = "The mandal directory is currently unavailable.";
    mandalGrid.append(message);
  }

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.textContent = "";
    formStatus.removeAttribute("data-state");

    const requiredFields = [...contactForm.querySelectorAll("[required]")];
    const emptyField = requiredFields.find((field) => !field.value.trim());
    if (emptyField) {
      formStatus.textContent = "Please complete all fields before submitting.";
      formStatus.dataset.state = "error";
      emptyField.focus();
      return;
    }

    const email = document.getElementById("contactEmail");
    if (!email.checkValidity()) {
      email.reportValidity();
      return;
    }

    localDemoMessages.push({
      name: document.getElementById("contactName").value.trim(),
      email: email.value.trim(),
      subject: document.getElementById("contactSubject").value.trim(),
      message: document.getElementById("contactMessage").value.trim()
    });
    formStatus.textContent = "Thank you! Your demo message has been recorded locally. Nothing was emailed or sent to support.";
    contactForm.reset();
  });

  document.querySelectorAll("[data-policy]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const dialogId = link.dataset.policy === "privacy" ? "privacy-policy" : "terms-of-use";
      document.getElementById(dialogId).showModal();
    });
  });

  document.getElementById("copyrightYear").textContent = String(new Date().getFullYear());
});
