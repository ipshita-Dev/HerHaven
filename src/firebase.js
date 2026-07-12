import { getFirestore } from "firebase/firestore";
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyB8JsIeSu1DpFgc76L5OFXwV_HvDgLubiw",
  authDomain: "herhaven-477be.firebaseapp.com",
  projectId: "herhaven-477be",
  storageBucket: "herhaven-477be.firebasestorage.app",
  messagingSenderId: "867423627020",
  appId: "1:867423627020:web:e1e8187ecfbe7cfb4e4b29",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { app, db };