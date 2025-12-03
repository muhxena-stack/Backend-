# Proyek Hari 3

Proyek ini adalah server Express.js sederhana yang dibuat menggunakan TypeScript.

## Prasyarat

Pastikan Anda telah menginstal Node.js dan npm (Node Package Manager) di sistem Anda.

## Instalasi

1.  Buka terminal di dalam direktori `Hari3`.
2.  Jalankan perintah berikut untuk menginstal semua dependensi yang diperlukan:

    ```bash
    npm install
    ```

## Menjalankan Aplikasi

Ada dua cara untuk menjalankan aplikasi ini:

### 1. Mode Pengembangan

Untuk menjalankan server dalam mode pengembangan dengan *hot-reload* (server akan otomatis me-restart saat ada perubahan kode), gunakan perintah:

```bash
npm run dev
```

### 2. Mode Produksi

Untuk menjalankan aplikasi dalam mode produksi:

1.  **Build/Compile Proyek:** Pertama, kompilasi kode TypeScript menjadi JavaScript dengan menjalankan:
    ```bash
    npx tsc
    ```
    Perintah ini akan membuat direktori `dist` yang berisi file JavaScript hasil kompilasi.

2.  **Jalankan Server:** Setelah proses build selesai, jalankan server dengan perintah:
    ```bash
    npm start
    ```
