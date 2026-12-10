import React from 'react'
import ReactDOM from 'react-dom/client'
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import App from "./app/App"
import './styles/index.css'

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC99Bmv2IuohzAISCGCnWp4cPLqnQ5Yqbk",
  authDomain: "kiazimalongawebsite.firebaseapp.com",
  projectId: "kiazimalongawebsite",
  storageBucket: "kiazimalongawebsite.firebasestorage.app",
  messagingSenderId: "626968223959",
  appId: "1:626968223959:web:bc7a62bd0f1c1a90785092",
  measurementId: "G-YMQR0BWYTG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
getAnalytics(app);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
