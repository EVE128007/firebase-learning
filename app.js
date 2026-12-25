import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyC8vYPde0WW8o4_SfnJjYae8FCMYPBbz0c",
  authDomain: "firestore-learning-77de1.firebaseapp.com",
  projectId: "firestore-learning-77de1",
  storageBucket: "firestore-learning-77de1.firebasestorage.app",
  messagingSenderId: "733370026018",
  appId: "1:733370026018:web:62e528930f1ac044ade27b",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const saveBtn = document.getElementById("save-btn");
const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");

saveBtn.addEventListener("click", () => {
  const userData = {
    name: nameInput.value,
    age: parseInt(ageInput.value),
  };

  addDoc(collection(db, "users"), userData);
  nameInput.value = "";
  ageInput.value = "";
});
