// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "gang-store-ccc67.firebaseapp.com",
  projectId: "gang-store-ccc67",
  storageBucket: "gang-store-ccc67.firebasestorage.app",
  messagingSenderId: "491254834032",
  appId: "1:491254834032:web:c924875d43cda8362465b5",
  measurementId: "G-K5006L050E",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
