import { auth } from "./firebase.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

/* 🔒 PROTECT PAGE */
onAuthStateChanged(auth, (user) => {
  if (!user) {
    // Not logged in → redirect
    window.location.href = "index.html";
  }
});

/* 🚪 LOGOUT */
const logoutBtn = document.getElementById("logout");

if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    try {
      await signOut(auth);
      window.location.href = "index.html";
    } catch (error) {
      console.error("Logout error:", error);
    }
  });
}

