import { initializeApp } from "firebase/app";

import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAXx0QAWcpQcxbbQSxXPbl0WyrOyGpYuh4",
  authDomain: "login-page-f9ef0.firebaseapp.com",
  projectId: "login-page-f9ef0",
  storageBucket: "login-page-f9ef0.firebasestorage.app",
  messagingSenderId: "853447223227",
  appId: "1:853447223227:web:ea58c743aca413060f869e",
  measurementId: "G-PT1SK674NH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);