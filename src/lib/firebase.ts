import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Replace with user's specific config
const firebaseConfig = {
  apiKey: "AIzaSyDvS2hpNxxfAu3mncY26cmhvccYmzLRuyM",
  authDomain: "stimatorapp.firebaseapp.com",
  projectId: "stimatorapp",
  storageBucket: "stimatorapp.firebasestorage.app",
  messagingSenderId: "365148076393",
  appId: "1:365148076393:web:f116861a24a4094126a5f8",
  measurementId: "G-EV1M1CSMHQ"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
