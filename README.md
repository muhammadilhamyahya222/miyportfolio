# Portofolio (Astro, id/en)

    npm install
    npm run dev      # http://localhost:4321 (en) dan /id/ (id)

- Teks: `src/content/pages/id.md` dan `en.md` (struktur keduanya harus sama).
- Foto: taruh di `public/img/`, lalu ganti path `image` di kedua file markdown.
- Warna dan font: variabel di `src/styles/global.css`.
- Tambah bahasa: buat file .md baru, daftarkan di `src/lib/i18n.ts` dan `astro.config.mjs`, lalu tambah halaman di `src/pages/`.

## Deploy ke Vercel
Push ke GitHub, lalu di Vercel pilih Add New > Project dan import repo. Astro terdeteksi otomatis.
