import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBm8djMSeaJQrQ1uZDTTVU-8HMN5MF2CmA",
  authDomain: "learning-769c0.firebaseapp.com",
  databaseURL: "https://learning-769c0-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "learning-769c0",
  storageBucket: "learning-769c0.firebasestorage.app",
  messagingSenderId: "286257368962",
  appId: "1:286257368962:web:b1435307d1acecacfb099b",
  measurementId: "G-JGVKP3RC47",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { app, auth };
