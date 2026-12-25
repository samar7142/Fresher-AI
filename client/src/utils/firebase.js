import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "interviewiq-a4aa7.firebaseapp.com",
  projectId: "interviewiq-a4aa7",
  storageBucket: "interviewiq-a4aa7.firebasestorage.app",
  messagingSenderId: "670490192642",
  appId: "1:670490192642:web:a38b84f2d37322e410f01b"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app)
const provider = new GoogleAuthProvider()

export {auth , provider}