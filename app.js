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

const studentForm = document.getElementById("student-form");
const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const saveBtn = document.getElementById("save-btn");

studentForm.addEventListener("submit", async (e) => {
  e.preventDefault(); // Page reload မဖြစ်အောင် တားမယ်

  const userData = {
    name: nameInput.value.trim(),
    age: Number(ageInput.value),
  };

  try {
    saveBtn.disabled = true;
    const usersCollection = collection(db, "users");
    const docRef = await addDoc(usersCollection, userData);

    console.log("Saved with ID:", docRef.id);
    alert("Student added successfully!");
    studentForm.reset();
  } catch (error) {
    console.error("Error adding document:", error);
    alert("Failed to save: " + error.message);
  } finally {
    saveBtn.disabled = false;
  }
});
