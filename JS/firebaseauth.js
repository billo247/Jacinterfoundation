import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, signOut } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBdE5kkwGs825cEKLuj_uWZMknnbY7Pe5M",
  authDomain: "jacintafoundation.firebaseapp.com",
  projectId: "jacintafoundation",
  storageBucket: "jacintafoundation.firebasestorage.app",
  messagingSenderId: "747954031418",
  appId: "1:747954031418:web:96246527e8c9514afb9e03"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

// LOGIN
const signIn = document.getElementById("submitSignIn");

if (signIn) {
  signIn.addEventListener("click", (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    signInWithEmailAndPassword(auth, email, password)
      .then(() => {
        window.location.href = "admin.html";
      })
      .catch(err => {
        console.error(err);
        alert(err.message);
      });
  });
}
