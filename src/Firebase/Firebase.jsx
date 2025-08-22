// src/firebase/Firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDNkyCdJPO1IV0_DE6AaAzW8NJzFFxfbDE",
  authDomain: "lms-firebase-aee0b.firebaseapp.com",
  projectId: "lms-firebase-aee0b",
  storageBucket: "lms-firebase-aee0b.firebasestorage.app",
  messagingSenderId: "797930688191",
  appId: "1:797930688191:web:4691db594ce1bccb07800a",
  measurementId: "G-VZ2TNBQFMG",
};

// Initialize Firebase app
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
