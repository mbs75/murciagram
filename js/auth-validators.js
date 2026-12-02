/**
 * Validaciones de cliente y utilidades de feedback visual para MurciaGram.
 *
 * NOTA DE ARQUITECTURA:
 * Estas validaciones en el navegador mejoran la experiencia de usuario y la accesibilidad,
 * pero son estrictamente complementarias a las validaciones de seguridad del backend
 * (Firebase Authentication y las reglas de seguridad de Cloud Firestore), que nunca
 * deben delegarse únicamente al cliente.
 */

const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

const BIRTHDATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const POSTAL_CODE_REGEX = /^(?:0[1-9]|[1-4]\d|5[0-2])\d{3}$/;
const USERNAME_REGEX = /^[a-zA-Z0-9_.-]{3,24}$/;
const SVG_NS = "http://www.w3.org/2000/svg";

const MIN_AGE_YEARS = 14;
const MAX_AGE_YEARS = 120;

const ok = () => ({ valid: true, message: "" });
const fail = (message) => ({ valid: false, message });

/**
 * Valida que un campo obligatorio no esté vacío.
 */
export function validateRequired(value, fieldLabel) {
  if (!value || !value.trim()) {
    return fail(`El campo «${fieldLabel}» es obligatorio.`);
  }
  return ok();
}

/**
 * Valida que el campo incluya nombre y al menos un apellido.
 */
export function validateFullname(value) {
  const trimmed = (value || "").trim();
  if (!trimmed) {
    return fail("Introduce tu nombre y apellidos.");
  }
  const parts = trimmed.split(/\s+/).filter(Boolean);
  if (parts.length < 2 || parts[0].length < 2 || parts.slice(1).join(" ").length < 2) {
    return fail("Introduce tu nombre y al menos un apellido.");
  }
  if (trimmed.length > 250) {
    return fail("El nombre completo no puede superar los 250 caracteres.");
  }
  return ok();
}

/**
 * Valida formato robusto de correo electrónico.
 */
export function validateEmail(value) {
  const trimmed = (value || "").trim();
  if (!trimmed) {
    return fail("Introduce tu correo electrónico.");
  }
  if (trimmed.length > 254 || !EMAIL_REGEX.test(trimmed)) {
    return fail("Introduce un correo electrónico válido (por ejemplo, nombre@ejemplo.es).");
  }
  return ok();
}

/**
 * Valida que la contraseña esté cumplimentada en el inicio de sesión.
 */
export function validateLoginPassword(value) {
  if (!value) {
    return fail("Introduce tu contraseña.");
  }
  return ok();
}

/**
 * Valida longitud y fortaleza mínima de la contraseña en el registro.
 */
export function validatePasswordStrength(value) {
  if (!value) {
    return fail("Introduce una contraseña.");
  }
  if (value.length < 8) {
    return fail("La contraseña debe tener al menos 8 caracteres.");
  }
  if (!/[A-Z]/.test(value) || !/[a-z]/.test(value) || !/\d/.test(value)) {
    return fail("Debe incluir al menos una letra mayúscula, una minúscula y un número.");
  }
  return ok();
}

/**
 * Verifica que la repetición de contraseña coincide exactamente con la original.
 */
export function validatePasswordConfirm(confirmValue, passwordValue) {
  if (!confirmValue) {
    return fail("Repite la contraseña para confirmarla.");
  }
  if (confirmValue !== passwordValue) {
    return fail("Las contraseñas no coinciden.");
  }
  return ok();
}

/**
 * Comprueba que la fecha de nacimiento sea válida en el calendario real,
 * no futura y coherente (entre 14 y 120 años).
 */
export function validateBirthdate(value) {
  if (!value) {
    return fail("Indica tu fecha de nacimiento.");
  }
  if (!BIRTHDATE_REGEX.test(value)) {
    return fail("La fecha de nacimiento debe tener formato válido (AAAA-MM-DD).");
  }

  const [year, month, day] = value.split("-").map(Number);
  const parsedUtc = new Date(Date.UTC(year, month - 1, day));

  if (
    Number.isNaN(parsedUtc.getTime()) ||
    parsedUtc.getUTCFullYear() !== year ||
    parsedUtc.getUTCMonth() !== month - 1 ||
    parsedUtc.getUTCDate() !== day
  ) {
    return fail("La fecha de nacimiento no es una fecha válida del calendario.");
  }

  const now = new Date();
  const todayYear = now.getFullYear();
  const todayMonth = now.getMonth() + 1;
  const todayDay = now.getDate();

  if (
    year > todayYear ||
    (year === todayYear && (month > todayMonth || (month === todayMonth && day > todayDay)))
  ) {
    return fail("La fecha de nacimiento no puede ser posterior a hoy.");
  }

  let age = todayYear - year;
  if (todayMonth < month || (todayMonth === month && todayDay < day)) {
    age -= 1;
  }

  if (age < MIN_AGE_YEARS) {
    return fail(`Debes tener al menos ${MIN_AGE_YEARS} años para registrarte.`);
  }
  if (age > MAX_AGE_YEARS) {
    return fail("Introduce una fecha de nacimiento coherente.");
  }

  return ok();
}

/**
 * Valida código postal español (5 dígitos, provincias 01 a 52).
 */
export function validatePostalCode(value) {
  const trimmed = (value || "").trim();
  if (!trimmed) {
    return fail("Introduce el código postal.");
  }
  if (!POSTAL_CODE_REGEX.test(trimmed)) {
    return fail("Introduce un código postal español válido de 5 dígitos (ej. 30001).");
  }
  return ok();
}

/**
 * Valida nombre de usuario opcional si el usuario decide rellenarlo.
 */
export function validateOptionalUsername(value) {
  const trimmed = (value || "").trim();
  if (!trimmed) {
    return ok();
  }
  if (!USERNAME_REGEX.test(trimmed)) {
    return fail("El nombre de usuario debe tener entre 3 y 24 caracteres (letras, números, ., _ o -).");
  }
  return ok();
}

/**
 * Verifica la aceptación obligatoria de la política de privacidad (RGPD/LOPDGDD).
 */
export function validatePrivacyAccepted(checked) {
  if (!checked) {
    return fail("Debes aceptar la Política de Privacidad para continuar.");
  }
  return ok();
}

/**
 * Aplica o limpia el estado visual y accesible de error en un campo.
 */
export function setFieldError(inputEl, errorEl, message) {
  if (!inputEl) return;

  if (message) {
    inputEl.classList.add("is-invalid");
    inputEl.setAttribute("aria-invalid", "true");
    if (errorEl) errorEl.textContent = message;
  } else {
    inputEl.classList.remove("is-invalid");
    inputEl.removeAttribute("aria-invalid");
    if (errorEl) errorEl.textContent = "";
  }
}

function updateAlertIcon(alertEl, variant) {
  const iconEl = alertEl.querySelector(".alert-icon");
  if (!iconEl) return;

  iconEl.replaceChildren();

  if (variant === "success") {
    const path1 = document.createElementNS(SVG_NS, "path");
    path1.setAttribute("d", "M22 11.08V12a10 10 0 1 1-5.93-9.14");
    const poly = document.createElementNS(SVG_NS, "polyline");
    poly.setAttribute("points", "22 4 12 14.01 9 11.01");
    iconEl.append(path1, poly);
    return;
  }

  const circle = document.createElementNS(SVG_NS, "circle");
  circle.setAttribute("cx", "12");
  circle.setAttribute("cy", "12");
  circle.setAttribute("r", "10");

  const line1 = document.createElementNS(SVG_NS, "line");
  line1.setAttribute("x1", "12");
  line1.setAttribute("y1", variant === "info" ? "16" : "8");
  line1.setAttribute("x2", "12");
  line1.setAttribute("y2", "12");

  const line2 = document.createElementNS(SVG_NS, "line");
  line2.setAttribute("x1", "12");
  line2.setAttribute("y1", variant === "info" ? "8" : "16");
  line2.setAttribute("x2", "12.01");
  line2.setAttribute("y2", variant === "info" ? "8" : "16");

  iconEl.append(circle, line1, line2);
}

/**
 * Muestra una alerta global en la tarjeta del formulario con icono acorde
 * y desplazamiento/foco accesible opcional.
 */
export function showFormAlert(alertEl, messageEl, variant, title, text, { focus = false } = {}) {
  if (!alertEl || !messageEl) return;

  alertEl.classList.remove("alert--error", "alert--success", "alert--warning", "alert--info");
  alertEl.classList.add(`alert--${variant}`);
  updateAlertIcon(alertEl, variant);

  messageEl.replaceChildren();
  if (title) {
    const titleEl = document.createElement("span");
    titleEl.className = "alert-title";
    titleEl.textContent = title;
    messageEl.appendChild(titleEl);
  }
  const bodyEl = document.createElement("span");
  bodyEl.textContent = text;
  messageEl.appendChild(bodyEl);

  alertEl.hidden = false;

  if (focus) {
    alertEl.tabIndex = -1;
    alertEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    alertEl.focus({ preventScroll: true });
  }
}

/**
 * Oculta la alerta global del formulario.
 */
export function clearFormAlert(alertEl) {
  if (!alertEl) return;
  alertEl.hidden = true;
}

/**
 * Gestiona el estado de carga en el botón principal del formulario.
 */
export function setSubmitLoading(buttonEl, isLoading, loadingLabel, defaultLabel) {
  if (!buttonEl) return;
  buttonEl.disabled = isLoading;
  buttonEl.textContent = isLoading ? loadingLabel : defaultLabel;
}

/**
 * Conecta validación en tiempo real (blur + input/change tras interacción o error)
 * y devuelve una función `validateAll()` que valida todos los campos configurados.
 */
export function setupFormValidation(fieldsConfig) {
  const touched = new WeakSet();

  const validateSingle = (field) => {
    const result = field.validate();
    setFieldError(field.input, field.errorEl, result.valid ? "" : result.message);
    return result.valid;
  };

  fieldsConfig.forEach((field) => {
    const { input, revalidateTargets } = field;
    if (!input) return;

    const inputEventName = input.type === "checkbox" || input.type === "date" ? "change" : "input";

    input.addEventListener("blur", () => {
      touched.add(input);
      validateSingle(field);
    });

    input.addEventListener(inputEventName, () => {
      if (touched.has(input) || input.classList.contains("is-invalid")) {
        validateSingle(field);
      }

      if (Array.isArray(revalidateTargets)) {
        revalidateTargets.forEach((targetField) => {
          if (
            targetField.input &&
            (touched.has(targetField.input) || targetField.input.classList.contains("is-invalid"))
          ) {
            validateSingle(targetField);
          }
        });
      }
    });
  });

  return function validateAll() {
    let firstInvalidInput = null;
    let allValid = true;

    fieldsConfig.forEach((field) => {
      if (!field.input) return;
      touched.add(field.input);
      const isValid = validateSingle(field);
      if (!isValid) {
        allValid = false;
        if (!firstInvalidInput) {
          firstInvalidInput = field.input;
        }
      }
    });

    return { allValid, firstInvalidInput };
  };
}
