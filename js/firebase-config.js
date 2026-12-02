/**
 * Configuración e inicialización de Firebase (SDK modular v10+ vía CDN oficial).
 *
 * INSTRUCCIONES:
 * 1. Crea una aplicación web en Firebase Console (Configuración del proyecto -> Tus apps).
 * 2. Sustituye cada valor "TU_*" del objeto `firebaseConfig` por los datos de tu proyecto.
 * 3. Activa en Firebase Console:
 *    - Authentication -> Sign-in method -> Correo electrónico/contraseña.
 *    - Cloud Firestore -> Crear base de datos y pegar las reglas de `firestore.rules`.
 *
 * SEGURIDAD EN GIT:
 * - Si el repositorio es privado o quieres evitar subir tus valores reales, añade
 *   `js/firebase-config.js` a `.gitignore` y mantén una plantilla `firebase-config.example.js`.
 * - En aplicaciones web estáticas (como GitHub Pages), la `apiKey` de Firebase es pública
 *   por diseño; protege el proyecto restringiendo la clave por HTTP referrers en Google Cloud
 *   Console, añadiendo tus dominios autorizados en Firebase Auth y aplicando `firestore.rules`.
 */

import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

export const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "TU_PROYECTO.firebaseapp.com",
  projectId: "TU_PROJECT_ID",
  storageBucket: "TU_PROYECTO.firebasestorage.app",
  messagingSenderId: "TU_MESSAGING_SENDER_ID",
  appId: "TU_APP_ID",
};

/**
 * Comprueba si `firebaseConfig` ya contiene credenciales reales en lugar de placeholders.
 */
export function isFirebaseConfigured() {
  return Object.values(firebaseConfig).every(
    (value) => typeof value === "string" && value.trim() !== "" && !value.startsWith("TU_")
  );
}

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
