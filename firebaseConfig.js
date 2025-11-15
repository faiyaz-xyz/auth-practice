import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAIW4uLunuacfZM0OfTin-YX3Dy3P7OPWA",
  authDomain: "auth-with-firebase-xd.firebaseapp.com",
  projectId: "auth-with-firebase-xd",
  storageBucket: "auth-with-firebase-xd.firebasestorage.app",
  messagingSenderId: "772246336389",
  appId: "1:772246336389:web:6813cb8b3128a832f1caec",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
