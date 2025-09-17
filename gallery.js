// Konfigurasi Firebase Anda (salin dari Firebase Console)
const firebaseConfig = {
    apiKey: "AIzaSyBVyli3fiXNkc9Bs5M7kUbmCY5pnhyBqdM",
  authDomain: "ultah1.firebaseapp.com",
  projectId: "ultah1",
  storageBucket: "ultah1.firebasestorage.app",
  messagingSenderId: "456597661967",
  appId: "1:456597661967:web:ca23daba890f63aac8367a",
  measurementId: "G-QXM9DBMSPS"
};

// Inisialisasi Firebase
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}
const storage = firebase.storage();

// Efek Kursor Api 🔥
document.addEventListener('mousemove', function(e) {
    const fireParticle = document.createElement('div');
    fireParticle.className = 'fire-particle';
    document.body.appendChild(fireParticle);
    
    fireParticle.style.left = e.clientX + 'px';
    fireParticle.style.top = e.clientY + 'px';

    const size = Math.random() * 10 + 5;
    fireParticle.style.width = size + 'px';
    fireParticle.style.height = size + 'px';

    setTimeout(() => {
        fireParticle.remove();
    }, 1000); // Hapus partikel setelah 1 detik
});


// Logika Galeri
const photoBoxes = document.querySelectorAll('.photo-box');
const imageURLs = [
    // GANTI DENGAN URL PUBLIK FOTO DARI FIREBASE STORAGE ANDA
    'https://firebasestorage.googleapis.com/.../foto1.jpg', 
    'https://firebasestorage.googleapis.com/.../foto2.jpg',
    'https://firebasestorage.googleapis.com/.../foto3.jpg',
    'https://firebasestorage.googleapis.com/.../foto4.jpg',
    'https://firebasestorage.googleapis.com/.../foto5.jpg',
    'https://firebasestorage.googleapis.com/.../foto6.jpg'
];

photoBoxes.forEach((box, index) => {
    box.addEventListener('click', () => {
        if (!box.classList.contains('revealed')) {
            const imageElement = box.querySelector('.box-image');
            imageElement.src = imageURLs[index];
            box.classList.add('revealed');
        }
    });
});