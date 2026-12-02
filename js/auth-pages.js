import { initPasswordToggles, initHeaderUserMenu } from "./ui-auth.js";
import {
  validateRequired,
  validateFullname,
  validateEmail,
  validateLoginPassword,
  validatePasswordStrength,
  validatePasswordConfirm,
  validateBirthdate,
  validatePostalCode,
  validateOptionalUsername,
  validatePrivacyAccepted,
  showFormAlert,
  clearFormAlert,
  setSubmitLoading,
  setupFormValidation,
} from "./auth-validators.js";
import { registerUser, loginUser } from "./auth-service.js";

/**
 * Inicializa validación en tiempo real y envío real a Firebase en registro.html.
 */
function initRegisterForm(form) {
  const alertEl = document.getElementById("register-alert");
  const alertMsgEl = document.getElementById("register-alert-message");
  const submitBtn = form.querySelector('button[type="submit"]');
  const defaultBtnLabel = submitBtn ? submitBtn.textContent.trim() : "Crear cuenta";

  const fullnameInput = document.getElementById("reg-fullname");
  const emailInput = document.getElementById("reg-email");
  const passwordInput = document.getElementById("reg-password");
  const confirmInput = document.getElementById("reg-password-confirm");
  const birthdateInput = document.getElementById("reg-birthdate");
  const usernameInput = document.getElementById("reg-username");
  const streetInput = document.getElementById("reg-street");
  const cityInput = document.getElementById("reg-city");
  const postalCodeInput = document.getElementById("reg-postal-code");
  const privacyInput = document.getElementById("reg-privacy");

  const confirmFieldConfig = {
    input: confirmInput,
    errorEl: document.getElementById("reg-password-confirm-error"),
    validate: () => validatePasswordConfirm(confirmInput.value, passwordInput.value),
  };

  const fieldsConfig = [
    {
      input: fullnameInput,
      errorEl: document.getElementById("reg-fullname-error"),
      validate: () => validateFullname(fullnameInput.value),
    },
    {
      input: emailInput,
      errorEl: document.getElementById("reg-email-error"),
      validate: () => validateEmail(emailInput.value),
    },
    {
      input: passwordInput,
      errorEl: document.getElementById("reg-password-error"),
      validate: () => validatePasswordStrength(passwordInput.value),
      revalidateTargets: [confirmFieldConfig],
    },
    confirmFieldConfig,
    {
      input: birthdateInput,
      errorEl: document.getElementById("reg-birthdate-error"),
      validate: () => validateBirthdate(birthdateInput.value),
    },
    {
      input: usernameInput,
      errorEl: document.getElementById("reg-username-error"),
      validate: () => validateOptionalUsername(usernameInput.value),
    },
    {
      input: streetInput,
      errorEl: document.getElementById("reg-street-error"),
      validate: () => validateRequired(streetInput.value, "Calle y número"),
    },
    {
      input: cityInput,
      errorEl: document.getElementById("reg-city-error"),
      validate: () => validateRequired(cityInput.value, "Ciudad / Municipio"),
    },
    {
      input: postalCodeInput,
      errorEl: document.getElementById("reg-postal-code-error"),
      validate: () => validatePostalCode(postalCodeInput.value),
    },
    {
      input: privacyInput,
      errorEl: document.getElementById("reg-privacy-error"),
      validate: () => validatePrivacyAccepted(privacyInput.checked),
    },
  ];

  const validateAll = setupFormValidation(fieldsConfig);
  let isSubmitting = false;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    clearFormAlert(alertEl);

    const { allValid, firstInvalidInput } = validateAll();
    if (!allValid) {
      showFormAlert(
        alertEl,
        alertMsgEl,
        "error",
        "Revisa los datos del formulario",
        "Corrige los campos marcados en rojo antes de crear tu cuenta."
      );
      if (firstInvalidInput) firstInvalidInput.focus();
      return;
    }

    const payload = {
      fullname: fullnameInput.value.trim(),
      email: emailInput.value.trim().toLowerCase(),
      password: passwordInput.value,
      birthdate: birthdateInput.value,
      username: usernameInput.value.trim(),
      address: {
        street: streetInput.value.trim(),
        city: cityInput.value.trim(),
        postalCode: postalCodeInput.value.trim(),
      },
      privacyAccepted: privacyInput.checked,
    };

    try {
      isSubmitting = true;
      setSubmitLoading(submitBtn, true, "Creando cuenta...", defaultBtnLabel);

      const response = await registerUser(payload);

      passwordInput.value = "";
      confirmInput.value = "";
      form.reset();

      showFormAlert(
        alertEl,
        alertMsgEl,
        "success",
        "¡Cuenta creada correctamente!",
        `Bienvenido/a, ${response.user.displayName}. Tu perfil se ha guardado de forma segura en MurciaGram.`,
        { focus: true }
      );
    } catch (error) {
      showFormAlert(
        alertEl,
        alertMsgEl,
        "error",
        "No se pudo completar el registro",
        error?.message || "Ha ocurrido un error inesperado. Inténtalo de nuevo.",
        { focus: true }
      );
    } finally {
      isSubmitting = false;
      setSubmitLoading(submitBtn, false, "Creando cuenta...", defaultBtnLabel);
    }
  });
}

/**
 * Inicializa validación en tiempo real y autenticación real con Firebase en login.html.
 */
function initLoginForm(form) {
  const alertEl = document.getElementById("login-alert");
  const alertMsgEl = document.getElementById("login-alert-message");
  const submitBtn = form.querySelector('button[type="submit"]');
  const defaultBtnLabel = submitBtn ? submitBtn.textContent.trim() : "Iniciar sesión";

  const emailInput = document.getElementById("login-email");
  const passwordInput = document.getElementById("login-password");

  const fieldsConfig = [
    {
      input: emailInput,
      errorEl: document.getElementById("login-email-error"),
      validate: () => validateEmail(emailInput.value),
    },
    {
      input: passwordInput,
      errorEl: document.getElementById("login-password-error"),
      validate: () => validateLoginPassword(passwordInput.value),
    },
  ];

  const validateAll = setupFormValidation(fieldsConfig);
  let isSubmitting = false;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    clearFormAlert(alertEl);

    const { allValid, firstInvalidInput } = validateAll();
    if (!allValid) {
      showFormAlert(
        alertEl,
        alertMsgEl,
        "error",
        "No se pudo iniciar sesión",
        "Comprueba el correo electrónico y la contraseña introducidos."
      );
      if (firstInvalidInput) firstInvalidInput.focus();
      return;
    }

    const credentials = {
      email: emailInput.value.trim().toLowerCase(),
      password: passwordInput.value,
    };

    try {
      isSubmitting = true;
      setSubmitLoading(submitBtn, true, "Iniciando sesión...", defaultBtnLabel);

      const response = await loginUser(credentials);
      passwordInput.value = "";

      showFormAlert(
        alertEl,
        alertMsgEl,
        "success",
        "Sesión iniciada correctamente",
        `Has accedido como ${response.user.email}. Tu acceso ha quedado registrado.`,
        { focus: true }
      );
    } catch (error) {
      passwordInput.value = "";
      showFormAlert(
        alertEl,
        alertMsgEl,
        "error",
        "Error de autenticación",
        error?.message || "No se pudo verificar tu cuenta en este momento.",
        { focus: true }
      );
    } finally {
      isSubmitting = false;
      setSubmitLoading(submitBtn, false, "Iniciando sesión...", defaultBtnLabel);
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initPasswordToggles();
  initHeaderUserMenu();

  const registerForm = document.getElementById("register-form");
  if (registerForm) initRegisterForm(registerForm);

  const loginForm = document.getElementById("login-form");
  if (loginForm) initLoginForm(loginForm);
});
