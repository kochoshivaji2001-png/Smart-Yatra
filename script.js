document.addEventListener("DOMContentLoaded", () => {
  const tabs = document.querySelectorAll(".tab");
  const passwordInput = document.getElementById("password");
  const passwordToggle = document.querySelector(".password-toggle");
  const loginForm = document.getElementById("loginForm");
  const formMessage = document.getElementById("formMessage");
  const identityInput = document.getElementById("identity");
  const createAccountDialog = document.getElementById("createAccountDialog");
  const accountForm = document.getElementById("accountForm");
  const accountName = document.getElementById("accountName");
  const accountRole = document.getElementById("accountRole");
  const accountStatus = document.getElementById("accountStatus");
  const DEMO_USERNAME = "Garret";
  const DEMO_PASSWORD = "Hannah";

  identityInput.value = DEMO_USERNAME;
  passwordInput.value = DEMO_PASSWORD;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((item) => {
        item.classList.remove("active");
        item.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      formMessage.textContent = "";
      formMessage.className = "form-message";
    });
  });

  passwordToggle.addEventListener("click", () => {
    const isVisible = passwordInput.type === "text";
    passwordInput.type = isVisible ? "password" : "text";
    passwordToggle.classList.toggle("visible", !isVisible);
    passwordToggle.setAttribute("aria-pressed", String(!isVisible));
    passwordToggle.setAttribute("aria-label", isVisible ? "Show password" : "Hide password");
  });

  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formMessage.className = "form-message";

    if (!identityInput.value.trim()) {
      formMessage.textContent = "Please enter your mobile number or email.";
      formMessage.classList.add("error");
      identityInput.focus();
      return;
    }

    if (!passwordInput.value) {
      formMessage.textContent = "Please enter your password.";
      formMessage.classList.add("error");
      passwordInput.focus();
      return;
    }

    const activeTab = document.querySelector(".tab.active");
    const role = activeTab.dataset.role === "conductor" ? "Conductor" : "Passenger";

    if (identityInput.value.trim() !== DEMO_USERNAME || passwordInput.value !== DEMO_PASSWORD) {
      formMessage.textContent = "Invalid demo credentials. Use Garret and Hannah.";
      formMessage.classList.add("error");
      return;
    }

    if (role !== "Passenger") {
      formMessage.textContent = "Please select Passenger Login for the demo.";
      formMessage.classList.add("error");
      return;
    }

    sessionStorage.setItem("smartMoveUser", DEMO_USERNAME);
    formMessage.textContent = "Welcome to SMART MOVE, Garret!";
    formMessage.classList.add("success");
    window.location.href = "passenger-dashboard.html";
  });

  document.getElementById("forgotPassword").addEventListener("click", (event) => {
    event.preventDefault();
    formMessage.textContent = "Password recovery option selected.";
    formMessage.className = "form-message";
  });

  document.getElementById("createAccount").addEventListener("click", () => {
    accountForm.reset();
    accountStatus.textContent = "";
    accountRole.value = document.querySelector(".tab.active").dataset.role;
    createAccountDialog.showModal();
    accountName.focus();
  });

  accountForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!accountForm.reportValidity()) return;
    accountStatus.textContent = "Demo form complete. Registration is not connected, so no account has been created or saved.";
  });

  document.getElementById("closeAccountDialog").addEventListener("click", () => {
    createAccountDialog.close();
  });

  createAccountDialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      createAccountDialog.close();
    }
  });

  createAccountDialog.addEventListener("click", (event) => {
    if (event.target === createAccountDialog) createAccountDialog.close();
  });

  createAccountDialog.addEventListener("close", () => {
    accountForm.reset();
    accountStatus.textContent = "";
  });
});