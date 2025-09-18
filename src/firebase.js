// src/firebase.js
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyADgpUi06ZHEJRclHOlwr61RbUY0zfRxeo",
  authDomain: "portfolio-45469.firebaseapp.com",
  projectId: "portfolio-45469",
  storageBucket: "portfolio-45469.firebasestorage.app",
  messagingSenderId: "687552316065",
  appId: "1:687552316065:web:9fc777d85d0e41bedfe6e0",
  measurementId: "G-DT8FBBC2D3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

// Export app as default
export default app;