// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// import { getAnalytics } from "firebase/analytics";


const firebaseConfig = {
  apiKey: "AIzaSyDml-V_jy-kZZ0q7TYX9-gAOVdRyskqJsw",
  authDomain: "reactfirstproject-840df.firebaseapp.com",
  projectId: "reactfirstproject-840df",
  storageBucket: "reactfirstproject-840df.firebasestorage.app",
  messagingSenderId: "784819450446",
  appId: "1:784819450446:web:084e9f410142538d9e491f",
  measurementId: "G-5DLCHD1HLY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
// const analytics = getAnalytics(app);

export { db, auth };