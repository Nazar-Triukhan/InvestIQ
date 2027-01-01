// Import the functions you need from the SDKs you need
import { getAuth } from "firebase/auth";
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCWju4X8XeNE9RQ8BBRIsijJUc5fuLFkEg",
  authDomain: "investiq-d68c7.firebaseapp.com",
  projectId: "investiq-d68c7",
  storageBucket: "investiq-d68c7.firebasestorage.app",
  messagingSenderId: "764606882953",
  appId: "1:764606882953:web:75407ff5f20ed582fd9258"
};



// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app)
export const auth = getAuth(app);