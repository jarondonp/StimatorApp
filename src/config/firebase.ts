import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyDvS2hpNxxfAu3mncY26cmhvccYmzLRuyM",
    authDomain: "stimatorapp.firebaseapp.com",
    projectId: "stimatorapp",
    storageBucket: "stimatorapp.firebasestorage.app",
    messagingSenderId: "365148076393",
    appId: "1:365148076393:web:f116861a24a4094126a5f8",
    measurementId: "G-EV1M1CSMHQ"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;
export const db = getFirestore(app);
export const auth = getAuth(app);
