// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyBPd-F768asHKy_mOztYIIxSD2b6_0_G50",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "elctogram.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "elctogram",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "elctogram.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "813017487356",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:813017487356:web:3190d622b330baa2cc0479",
  measurementId: import.meta.env.VITE_GA_ID || "G-49PJMLGXMC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Analytics is only supported in browser environments
let analytics;
if (typeof window !== 'undefined') {
  analytics = getAnalytics(app);
}

// Auth setup
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { auth, googleProvider, signInWithPopup, analytics };
