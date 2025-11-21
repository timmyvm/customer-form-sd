// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAAa_kmQrTOih4WnR7I5Yh6BnTk9iET2po",
  authDomain: "customer-form-sd.firebaseapp.com",
  projectId: "customer-form-sd",
  storageBucket: "customer-form-sd.appspot.com",
  messagingSenderId: "299513130640",
  appId: "1:299513130640:web:7fd79603d7cab3b45ab215"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
