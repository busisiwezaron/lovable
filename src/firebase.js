import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBMsW4JBTFXlENeRoCpwQd6a0s9GJtI-rI",
  authDomain: "popcornhub-7fae4.firebaseapp.com",
  projectId: "popcornhub-7fae4",
  storageBucket: "popcornhub-7fae4.firebasestorage.app",
  messagingSenderId: "1015603037009",
  appId: "1:1015603037009:web:90b53f8bfc52969caf0970",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();

export const signInWithGoogle = () => signInWithPopup(auth, provider);
export const logout = () => signOut(auth);
