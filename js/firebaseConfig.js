// Konfigurasi Firebase (ganti sesuai proyekmu)
const firebaseConfig = {
  apiKey: "AIzaSyByMaR6Mgl4GwyUInyeQrKHaU1oHGsaY5M",
  authDomain: "input-nilai-mhs-180c8.firebaseapp.com",
  projectId: "input-nilai-mhs-180c8",
  storageBucket: "input-nilai-mhs-180c8.firebasestorage.app",
  messagingSenderId: "962219194845",
  appId: "1:962219194845:web:e7dda14099b9d55c9b1e34",
  measurementId: "G-7W1TYT0XKR"
};



// Inisialisasi Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
