// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB27aeVJP_sIdIzeBKUavv_LOm0CLWeBJ0",
  authDomain: "rrrrr-78a10.firebaseapp.com",
  projectId: "rrrrr-78a10",
  storageBucket: "rrrrr-78a10.firebasestorage.app",
  messagingSenderId: "454972229983",
  appId: "1:454972229983:web:625d54e32a15aab8030eea",
  measurementId: "G-RJNDJVR26F"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);