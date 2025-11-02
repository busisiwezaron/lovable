import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD8hSm-EMu2UL8vFLV7TV2repdk3gdSmdU",
  authDomain: "lovable-8b5a4.firebaseapp.com",
  projectId: "lovable-8b5a4",
  storageBucket: "lovable-8b5a4.firebasestorage.app",
  messagingSenderId: "669536254256",
  appId: "1:669536254256:web:80c2fd161dee61dda670f5",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();

export const signInWithGoogle = () => signInWithPopup(auth, provider);
export const logout = () => signOut(auth);
