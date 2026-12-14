(() => {
  const lockScreen = document.getElementById("vaultLock");
  const vaultContent = document.getElementById("vaultContent");
  const form = document.getElementById("vaultForm");
  const passwordInput = document.getElementById("vaultPassword");
  const submitButton = document.getElementById("vaultSubmit");
  const feedback = document.getElementById("vaultFeedback");
  const lockButton = document.getElementById("vaultLockButton");
  const localPassword = window.LOCAL_VAULT_PASSWORD;

  if (!lockScreen || !vaultContent || !form || !passwordInput || !submitButton || !feedback || !lockButton) return;

  if (typeof localPassword !== "string" || !localPassword) {
    passwordInput.disabled = true;
    submitButton.disabled = true;
    feedback.textContent = "No se encontró vault-config.local.js. Esta copia permanecerá bloqueada.";
    return;
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    if (passwordInput.value === localPassword) {
      feedback.textContent = "";
      passwordInput.removeAttribute("aria-invalid");
      passwordInput.value = "";
      lockScreen.hidden = true;
      vaultContent.hidden = false;
      lockButton.focus();
      return;
    }

    feedback.textContent = "La contraseña no coincide. Inténtalo nuevamente.";
    passwordInput.setAttribute("aria-invalid", "true");
    passwordInput.select();
  });

  passwordInput.addEventListener("input", () => {
    passwordInput.removeAttribute("aria-invalid");
    feedback.textContent = "";
  });

  lockButton.addEventListener("click", () => {
    vaultContent.hidden = true;
    lockScreen.hidden = false;
    passwordInput.value = "";
    passwordInput.removeAttribute("aria-invalid");
    feedback.textContent = "La caja fuerte está bloqueada.";
    passwordInput.focus();
  });
})();
