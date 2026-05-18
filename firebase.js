import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
   apiKey: "AIzaSyAXpzgWcWoV9dbjX1LGEBvfKcSD3UKNuAM",
  authDomain: "portfighter.firebaseapp.com",
  projectId: "portfighter",
  storageBucket: "portfighter.firebasestorage.app",
  messagingSenderId: "441364746912",
  appId: "1:441364746912:web:b6b557b6fdfd312f4a2fc5",
  measurementId: "G-867SK4VXY2"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);