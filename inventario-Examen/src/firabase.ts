// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDMTSAl3onKQfdqqZngn-Cu5NWwnt9azmI",
    authDomain: "examen-bdd-avanzada.firebaseapp.com",
    projectId: "examen-bdd-avanzada",
    storageBucket: "examen-bdd-avanzada.firebasestorage.app",
    messagingSenderId: "901021275932",
    appId: "1:901021275932:web:dccd115df679249eb58cd9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

//firestore
export const db = getFirestore(app);