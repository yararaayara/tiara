// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD7-ZBE9kTaT_B9DeXSVlJfN3IzsZzWzTA",
  authDomain: "input-nilai-mahasiswa-e3638.firebaseapp.com",
  projectId: "input-nilai-mahasiswa-e3638",
  storageBucket: "input-nilai-mahasiswa-e3638.firebasestorage.app",
  messagingSenderId: "177111051769",
  appId: "1:177111051769:web:7232d04eedddd324eda128",
  measurementId: "G-LC3W1N02R7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

export { db, analytics, app };