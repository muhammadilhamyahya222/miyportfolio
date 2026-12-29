---
key: samawa
order: 7
caption: "Samawa"
tags: "Laravel 11, FilamentPHP, Next.js, MySQL"
text: "Website penyedia paket pernikahan full-stack dengan CMS admin berbasis FilamentPHP dan antarmuka Next.js App Router."
image: "/img/projects/samawa.png"
---

## Latar Belakang & Tujuan

**Samawa** adalah proyek *full-stack* website penyedia paket pernikahan yang dirancang untuk mempermudah pengguna mencari layanan *wedding organizer* (WO), paket pernikahan, hingga bonus paket berdasarkan kota pilihan. Proyek ini berangkat dari studi kasus nyata mengenai bagaimana memisahkan pengelolaan konten di sisi *back-end* dengan pengalaman pencarian yang cepat dan interaktif di sisi *front-end*.

Selain fokus pada tampilan yang profesional, pengerjaan proyek ini dimulai dari pemahaman *brief*, perancangan *Entity Relationship Diagram* (ERD), hingga penyusunan *user flow* agar struktur data dan alur pengguna berjalan selaras.

## Teknologi yang Digunakan

Untuk membangun platform yang rapi di kedua sisi, **Samawa** menggabungkan ekosistem PHP modern dan JavaScript/React:

* **Laravel 11 & PHP 8:** Menangani arsitektur *back-end*, relasi basis data sesuai ERD, serta penyediaan RESTful API berbasis `JsonResource`.
* **FilamentPHP:** Mempercepat pembangunan CMS admin untuk mengelola data paket pernikahan, *wedding organizer*, kota, dan paket bonus secara terstruktur.
* **MySQL & Postman:** Menyimpan seluruh data operasional serta digunakan untuk menguji coba dan mendokumentasikan setiap endpoint API.
* **Next.js (App Router) & React.js:** Membangun antarmuka pengguna dengan pemisahan *Server* dan *Client Components*, *reusable components*, serta *dynamic routes* berbasis *slug*.
* **SwiperJS & React-Toastify:** Mendukung tampilan *slider* yang interaktif serta notifikasi (*toast*) agar umpan balik kepada pengguna terasa lebih responsif.

## Fitur & Implementasi Utama

* **CMS Admin & RESTful API:** Sistem manajemen konten terpadu di sisi *back-end* yang mencakup pengelolaan data kota pernikahan, *wedding organizer*, paket pernikahan, dan *wedding bonus package*. Seluruh data ini kemudian diekspos melalui API yang telah diuji dan didokumentasikan menggunakan **Postman**.
* **Arsitektur Front-End Modern:** Menerapkan *App Router* pada Next.js, memecah antarmuka menjadi komponen yang dapat digunakan ulang (*reusable components*), memanfaatkan *hooks* serta *conditional rendering*, dan mengintegrasikan *Server Actions* pada formulir agar interaksi terasa lebih mulus.
* **Navigasi & Interaktivitas Terarah:** Mendukung *dynamic routes* untuk menangkap *slug* halaman paket maupun kota, dilengkapi *popup/modal* yang *persist* pada *address bar* sehingga mudah dibagikan atau diakses ulang.

## Hasil & Pembelajaran

Proyek **Samawa** memperdalam kemampuan saya dalam membangun aplikasi *full-stack* terpisah (*decoupled*) antara **Laravel 11** dan **Next.js**. Di sisi *back-end*, penggunaan **FilamentPHP** terbukti sangat membantu mempercepat pembuatan panel admin yang rapi, sementara di sisi *front-end* proyek ini mematangkan pemahaman praktis saya mengenai *Server vs. Client Components*, *Server Actions*, dan integrasi RESTful API ke dalam pengalaman pengguna yang utuh.