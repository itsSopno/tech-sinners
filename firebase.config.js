
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyAPjChzc53cjGydHpzycAn3TX0Ero87ZvM",
  authDomain: "project-lern-abb0e.firebaseapp.com",
  projectId: "project-lern-abb0e",
  storageBucket: "project-lern-abb0e.firebasestorage.app",
  messagingSenderId: "1004593082740",
  appId: "1:1004593082740:web:55255485152bdee8027c21",
  measurementId: "G-SFLH8NGL6Q"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);