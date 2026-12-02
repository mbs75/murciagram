import { subscribeAuthState, logoutUser } from "./auth-service.js";

const SVG_NS = "http://www.w3.org/2000/svg";

function createSvgIcon(paths) {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", "18");
  svg.setAttribute("height", "18");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");

  paths.forEach(([tag, attrs]) => {
    const el = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value));
    svg.appendChild(el);
  });

  return svg;
}

function renderGuestMenu(userMenu, summary, labelEl, headerEl, listEl) {
  const authBase = userMenu.dataset.authBase ?? "";
  summary.classList.remove("btn-user--authenticated");
  summary.setAttribute("aria-label", "Acceso de usuarios: iniciar sesión o registrarse");
  if (labelEl) {
    labelEl.textContent = authBase ? "Acceder" : "Cuenta";
  }
  if (headerEl) {
    headerEl.textContent = "Área de usuario · MurciaGram";
  }
  if (!listEl) return;

  listEl.replaceChildren();

  const loginLi = document.createElement("li");
  const loginLink = document.createElement("a");
  loginLink.href = `${authBase}login.html`;
  loginLink.className = "user-dropdown-link user-dropdown-link--primary";
  loginLink.append(
    createSvgIcon([
      ["path", { d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" }],
      ["polyline", { points: "10 17 15 12 10 7" }],
      ["line", { x1: "15", y1: "12", x2: "3", y2: "12" }],
    ]),
    document.createTextNode(" Iniciar sesión")
  );
  loginLi.appendChild(loginLink);

  const registerLi = document.createElement("li");
  const registerLink = document.createElement("a");
  registerLink.href = `${authBase}registro.html`;
  registerLink.className = "user-dropdown-link";
  registerLink.append(
    createSvgIcon([
      ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" }],
      ["circle", { cx: "8.5", cy: "7", r: "4" }],
      ["line", { x1: "20", y1: "8", x2: "20", y2: "14" }],
      ["line", { x1: "23", y1: "11", x2: "17", y2: "11" }],
    ]),
    document.createTextNode(" Crear cuenta")
  );
  registerLi.appendChild(registerLink);

  listEl.append(loginLi, registerLi);
}

function renderAuthenticatedMenu(user, userMenu, summary, labelEl, headerEl, listEl) {
  const shortName =
    (user.displayName && user.displayName.trim().split(/\s+/)[0]) ||
    (user.email ? user.email.split("@")[0] : "Mi cuenta");

  summary.classList.add("btn-user--authenticated");
  summary.setAttribute("aria-label", `Cuenta conectada: ${shortName}. Abrir opciones`);
  if (labelEl) {
    labelEl.textContent = shortName;
  }
  if (headerEl) {
    headerEl.textContent = `Sesión activa: ${user.email || shortName}`;
  }
  if (!listEl) return;

  listEl.replaceChildren();

  const authBase = userMenu.dataset.authBase ?? "";
  if (authBase) {
    // Desde index.html permitimos volver fácilmente o ver cuenta
    const homeLi = document.createElement("li");
    const statusText = document.createElement("span");
    statusText.className = "user-dropdown-link";
    statusText.textContent = `Hola, ${user.displayName || shortName}`;
    homeLi.appendChild(statusText);
    listEl.appendChild(homeLi);
  } else {
    const galleryLi = document.createElement("li");
    const galleryLink = document.createElement("a");
    galleryLink.href = "../index.html";
    galleryLink.className = "user-dropdown-link";
    galleryLink.append(
      createSvgIcon([
        ["path", { d: "m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" }],
        ["polyline", { points: "9 22 9 12 15 12 15 22" }],
      ]),
      document.createTextNode(" Ir a la galería")
    );
    galleryLi.appendChild(galleryLink);
    listEl.appendChild(galleryLi);
  }

  const logoutLi = document.createElement("li");
  const logoutBtn = document.createElement("button");
  logoutBtn.type = "button";
  logoutBtn.className = "user-dropdown-btn user-dropdown-btn--danger";
  logoutBtn.append(
    createSvgIcon([
      ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" }],
      ["polyline", { points: "16 17 21 12 16 7" }],
      ["line", { x1: "21", y1: "12", x2: "9", y2: "12" }],
    ]),
    document.createTextNode(" Cerrar sesión")
  );
  logoutBtn.addEventListener("click", async () => {
    logoutBtn.disabled = true;
    await logoutUser().catch(() => {});
    userMenu.open = false;
  });
  logoutLi.appendChild(logoutBtn);
  listEl.appendChild(logoutLi);
}

/**
 * Inicializa los botones integrados para mostrar/ocultar contraseñas,
 * alternando type="password"/"text", icono visual y aria-label/aria-pressed.
 */
export function initPasswordToggles(root = document) {
  const toggleButtons = root.querySelectorAll(".btn-toggle-password");

  toggleButtons.forEach((button) => {
    if (button.dataset.toggleBound === "true") return;
    button.dataset.toggleBound = "true";

    const showLabel = button.getAttribute("aria-label") || "Mostrar contraseña";
    const hideLabel = showLabel.replace(/^Mostrar/i, "Ocultar");

    button.addEventListener("click", () => {
      const targetId = button.dataset.target;
      const input = targetId ? document.getElementById(targetId) : null;
      if (!input) return;

      const shouldShow = input.type === "password";
      input.type = shouldShow ? "text" : "password";
      button.setAttribute("aria-pressed", String(shouldShow));
      button.setAttribute("aria-label", shouldShow ? hideLabel : showLabel);
    });
  });
}

/**
 * Inicializa el menú de usuario en cabecera (cierre ergonómico y sincronización con Firebase Auth).
 */
export function initHeaderUserMenu(root = document) {
  const userMenu = root.getElementById("user-menu");
  if (!userMenu || userMenu.dataset.menuBound === "true") return;
  userMenu.dataset.menuBound = "true";

  const summary = userMenu.querySelector(".btn-user");
  const labelEl = userMenu.querySelector(".btn-user-label");
  const headerEl = userMenu.querySelector(".user-dropdown-header");
  const listEl = userMenu.querySelector(".user-dropdown-list");

  document.addEventListener("click", (event) => {
    if (userMenu.open && !userMenu.contains(event.target)) {
      userMenu.open = false;
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && userMenu.open) {
      userMenu.open = false;
      if (summary) summary.focus();
    }
  });

  subscribeAuthState((user) => {
    if (!summary) return;
    if (user) {
      summary.dataset.authState = "authenticated";
      renderAuthenticatedMenu(user, userMenu, summary, labelEl, headerEl, listEl);
    } else {
      if (summary.dataset.authState === "authenticated") {
        renderGuestMenu(userMenu, summary, labelEl, headerEl, listEl);
      }
      summary.dataset.authState = "guest";
    }
  });
}

// Auto-inicialización segura cuando se importa directamente (ej. en index.html)
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    initPasswordToggles();
    initHeaderUserMenu();
  });
} else {
  initPasswordToggles();
  initHeaderUserMenu();
}
