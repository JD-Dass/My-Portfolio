const moreBtn = document.getElementById("moreProjectsBtn");
const modal = document.getElementById("moreProjectsModal");
const closeModal = document.getElementById("closeModal");

moreBtn.addEventListener("click", () => {
  modal.style.display = "flex";
  document.body.style.overflow = "hidden"; 
});

closeModal.addEventListener("click", () => {
  modal.style.display = "none";
  document.body.style.overflow = "auto"; // enable scroll
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
    document.body.style.overflow = "auto";
  }
});
    
const input = document.getElementById("number");
input.addEventListener("input", () => {
  if (input.value.length > 10) {
    input.value = input.value.slice(0, 10); // cut extra digits
  }
});


// firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-analytics.js";
import {
  getDatabase,
  ref,
  push,
  set,
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyCuEezv1ctjzv1Yeg-NcrzMF4tCvBGthzU",
  authDomain: "my-portfolio-abe9b.firebaseapp.com",
  projectId: "my-portfolio-abe9b",
  storageBucket: "my-portfolio-abe9b.firebasestorage.app",
  messagingSenderId: "93553137329",
  appId: "1:93553137329:web:99764a37946aefb1fdb490",
  measurementId: "G-BJRT1NPN81",
  databaseURL:
    "https://my-portfolio-abe9b-default-rtdb.asia-southeast1.firebasedatabase.app/",
};

const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
const db = getDatabase(app);

document.getElementById("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const company = document.getElementById("company").value; // ✅ fixed spelling
  const purpose = document.getElementById("purpose").value;
  const email = document.getElementById("email").value;
  const number = document.getElementById("number").value;
  const message = document.getElementById("message").value;

  const contactRef = ref(db, "contacts");
  const newContact = push(contactRef);

  set(newContact, {
    name: name,
    company: company,
    purpose: purpose,
    email: email,
    number: number,
    message: message,
    time: new Date().toLocaleString(),
  })
    .then(() => {
      alert("✅ Message sent successfully!");
      document.getElementById("contact-form").reset();
    })
    .catch((error) => {
      alert("❌ Error: " + error.message);
    });
});