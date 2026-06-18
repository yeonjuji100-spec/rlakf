import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC1ReelpKjcjbMz_0wYZt1hslbmOxDEyMI",
  authDomain: "mwmw-273aa.firebaseapp.com",
  projectId: "mwmw-273aa",
  storageBucket: "mwmw-273aa.firebasestorage.app",
  messagingSenderId: "510760075011",
  appId: "1:510760075011:web:59ab9f624a96da807cf336",
  measurementId: "G-GGG8L2JBWX"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { app, db };
