import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth"
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyDwqHJrxtl1GlBc2lJ4voN0exY9nNMfvFM",
    authDomain: "blog-a32c2.firebaseapp.com",
    projectId: "blog-a32c2",
    storageBucket: "blog-a32c2.firebasestorage.app",
    messagingSenderId: "89015790173",
    appId: "1:89015790173:web:a111e59ae758ecec917bb4"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const db = getFirestore();

export { auth, provider, db }