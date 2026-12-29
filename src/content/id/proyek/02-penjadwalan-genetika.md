---
key: genetic-schedule
featured: true
order: 2
caption: "Course Scheduler"
tags: "Laravel, MySQL, Genetic Algorithm"
text: "Proyek skripsi: mempercepat penyusunan jadwal kuliah fakultas dari 2 minggu menjadi ~3 menit secara otomatis dan bebas bentrok."
image: "/img/projects/genetic-1.png"
image2: "/img/projects/genetic-2.png"
url: "https://github.com/muhammadilhamyahya222/genetic-algorithm-schedule"
---

## Latar Belakang Masalah

Di Fakultas Ilmu Komputer Universitas Jember—yang menaungi tiga program studi yaitu **Sistem Informasi, Teknologi Informasi, dan Informatika**—proses penyusunan jadwal mata kuliah sebelumnya masih dilakukan secara manual menggunakan Microsoft Excel. Karena harus memperhitungkan banyak variabel sekaligus (dosen, ruang kelas, hari, dan jam), proses ini memakan waktu hingga **2 minggu**, rentan terjadi bentrok jadwal, dan sering kali masih memerlukan revisi.

Penelitian skripsi ini bertujuan membangun solusi berbasis website yang dapat mengotomatisasi proses penjadwalan tersebut dengan menggunakan **data jadwal semester Gasal tahun ajaran 2024/2025** (kelas luring/tatap muka).

## Metodologi & Arsitektur Sistem

Pengembangan sistem ini menggunakan metode **Research and Development (R&D)** dengan model **SDLC Waterfall** (mulai dari analisis, desain menggunakan UML & ERD, implementasi, hingga pengujian).

Secara teknis, aplikasi dibangun dengan **PHP (framework Laravel)** berarsitektur **MVC**, basis data **MySQL**, dan dirancang responsif agar mudah diakses lewat browser tanpa instalasi tambahan. Fitur utamanya meliputi:

* **Manajemen Data Master (CRUD):** Pengelolaan data Program Studi, Mata Kuliah, Dosen, Kelas, Kuliah, Ruang, Hari, Jam, dan Waktu.
* **Generator Jadwal Otomatis:** Menyusun jadwal menggunakan algoritma genetika lengkap dengan opsi menampilkan proses iterasi algoritma.
* **Ekspor Excel (`.xlsx`):** Hasil jadwal yang sudah valid dapat langsung diunduh dalam format Microsoft Excel untuk kebutuhan administrasi Tata Usaha.

## Implementasi Algoritma Genetika

Dalam sistem ini, satu **individu** merepresentasikan satu susunan jadwal lengkap yang terdiri dari kromosom-kromosom dengan 3 gen utama: **Data Kuliah** (matkul, dosen, kelas), **Data Ruang**, dan **Data Waktu** (kombinasi hari dan jam).

Proses optimasinya berjalan melalui lima tahapan utama:

1. **Inisialisasi Generasi Awal:** Individu dibangkitkan dengan batasan awal (tidak murni acak sepenuhnya) agar konflik awal lebih terkendali dan komputasi tidak terlalu berat.
2. **Evaluasi *Fitness*:** Setiap individu dihitung tingkat pelanggarannya berdasarkan tiga kendala utama: **Clash Dosen (CD)**, **Clash Ruang (CR)**, dan **Clash Jam (CJ)**—di mana jadwal tanpa bentrok akan mencapai nilai **fitness = 1**.
3. **Seleksi (*Roulette Wheel*):** Individu dengan nilai *fitness* lebih tinggi memiliki peluang lebih besar untuk terpilih menjadi induk.
4. **Kawin Silang (*One-Cut-Point Crossover*):** Menyilangkan dua induk pada titik potong acak untuk menghasilkan keturunan baru (*offspring*).
5. **Mutasi & Elitisme:** Kromosom yang masih berkonflik diperbaiki dengan mencarikan alokasi waktu/ruang baru, ditambah mutasi acak sesuai *mutation rate*. Strategi **elitisme** diterapkan agar individu terbaik dari generasi sebelumnya tidak pernah hilang.

## Tuning Parameter & Hasil Pengujian

Pengujian sistem dilakukan dalam dua tahap: **Alpha Testing** (*black-box testing* dan *tuning parameter* algoritma) serta **Beta Testing** melalui wawancara semi-terstruktur bersama staf Tata Usaha (TU) Fakultas Ilmu Komputer. Pengujian *tuning parameter* dijalankan di lingkungan lokal (Laptop Acer E5-476G, Intel Core i5 Gen 8, RAM 8GB, PHP 8.2.4) dengan masing-masing skenario diuji sebanyak 3 kali.

Konfigurasi parameter terbaik yang ditemukan adalah:

| Parameter | Nilai Optimal | Keterangan |
| :--- | :--- | :--- |
| **Jumlah Individu** | `6` | Tingkat keberhasilan 100% dengan waktu tercepat (168,16 detik) |
| **Batas Generasi** | `10` | Cukup untuk mencapai konvergensi tanpa membebani waktu eksekusi |
| **Crossover Rate** | `0.75` (75%) | Keseimbangan terbaik antara eksplorasi dan mempertahankan gen bagus |
| **Mutation Rate** | `0.01` (1%) | Satu-satunya nilai mutasi dengan tingkat keberhasilan 100% |

Dengan kombinasi parameter tersebut, sistem secara konsisten menghasilkan jadwal **bebas bentrok (`fitness = 1`)**.

## Dampak & Pencapaian

Berdasarkan hasil pengujian beta bersama pengguna akhir (Tata Usaha), sistem ini berhasil memangkas waktu penyusunan jadwal secara drastis—dari yang sebelumnya memakan waktu hingga **2 minggu** secara manual menjadi **kurang lebih 3 menit (168,16 detik)**. 

Selain terbukti efektif secara fungsional dan menerima masukan berharga terkait penyempurnaan format ekspor Excel serta *team teaching* dosen, proyek ini juga mengantarkan saya meraih **nilai A pada ujian skripsi**.