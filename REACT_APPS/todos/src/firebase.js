// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAWfU8d58WesUXvyPsNfzxdzPSuzovLmvQ",
  authDomain: "todos-c9111.firebaseapp.com",
  projectId: "todos-c9111",
  storageBucket: "todos-c9111.firebasestorage.app",
  messagingSenderId: "227407067679",
  appId: "1:227407067679:web:2a65e5fe597b726eea732a",
  databaseURL:'https://todos-c9111-default-rtdb.europe-west1.firebasedatabase.app/'
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);