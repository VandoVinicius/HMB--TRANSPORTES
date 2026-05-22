import { firebaseConfig } from "./firebase-config.js";
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.13.0/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  sendPasswordResetEmail,
  verifyPasswordResetCode,
  confirmPasswordReset
} from "https://www.gstatic.com/firebasejs/12.13.0/firebase-auth.js";
import {
  initializeFirestore,
  persistentLocalCache,
  doc,
  setDoc,
  getDoc,
  getDocFromCache,
  getDocFromServer,
  collection,
  addDoc,
  onSnapshot,
  updateDoc,
  serverTimestamp,
  query,
  where,
  orderBy,
  limit,
  getDocs
} from "https://www.gstatic.com/firebasejs/12.13.0/firebase-firestore.js";

try {
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = initializeFirestore(app, {
    localCache: persistentLocalCache()
  });

  window.$auth = auth;
  window.$db = db;
  window.$firebase = {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    updateProfile,
    sendPasswordResetEmail,
    verifyPasswordResetCode,
    confirmPasswordReset,
    doc,
    setDoc,
    getDoc,
    getDocFromCache,
    getDocFromServer,
    collection,
    addDoc,
    onSnapshot,
    updateDoc,
    serverTimestamp,
    query,
    where,
    orderBy,
    limit,
    getDocs
  };
  window.$firebaseReady = true;
  document.dispatchEvent(new Event("firebase-ready"));
} catch (err) {
  console.error("Firebase init:", err);
  const lo = document.getElementById("loading-overlay");
  if (lo) {
    lo.querySelector("p").textContent =
      "Erro ao conectar Firebase: " + (err.message || err);
    lo.classList.remove("hide");
    lo.style.display = "flex";
  }
}
