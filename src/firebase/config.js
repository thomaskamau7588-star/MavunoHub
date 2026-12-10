
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAZrloox29JgTY_tFqGVwXzI9JASp7_GYY",
  authDomain: "mavunohub-d5.firebaseapp.com",
  projectId: "mavunohub-d5",
  storageBucket: "mavunohub-d5.firebasestorage.app",
  messagingSenderId: "141915537554",
  appId: "1:141915537554:web:c6f0057688644e4402664b",
  measurementId: "G-60L2EZ56YF",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
