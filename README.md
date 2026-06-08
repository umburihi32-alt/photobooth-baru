# 📸 Photobooth Studio · Capture Moment

Aplikasi photobooth interaktif berbasis web untuk mengambil foto menggunakan berbagai template bingkai premium (seperti tema sepak bola Chelsea, Barcelona, Man City, Real Madrid, dan Cat Wizard) serta dilengkapi dengan **AI Voice Assistant** berbahasa Indonesia.

Aplikasi ini menggunakan HTML5, CSS3 murni (Vanilla), Javascript ES6, HTML Canvas API, dan Web Speech API.

---

## 🚀 Fitur Utama

1. **Modern Retro Landing Page (`all/home.html`)**
   - Halaman utama bertema studio foto polaroid klasik.
   - Dilengkapi tombol *Start* dengan efek kilatan kamera (*camera flash effect*).
2. **Interactive Layout Selector Slider (`layout.html`)**
   - Slider 3D horizontal untuk memilih bingkai foto secara intuitif.
   - Pilihan bingkai beragam: Chelsea, Barcelona, Manchester City, Real Madrid, Cat Wizard, serta template klasik strip.
3. **AI Voice Assistant Widget (`layout.js`)**
   - Asisten virtual pintar yang mendengarkan perintah suara pengguna (Speech-to-Text).
   - Mendukung bahasa Indonesia (contoh: *"Tolong pilihkan bingkai Chelsea"* atau *"Pilih Barcelona"*).
   - Otomatis mengarahkan ke kamera dengan layout yang dipilih.
4. **Responsive Camera Panel & Canvas Merger (`camera.html`)**
   - Feed kamera real-time dengan efek mirror cermin.
   - Pengambilan gambar sesuai slot kapasitas bingkai (3, 4, atau 6 foto).
   - Penggabungan foto otomatis menggunakan koordinat canvas presisi ke dalam bingkai pilihan.
   - Fitur unggah file foto lokal, retake, dan unduh hasil akhir berformat `.png` transparan berkualitas tinggi.

---

## 🛠️ Persyaratan Sistem (Pre-requirements)

Untuk menjalankan kamera laptop (`navigator.mediaDevices.getUserMedia`) dan Canvas Merger dengan lancar tanpa kendala keamanan browser (CORS), **aplikasi ini harus dijalankan melalui server lokal (localhost)**.

Skrip otomasi telah disediakan untuk mempermudah pemasangan:
- **Node.js** (Direkomendasikan, untuk menjalankan local server `http-server`).
- **Python 3** (Sudah terpasang di sistem Anda sebagai alternatif server instan).

---

## 📦 Panduan Instalasi (Setup)

Gunakan file setup otomatis sesuai dengan terminal atau shell yang Anda gunakan:

### Opsi A: Menggunakan Bash (Git Bash / WSL / Linux)
1. Buka Git Bash di direktori proyek ini.
2. Jalankan skrip setup:
   ```bash
   chmod +x setup.sh
   ./setup.sh
   ```
3. Skrip akan mendeteksi Python, memeriksa Node.js, menginstal Node.js secara otomatis menggunakan `winget` jika belum terpasang, serta mengunduh paket server `http-server` secara global.

### Opsi B: Menggunakan Windows CMD (Double Click)
1. Cukup klik ganda (double-click) file `setup.bat` di File Explorer Anda.
2. Skrip Command Prompt akan berjalan dan memasang semua kebutuhan instalasi secara otomatis menggunakan Windows Package Manager (`winget`).

---

## ⚡ Cara Menjalankan Server Lokal (Start)

Setelah instalasi setup selesai, Anda bisa langsung meluncurkan aplikasi ke server lokal:

### Opsi A: Menggunakan Bash (Git Bash / WSL / Linux)
Jalankan perintah berikut:
```bash
chmod +x start.sh
./start.sh
```

### Opsi B: Menggunakan Windows Explorer (Cara Termudah)
1. Klik ganda (double-click) file `start.bat`.
2. Browser default Anda akan otomatis terbuka menuju alamat server lokal:
   👉 **`http://localhost:8000`** (otomatis dialihkan ke halaman utama).

---

## 📂 Struktur Folder Proyek

```plaintext
├── all/
│   ├── gambar/            # Aset bingkai (.png) & gambar latar belakang
│   ├── home.css           # Styling halaman utama (retro theme)
│   ├── home.html          # Landing page utama
│   └── home.js            # Efek transisi & modal landing page
├── camera.css             # Desain antarmuka kamera & galeri jepretan
├── camera.html            # Logika kamera, upload, canvas, & download
├── camera.js              # (Opsional/Script log tambahan)
├── layout.css             # Desain slider bingkai & AI Chatbox
├── layout.html            # Halaman pemilihan bingkai
├── layout.js              # Logika slider 3D & AI Voice Assistant (Speech Recognition)
├── index.html             # Pengalihan otomatis (Redirector) ke all/home.html
├── setup.sh / setup.bat   # Skrip instalasi otomatis pre-requirements
└── start.sh / start.bat   # Skrip menjalankan server lokal & buka browser
```

---

> [!IMPORTANT]
> **Pemberitahuan Keamanan Kamera (Webcam Access):**
> Protokol keamanan browser modern membatasi akses webcam (`getUserMedia`) hanya pada koneksi yang aman seperti `https://` atau alamat server lokal `http://localhost:` / `http://127.0.0.1:`. Membuka file `camera.html` secara langsung menggunakan klik kanan -> *Open in Browser* (`file://...`) akan mengakibatkan kamera **tidak dapat diakses**. Gunakan selalu skrip `start.bat` atau `start.sh` di atas.

> [!TIP]
> **Tips AI Voice Assistant:**
> Aktifkan mikrofon saat diminta oleh browser pada halaman pemilihan layout. Anda dapat mengeklik ikon robot 🤖 di sudut kanan bawah, ketuk ikon mikrofon 🎤, lalu katakan secara jelas: *"Tolong pilihkan bingkai Barcelona"* atau *"Kucing"* untuk memicu pendeteksian otomatis.
