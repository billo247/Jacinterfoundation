import { db } from "./firebase.js";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";

const q = query(collection(db, "posts"), orderBy("createdAt", "desc"));

onSnapshot(q, snapshot => {
  newsContainer.innerHTML = "";
  snapshot.forEach(doc => {
    const post = doc.data();
    newsContainer.innerHTML += `
      <article class="news-post">
        <h3>${post.title}</h3>
        <div class="news-content">${post.content}</div>
      </article>
    `;
  });
});
