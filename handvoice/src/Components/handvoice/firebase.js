// firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDoPEa36prrgv83W-qMnkre-47sooTIC5Q",
  authDomain: "gant-29cb9.firebaseapp.com",
  projectId: "gant-29cb9",
  storageBucket: "gant-29cb9.appspot.com",
  messagingSenderId: "60813298026",
  appId: "1:60813298026:web:5776efc1072acc62823d13"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Initialize Firebase Authentication
export const auth = getAuth(app);

// (optional but good practice)
export default app;
