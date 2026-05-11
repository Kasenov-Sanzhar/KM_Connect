// ─── Firebase Configuration ───
// ЗАМЕНИ эти значения на реальные из Firebase Console:
// Firebase Console → Project Settings → Your apps → Firebase SDK snippet → Config

import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyALcIHF7d8UqyXGI6PqlTHHRhxj7nxYUJk",
  authDomain: "km-moters-ecosystem.firebaseapp.com",
  projectId: "km-moters-ecosystem",
  storageBucket: "km-moters-ecosystem.firebasestorage.app",
  messagingSenderId: "738801390261",
  appId: "1:738801390261:web:41ab05eb371ff372bce4fc",
  measurementId: "G-E921Y5HG3J"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();

export default app;
