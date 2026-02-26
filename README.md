# React Notes - Aplikasi Catatan Sederhana

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?logo=vite)

Aplikasi web **React Notes** adalah sebuah proyek untuk membuat, mengelola, mengarsipkan, dan mencari catatan. Proyek ini dibangun sebagai bagian dari tugas akhir (*capstone project*) dengan fokus pada penerapan konsep **React Fundamental**, **State Management**, **Controlled Components**, serta memenuhi kriteria penilaian **Skilled** dan **Advanced** seperti pencarian, pengelompokan catatan, dan validasi form.

Aplikasi ini dibuat dengan **Vite** untuk pengembangan yang cepat dan efisien.

---

## ✨ Fitur Utama

*   **Manajemen Catatan Dasar**: Menambahkan catatan baru, melihat daftar catatan, dan menghapus catatan.
*   **Pencarian Catatan (Skilled)**: Memfilter catatan berdasarkan judul atau isi secara *case-insensitive* menggunakan komponen pencarian (`NoteSearch`).
*   **Fitur Arsip (Advanced)**: Memindahkan catatan antara daftar **Aktif** dan **Arsip**. Setiap bagian menampilkan jumlah catatannya masing-masing.
*   **Form Terkontrol (Controlled Form)**:
    *   **Skilled**: Input judul dibatasi **maksimal 50 karakter** dengan penampil sisa karakter (`note-input__title__char-limit`).
    *   **Advanced**: Validasi isi catatan minimal **10 karakter** dan menampilkan pesan error (`note-input__feedback--error`).
*   **Pengelompokan Lanjutan (Advanced)**: Catatan dikelompokkan secara otomatis berdasarkan **bulan dan tahun** pembuatannya.
*   **Penyorotan Kata Kunci (Advanced)**: Hasil pencarian akan disorot dengan elemen `<mark>` pada judul dan isi catatan.
*   **Komponen Reusable**: Tombol aksi (hapus/arsip) dibuat sebagai komponen terpisah (`NoteActionButton`) yang dapat digunakan ulang.
*   **Tampilan Responsif**: Desain yang menyesuaikan dengan berbagai ukuran layar.

---

## 🛠️ Teknologi yang Digunakan

*   **Frontend**: [React](https://reactjs.org/) (v18.3)
*   **Build Tool**: [Vite](https://vitejs.dev/) (v6.0)
*   **Bahasa**: JavaScript (ES6+)
*   **Styling**: CSS Murni (file `index.css`)
*   **Package Manager**: npm
*   **Linting**: ESLint

---

## 🚀 Cara Menjalankan Proyek

Ikuti langkah-langkah berikut untuk menjalankan aplikasi ini di lingkungan lokal Anda.

### Prasyarat
Pastikan Anda telah menginstal [Node.js](https://nodejs.org/) (disarankan versi LTS) dan npm di komputer Anda.

### Langkah-langkah Instalasi

1.  **Clone repositori ini**
    Buka terminal Anda dan jalankan perintah berikut:
    ```bash
    git clone https://github.com/MuhammadNafeezKh/React-Notes.git
    ```

2.  **Masuk ke direktori proyek**
    ```bash
    cd React-Notes
    ```

3.  **Instal dependensi**
    Instal semua package yang diperlukan dengan npm:
    ```bash
    npm install
    ```

4.  **Jalankan aplikasi dalam mode pengembangan**
    ```bash
    npm run dev
    ```

5.  **Buka aplikasi di browser**
    Setelah perintah di atas dijalankan, Vite akan memberikan URL lokal (biasanya `http://localhost:5173`). Buka URL tersebut di browser web Anda.

    Aplikasi akan otomatis melakukan *hot-reload* jika Anda mengedit file sumber.

---

## 📁 Struktur Folder

Berikut adalah struktur folder utama dari proyek ini:
React-Notes/
├── public/ # File statis (seperti favicon)
├── src/ # Kode sumber utama aplikasi
│ ├── components/ # Semua komponen React
│ │ ├── App.jsx
│ │ ├── NoteInput.jsx
│ │ ├── NotesList.jsx
│ │ ├── NoteItem.jsx
│ │ ├── NoteActionButton.jsx
│ │ └── NoteSearch.jsx
│ ├── utils/ # Fungsi utilitas (data awal, format tanggal)
│ │ └── index.js
│ ├── index.css # Styling global aplikasi
│ └── main.jsx # Entry point aplikasi
├── .gitignore # File yang diabaikan Git
├── eslint.config.js # Konfigurasi ESLint
├── index.html # Template HTML utama
├── package.json # Manajemen dependensi dan script
└── vite.config.js # Konfigurasi Vite

text

---

## 🧪 Kriteria Penilaian yang Dipenuhi

Aplikasi ini dirancang untuk memenuhi berbagai tingkat kriteria:

*   **Basic**:
    *   Struktur komponen terpisah (`App`, `NoteInput`, `NotesList`, `NoteItem`).
    *   Operasi CRUD dasar (Tambah, Tampil, Hapus) dengan state.
    *   Form input yang terkontrol (*controlled components*).
    *   Pesan *empty state* jika tidak ada catatan.

*   **Skilled**:
    *   Fitur pencarian yang memfilter catatan.
    *   Batas maksimal 50 karakter pada judul dengan *character counter*.
    *   Penggunaan komponen `NoteActionButton` yang *reusable*.

*   **Advanced**:
    *   Fitur arsip yang memisahkan catatan aktif dan arsip.
    *   Pengelompokan catatan per bulan-tahun.
    *   Validasi panjang minimum isi catatan (10 karakter) dengan pesan error.
    *   Penyorotan teks (`<mark>`) pada hasil pencarian.

---

## 🎨 Tampilan Aplikasi

*(Anda dapat menambahkan tangkapan layar atau GIF aplikasi di sini untuk mempercantik README)*

---

## 📄 Lisensi

Proyek ini dilisensikan di bawah Lisensi MIT. Lihat file [LICENSE](LICENSE) (jika ada) untuk informasi lebih lanjut.

---

## 🙋‍♂️ Kontributor

*   **Muhammad Nafeez Kh** - Pengembang Utama
    *   GitHub: [@MuhammadNafeezKh](https://github.com/MuhammadNafeezKh)
