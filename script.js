// Konfigurasi Firebase Anda (salin dari Firebase Console)
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyBVyli3fiXNkc9Bs5M7kUbmCY5pnhyBqdM",
    authDomain: "ultah1.firebaseapp.com",
    projectId: "ultah1",
    storageBucket: "ultah1.firebasestorage.app",
    messagingSenderId: "456597661967",
    appId: "1:456597661967:web:ca23daba890f63aac8367a",
    measurementId: "G-QXM9DBMSPS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Inisialisasi Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();

const loginForm = document.getElementById('login-form');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const errorMessage = document.getElementById('error-message');

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const username = usernameInput.value;
    const password = passwordInput.value;

    auth.signInWithEmailAndPassword(username, password)
        .then((userCredential) => {
            // Login berhasil
            window.location.href = 'greeting.html';
        })
        .catch((error) => {
            // Login gagal
            errorMessage.textContent = 'Username atau password salah. Silakan coba lagi.';
            console.error(error);
        });
});