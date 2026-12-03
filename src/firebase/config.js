
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Firebase project configuration
const firebaseConfig = {
  apiKey: "AIzaSyAZrloox29JgTY_tFqGVwXzI9JASp7_GYY",
  authDomain: "mavunohub-d5.firebaseapp.com",
  projectId: "mavunohub-d5",
  storageBucket: "mavunohub-d5.firebasestorage.app",
  messagingSenderId: "141915537554",
  appId: "1:141915537554:web:c6f0057688644e4402664b",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication
export const auth = getAuth(app);

// Initialize Cloud Firestore
export const db = getFirestore(app);
