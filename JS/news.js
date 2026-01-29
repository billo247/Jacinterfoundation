// JS/news.js
import { db, auth } from "./firebase.js";

import {
  collection,
  getDocs,
  query,
  orderBy,
  deleteDoc,
  doc
} from
  "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

import {
  onAuthStateChanged
} from
  "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

const postsContainer = document.getElementById("posts");
let currentUserId = null;

// AUTH
onAuthStateChanged(auth, (user) => {
  currentUserId = user ? user.uid : null;
  loadPosts();
});

// PREVIEW HELPER
function preview(html, limit = 250) {
  const el = document.createElement("div");
  el.innerHTML = html;
  const text = el.textContent || "";
  return text.length > limit ? text.slice(0, limit) + "..." : text;
}

// LOAD POSTS
async function loadPosts() {
  postsContainer.innerHTML = "";

  const q = query(
    collection(db, "posts"),
    orderBy("createdAt", "desc")
  );

  const snap = await getDocs(q);

  snap.forEach(d => renderPost(d.id, d.data()));
}

// RENDER
function renderPost(id, post) {
  const isAdmin = currentUserId === post.authorId;

  const article = document.createElement("article");
  article.className = "post";

  article.innerHTML = `
    <h2>${post.title}</h2>
    <small>${new Date(post.createdAt.seconds * 1000).toLocaleString()}</small>

    <p class="preview">${preview(post.content)}</p>
    <div class="full-content" style="display:none;">
      ${post.content}
    </div>

    <button class="toggle">Read More</button>

    ${isAdmin ? `
      <div class="admin-actions">
        <button class="edit">Edit</button>
        <button class="delete">Delete</button>
      </div>` : ""}
  `;

  postsContainer.appendChild(article);

  // TOGGLE
  article.querySelector(".toggle").onclick = () => {
    const full = article.querySelector(".full-content");
    const prev = article.querySelector(".preview");
    const open = full.style.display === "block";

    full.style.display = open ? "none" : "block";
    prev.style.display = open ? "block" : "none";
  };

  if (isAdmin) {
    article.querySelector(".edit").onclick =
      () => location.href = `admin.html?edit=${id}`;

    article.querySelector(".delete").onclick = async () => {
      if (confirm("Delete post?")) {
        await deleteDoc(doc(db, "posts", id));
        article.remove();
      }
    };
  }
}

// RESPONSIVE IMAGES
const css = document.createElement("style");
css.innerHTML = `
.full-content {
  max-width: 100%;
  overflow-x: hidden;
}

.full-content img {
  max-width: 30%;
  width: 20%;
  height: auto;
  display: block;
  margin: 1rem 0;
  box-sizing: border-box;
}
`;
/*
const css = document.createElement("style");
css.innerHTML = `
.full-content img {
  max-width: 100%;
  height: auto;
  display: block;
  margin: 1rem 0;
}
`;
*/
document.head.appendChild(css);
