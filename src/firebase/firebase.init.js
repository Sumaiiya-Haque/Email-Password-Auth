// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC__nGdo86xC8NJO2CT4KxRwGt6U-_dqfw",
  authDomain: "email-password-auth-9b357.firebaseapp.com",
  projectId: "email-password-auth-9b357",
  storageBucket: "email-password-auth-9b357.firebasestorage.app",
  messagingSenderId: "126198402911",
  appId: "1:126198402911:web:17427432e204172b5a30ea"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export  const auth = getAuth(app);