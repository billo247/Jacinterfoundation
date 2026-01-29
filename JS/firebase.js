import { initializeApp, getApps, getApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyBdE5kkwGs825cEKLuj_uWZMknnbY7Pe5M",
  authDomain: "jacintafoundation.firebaseapp.com",
  projectId: "jacintafoundation",

  // ✅ THIS MUST BE appspot.com
  storageBucket: "jacintafoundation.appspot.com",

  messagingSenderId: "747954031418",
  appId: "1:747954031418:web:96246527e8c9514afb9e03"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
