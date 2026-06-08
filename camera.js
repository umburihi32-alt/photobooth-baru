// ==========================================================================
// INISIALISASI ELEMEN
// ==========================================================================
const video = document.getElementById('video');
const canvas = document.getElementById('canvas');
const cameraStatus = document.getElementById('cameraStatus');
const galleryGrid = document.getElementById('galleryGrid');

const uploadBtn = document.getElementById('uploadBtn');
const fileInput = document.getElementById('fileInput');
const retakeBtn = document.getElementById('retakeBtn');
const doneBtn = document.getElementById('doneBtn');

const previewModal = document.getElementById('previewModal');
const modalImage = document.getElementById('modalImage');
const modalCloseBtn = document.getElementById('modalCloseBtn');
const modalDownloadBtn = document.getElementById('modalDownloadBtn');

let capturedPhotos = [];

// ==========================================================================
// AKSES KAMERA LAPTOP
// ==========================================================================
async function startCamera() {
    // Memasang indikator kuning saat memuat
    cameraStatus.innerHTML = '<span class="status-indicator" style="background-color: #FFC107;"></span> <span>Requesting camera access...</span>';

    try {
        const stream = await navigator.mediaDevices.getUserMedia({
            video: {
                width: { ideal: 1280 },
                height: { ideal: 720 },
                facingMode: "user"
            },
            audio: false
        });

        video.srcObject = stream;
        // Memasang indikator hijau saat aktif berkat kelas .status-indicator dari CSS-mu
        cameraStatus.innerHTML = '<span class="status-indicator" style="background-color: #4CAF50;"></span> <span>🟢 Camera active</span>';
    } catch (error) {
        console.error("Gagal mengakses kamera:", error);
        cameraStatus.innerHTML = '<span class="status-indicator" style="background-color: #F44336; animation: none;"></span> <span>❌ Camera error</span>';
        alert("Tidak dapat mengakses kamera. Pastikan izin kamera sudah diberikan di browser.");
    }
}

window.addEventListener('DOMContentLoaded', startCamera);

// ==========================================================================
// AMBIL FOTO & UPDATE GALERI (MENYESUAIKAN CLASS DI CSS KAMU)
// ==========================================================================
function takePhoto() {
    if (capturedPhotos.length >= 3) {
        alert("Galeri sudah penuh! Anda hanya dapat mengambil maksimal 3 foto.");
        return;
    }

    const ctx = canvas.getContext('2d');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    // Balik canvas secara horizontal sebelum menggambar agar hasil foto searah dengan efek cermin video
    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const imageDataUrl = canvas.toDataURL('image/jpeg');
    capturedPhotos.push(imageDataUrl);
    renderGallery();
}

function renderGallery() {
    // Perbarui counter dinamis
    const pageCounter = document.querySelector('.page-counter');
    if (pageCounter) {
        pageCounter.innerText = `${capturedPhotos.length}/3`;
    }

    if (capturedPhotos.length === 0) {
        galleryGrid.innerHTML = `
            <div class="empty-gallery">
                <span>📸</span>
                <p>Your photos will appear here</p>
            </div>
        `;
        return;
    }

    galleryGrid.innerHTML = '';

    capturedPhotos.forEach((photoUrl, index) => {
        // Menggunakan struktur .gallery-item dengan 2 shape (photo-shape & frame-shape) sesuai permintaan
        const item = document.createElement('div');
        item.className = 'gallery-item';

        item.innerHTML = `
            <div class="photo-shape">
                <img src="${photoUrl}" alt="Captured ${index + 1}">
            </div>
            <div class="frame-shape"></div>
            <div class="delete-badge" data-index="${index}">×</div>
        `;

        // Klik gambar untuk memicu Modal Preview bawaan CSS-mu (.modal-overlay.active)
        item.querySelector('img').addEventListener('click', () => {
            modalImage.src = photoUrl;
            previewModal.classList.add('active');
        });

        // Fungsi hapus memanfaatkan kelas .delete-badge milikmu
        item.querySelector('.delete-badge').addEventListener('click', (e) => {
            e.stopPropagation();
            capturedPhotos.splice(index, 1);
            renderGallery();
        });

        galleryGrid.appendChild(item);
    });
}

// ==========================================================================
// KONTROL MODAL & TOMBOL AKSI
// ==========================================================================
modalCloseBtn.addEventListener('click', () => previewModal.classList.remove('active'));

modalDownloadBtn.addEventListener('click', () => {
    if (!modalImage.src) return;
    const link = document.createElement('a');
    link.href = modalImage.src;
    link.download = `photobooth-${Date.now()}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
});

// Tombol DONE untuk memicu jepret kamera
doneBtn.addEventListener('click', () => {
    if (video.videoWidth > 0) {
        takePhoto();
    } else {
        alert("Kamera belum siap.");
    }
});

// Tombol Retake untuk membersihkan galeri
retakeBtn.addEventListener('click', () => {
    if (capturedPhotos.length > 0 && confirm("Hapus semua foto di galeri?")) {
        capturedPhotos = [];
        renderGallery();
    }
});

// Integrasi tombol upload gambar mandiri
uploadBtn.addEventListener('click', () => fileInput.click());
fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        if (capturedPhotos.length >= 3) {
            alert("Galeri sudah penuh! Anda hanya dapat mengunggah maksimal 3 foto.");
            e.target.value = '';
            return;
        }
        const reader = new FileReader();
        reader.onload = function (event) {
            capturedPhotos.push(event.target.result);
            renderGallery();
        };
        reader.readAsDataURL(file);
    }
    e.target.value = '';
});

// Jalankan inisialisasi awal galeri dan counter
renderGallery();