document.addEventListener("DOMContentLoaded", () => {
  const demo = window.SMART_MOVE_TRAVEL_ID_DEMO;
  const scanQrButton = document.getElementById("scanQrButton");
  const stopCameraButton = document.getElementById("stopCameraButton");
  const cameraPreview = document.getElementById("cameraPreview");
  const cameraPlaceholder = document.getElementById("cameraPlaceholder");
  const scanStatus = document.getElementById("scanStatus");
  const travelIdInput = document.getElementById("travelIdInput");
  const verificationResult = document.getElementById("verificationResult");
  const resultTitle = document.getElementById("resultTitle");
  const resultMessage = document.getElementById("resultMessage");
  let cameraStream = null;
  let barcodeDetector = null;
  let scanFrame = 0;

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
    stopCameraButton.hidden = true;
    scanQrButton.disabled = false;
    if (updateStatus) scanStatus.textContent = "Camera stopped. You can enter the demo ID manually.";
  }

  function showResult(type, title, message) {
    verificationResult.className = `verification-result result-${type}`;
    document.querySelector(".result-symbol").textContent = type === "success" ? "✓" : type === "failure" ? "!" : "i";
    resultTitle.textContent = title;
    resultMessage.textContent = message;
  }

  function verifyDemoIdentifier(value) {
    const normalized = value.trim().toLocaleUpperCase();
    const passenger = demo?.passenger;
    if (!passenger) {
      showResult("failure", "Demo data unavailable", "The sample ID data did not load. No passenger verification was performed.");
      return;
    }
    const validValues = [passenger.travelId, passenger.qrPayload].map((item) => item.toLocaleUpperCase());
    if (validValues.includes(normalized)) {
      showResult(
        "success",
        "Demo identifier recognized",
        `Sample record: ${passenger.name} · ${passenger.status}. This is only a match against fixed demo data, not a real identity check.`
      );
      return;
    }
    showResult(
      "failure",
      "No matching demo ID",
      "The entered value does not match the sample ID. No real passenger database is connected and no real passenger was checked."
    );
  }

  async function scanNextFrame() {
    if (!cameraStream || !barcodeDetector) return;
    try {
      if (cameraPreview.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
        const codes = await barcodeDetector.detect(cameraPreview);
        if (codes.length) {
          travelIdInput.value = codes[0].rawValue;
          stopCamera();
          scanStatus.textContent = "QR content read. Review it and select Check demo ID to see the demonstration result.";
          travelIdInput.focus();
          return;
        }
      }
    } catch (error) {
      stopCamera();
      scanStatus.textContent = "QR scanning stopped because the browser could not read this image. Use manual demo verification.";
      return;
    }
    scanFrame = window.requestAnimationFrame(scanNextFrame);
  }

  async function startCameraScan() {
    if (!window.BarcodeDetector || !navigator.mediaDevices?.getUserMedia) {
      scanStatus.textContent = "Camera QR scanning is not configured or supported in this browser. Enter the demo ID manually or use the demo ID button.";
      return;
    }
    scanQrButton.disabled = true;
    scanStatus.textContent = "Requesting camera access. Allow it only if you want to scan the demo QR.";
    try {
      barcodeDetector = new window.BarcodeDetector({ formats: ["qr_code"] });
      cameraStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" }, audio: false });
      cameraPreview.srcObject = cameraStream;
      cameraPreview.hidden = false;
      cameraPlaceholder.hidden = true;
      stopCameraButton.hidden = false;
      await cameraPreview.play();
      scanStatus.textContent = "Camera active. Hold the QR code inside the preview.";
      scanFrame = window.requestAnimationFrame(scanNextFrame);
    } catch (error) {
      stopCamera();
      const message = error.name === "NotAllowedError"
        ? "Camera permission was denied. You can still enter the demo ID manually."
        : "Camera scanning could not start in this browser. Use manual demo verification.";
      scanStatus.textContent = message;
    }
  }

  document.getElementById("verificationForm").addEventListener("submit", (event) => {
    event.preventDefault();
    if (!travelIdInput.value.trim()) {
      showResult("failure", "Enter a demo ID", "Type the sample Travel ID or scan its demo QR code. No real passenger lookup will occur.");
      travelIdInput.focus();
      return;
    }
    verifyDemoIdentifier(travelIdInput.value);
  });

  document.getElementById("useDemoIdButton").addEventListener("click", () => {
    if (!demo) {
      scanStatus.textContent = "The sample ID could not be loaded. Reload this demonstration page and try again.";
      return;
    }
    travelIdInput.value = demo.passenger.travelId;
    scanStatus.textContent = "Sample ID entered. Select Check demo ID to display the demonstration result.";
    travelIdInput.focus();
  });

  scanQrButton.addEventListener("click", startCameraScan);
  stopCameraButton.addEventListener("click", () => stopCamera(true));
  window.addEventListener("pagehide", () => stopCamera());
});
