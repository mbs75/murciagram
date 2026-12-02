/**
 * Servicios de autenticación y persistencia en Firebase para MurciaGram.
 * Utiliza Firebase Authentication y Cloud Firestore (SDK modular v10+ vía CDN).
 */

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  deleteUser,
  onAuthStateChanged,
  updateProfile,
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import {
  doc,
  setDoc,
  addDoc,
  updateDoc,
  collection,
  serverTimestamp,
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
import { auth, db, isFirebaseConfigured } from "./firebase-config.js";

const FIREBASE_ERROR_MESSAGES = {
  "auth/invalid-credential": "El correo electrónico o la contraseña no son correctos.",
  "auth/wrong-password": "El correo electrónico o la contraseña no son correctos.",
  "auth/user-not-found": "El correo electrónico o la contraseña no son correctos.",
  "auth/invalid-email": "El formato del correo electrónico no es válido.",
  "auth/email-already-in-use": "Ya existe una cuenta registrada con ese correo electrónico.",
  "auth/weak-password": "La contraseña es demasiado débil. Usa al menos 8 caracteres con mayúsculas, minúsculas y números.",
  "auth/too-many-requests": "Demasiados intentos fallidos. Espera unos minutos antes de volver a intentarlo.",
  "auth/user-disabled": "Esta cuenta de usuario ha sido deshabilitada.",
  "auth/operation-not-allowed": "El inicio de sesión con correo y contraseña no está habilitado en el proyecto.",
  "auth/network-request-failed": "Error de conexión. Comprueba tu acceso a internet e inténtalo de nuevo.",
  "auth/api-key-not-valid": "La configuración de Firebase no es válida. Revisa js/firebase-config.js.",
  "auth/invalid-api-key": "La configuración de Firebase no es válida. Revisa js/firebase-config.js.",
  "permission-denied": "No tienes permisos para realizar esta operación en la base de datos.",
  unavailable: "El servicio no está disponible temporalmente. Inténtalo de nuevo en unos instantes.",
  "config/not-configured": "Falta configurar las credenciales de tu proyecto Firebase en js/firebase-config.js.",
  "auth/audit-log-failed": "No se pudo registrar el acceso de forma segura. Se ha cerrado la sesión; inténtalo de nuevo.",
};

/**
 * Traduce códigos de error de Firebase a mensajes comprensibles en español
 * sin exponer detalles técnicos internos ni filtrar si una cuenta existe en login.
 */
export function mapFirebaseError(error) {
  const code = error?.code || "";
  if (code && FIREBASE_ERROR_MESSAGES[code]) {
    return FIREBASE_ERROR_MESSAGES[code];
  }
  return "No se pudo completar la operación en este momento. Inténtalo de nuevo más tarde.";
}

function assertFirebaseConfigured() {
  if (!isFirebaseConfigured()) {
    const configError = new Error("Firebase no configurado.");
    configError.code = "config/not-configured";
    throw configError;
  }
}

function splitFullname(fullname) {
  const parts = (fullname || "").trim().split(/\s+/).filter(Boolean);
  const nombre = parts[0] || "";
  const apellidos = parts.slice(1).join(" ");
  return {
    nombre,
    apellidos,
    nombreCompleto: parts.join(" "),
  };
}

/**
 * Registra un nuevo usuario en Firebase Authentication y guarda su perfil
 * extendido en Cloud Firestore (`usuarios/{uid}`), sin almacenar nunca la contraseña.
 * Si falla el guardado en Firestore, revierte la cuenta recién creada en Auth.
 *
 * @param {object} registrationData
 */
export async function registerUser(registrationData) {
  assertFirebaseConfigured();

  const { email, password, fullname, birthdate, username, address, privacyAccepted } =
    registrationData;

  if (!privacyAccepted) {
    throw new Error("Es obligatorio aceptar la Política de Privacidad.");
  }

  let createdUser = null;

  try {
    const normalizedEmail = (email || "").trim().toLowerCase();
    const credential = await createUserWithEmailAndPassword(auth, normalizedEmail, password);
    createdUser = credential.user;
    const { nombre, apellidos, nombreCompleto } = splitFullname(fullname);

    // Actualiza displayName en Firebase Auth (no bloqueante si falla)
    await updateProfile(createdUser, { displayName: nombreCompleto }).catch(() => {});

    // Documento de perfil en `usuarios/{uid}`: NUNCA incluye contraseña
    const userProfileDoc = {
      uid: createdUser.uid,
      nombre,
      apellidos,
      nombreCompleto,
      email: createdUser.email || normalizedEmail,
      fechaNacimiento: birthdate,
      direccionPostal: {
        calle: address.street,
        ciudad: address.city,
        codigoPostal: address.postalCode,
      },
      nombreUsuario: username ? username : null,
      fechaRegistro: serverTimestamp(),
      ultimoAcceso: serverTimestamp(),
      rgpd: {
        aceptado: true,
        fechaAceptacion: serverTimestamp(),
      },
    };

    await setDoc(doc(db, "usuarios", createdUser.uid), userProfileDoc);

    return {
      ok: true,
      user: {
        uid: createdUser.uid,
        email: createdUser.email || normalizedEmail,
        displayName: nombreCompleto,
      },
    };
  } catch (error) {
    // Rollback atómico: evita cuentas huérfanas en Auth si falló la escritura en Firestore
    if (createdUser) {
      await deleteUser(createdUser).catch(() => {});
    }
    const friendlyError = new Error(mapFirebaseError(error));
    friendlyError.code = error?.code || "unknown";
    throw friendlyError;
  }
}

/**
 * Autentica al usuario con Firebase Auth y registra la fecha/hora de acceso
 * en la subcolección `usuarios/{uid}/accesos` mediante `serverTimestamp()`.
 * Si falla el registro obligatorio de auditoría, cierra la sesión abierta.
 *
 * @param {{ email: string, password: string }} credentials
 */
export async function loginUser({ email, password }) {
  assertFirebaseConfigured();

  let authenticatedUser = null;

  try {
    const normalizedEmail = (email || "").trim().toLowerCase();
    const credential = await signInWithEmailAndPassword(auth, normalizedEmail, password);
    authenticatedUser = credential.user;

    const accessRecord = {
      uid: authenticatedUser.uid,
      email: authenticatedUser.email || normalizedEmail,
      fechaAcceso: serverTimestamp(),
      tipo: "login",
      userAgent: (navigator.userAgent || "").slice(0, 200),
    };

    try {
      await addDoc(collection(db, "usuarios", authenticatedUser.uid, "accesos"), accessRecord);
    } catch {
      await signOut(auth).catch(() => {});
      const auditError = new Error("Error al registrar acceso.");
      auditError.code = "auth/audit-log-failed";
      throw auditError;
    }

    // Actualización auxiliar de último acceso en el perfil si ya existe el documento
    await updateDoc(doc(db, "usuarios", authenticatedUser.uid), {
      ultimoAcceso: serverTimestamp(),
    }).catch(() => {});

    return {
      ok: true,
      user: {
        uid: authenticatedUser.uid,
        email: authenticatedUser.email || normalizedEmail,
        displayName: authenticatedUser.displayName || "",
      },
    };
  } catch (error) {
    const friendlyError = new Error(mapFirebaseError(error));
    friendlyError.code = error?.code || "unknown";
    throw friendlyError;
  }
}

/**
 * Cierra la sesión activa en Firebase Authentication.
 */
export async function logoutUser() {
  if (!isFirebaseConfigured()) return;
  await signOut(auth);
}

/**
 * Suscribe un callback al estado de sesión de Firebase Auth cuando el proyecto
 * ya tiene credenciales configuradas.
 */
export function subscribeAuthState(callback) {
  if (!isFirebaseConfigured()) {
    callback(null);
    return () => {};
  }
  return onAuthStateChanged(auth, callback);
}
