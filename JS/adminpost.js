// =======================
// IMPORTS
// =======================
import { db, auth } from "./firebase.js";

import {
  collection,
  addDoc,
  doc,
  getDoc,
  updateDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

import {
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

// =======================
// CLOUDINARY CONFIG
// =======================
const CLOUD_NAME = "dgqkypgil";          // 👈 replace
const UPLOAD_PRESET = "blog_upload";           // 👈 replace

// =======================
// DOM ELEMENTS
// =======================
const form = document.getElementById("postForm");
const titleInput = document.getElementById("title");
const imageInput = document.getElementById("images");
const submitBtn = document.getElementById("submitpost");

// =======================
// URL PARAMS (EDIT MODE)
// =======================
const params = new URLSearchParams(window.location.search);
const editId = params.get("edit");

let currentUserId = null;

// =======================
// AUTH CHECK
// =======================
onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = "index.html";
    return;
  }

  currentUserId = user.uid;

  // ✏️ EDIT MODE
  if (editId) {
    submitBtn.textContent = "Update Post";

    const postRef = doc(db, "posts", editId);
    const snap = await getDoc(postRef);

    if (!snap.exists()) {
      alert("Post not found");
      return;
    }

    const post = snap.data();

    if (post.authorId !== currentUserId) {
      alert("Not authorized");
      window.location.href = "index.html";
      return;
    }

    titleInput.value = post.title;
    window.quill.root.innerHTML = post.content;
  }
});
//netlify for storage, heroku, firebase for auth, africa is talking for sms.
// =======================
// IMAGE UPLOAD (MULTIPLE)
// =======================
imageInput.addEventListener("change", async () => {
  const files = imageInput.files;

  for (const file of files) {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", UPLOAD_PRESET);

    try {
      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
        {
          method: "POST",
          body: formData
        }
      );

      const data = await res.json();

      // Insert image into Quill editor
      const range = window.quill.getSelection(true);
      window.quill.insertEmbed(range.index, "image", data.secure_url);
      window.quill.insertText(range.index + 1, "\n");

    } catch (err) {
      console.error("Image upload failed", err);
      alert("Image upload failed");
    }
  }

  imageInput.value = "";
});

// =======================
// SUBMIT POST
// =======================
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const title = titleInput.value.trim();
  const content = window.quill.root.innerHTML;

  if (!title || !content) {
    alert("Title and content are required");
    return;
  }

  try {
    if (editId) {
      // 🔄 UPDATE
      await updateDoc(doc(db, "posts", editId), {
        title,
        content,
        updatedAt: serverTimestamp()
      });

      alert("Post updated");
    } else {
      // 🆕 CREATE
      await addDoc(collection(db, "posts"), {
        title,
        content,
        authorId: currentUserId,
        createdAt: serverTimestamp()
      });

      alert("Post published");
    }

    window.location.href = "index.html";

  } catch (err) {
    console.error(err);
    alert("Failed to save post");
  }
});
