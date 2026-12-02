## Progress Mingguan (Pertemuan 9-16)

### Pertemuan 9 (18 - 24 November 2026)
- Perancangan dan dokumentasi SRS dilakukan di repository Mobile (0111_BukuRamadan).

### Pertemuan 10 (25 November 2026 - 1 Desember 2026)

| Nama Pekerjaan | Hash Commit | Deskripsi |
| :--- | :--- | :--- |
| Inisialisasi Project | `1faef81` | Setup project Node.js, inisialisasi `package.json`, dan install dependency dasar. |
| Konfigurasi Database | `e3c2695` | Membuat koneksi database MySQL (`config/db.js`) dan file `.env.example`. |
| Skema SQL | `1135cb6` | Membuat tabel `users` dan `refresh_tokens` di `sql/schema.sql`. |
| Route Autentikasi | `5a0ab30` | Implementasi endpoint register, login, refresh, dan logout dengan JWT & bcrypt. |
| Middleware & Server | `46f1000` | Membuat middleware verifikasi token dan file utama `index.js`. |
| Script NPM | `b20f448` | Menambahkan script `start` dan `dev` di `package.json` untuk menjalankan server. |

### Pertemuan 11 (2 Desember 2026 - 8 Desember 2026)

| Nama Pekerjaan | Hash Commit | Deskripsi |
| :--- | :--- | :--- |
| Ganti Dependency DB | `f4c7718` | Mengganti library `mysql2` menjadi `pg` (PostgreSQL). |
| Konfigurasi PostgreSQL | `91284aa` | Menyesuaikan koneksi database (`config/db.js`) ke PostgreSQL. |
| Skema SQL PostgreSQL | `94d0e6e` | Mengubah format skema SQL ke standar PostgreSQL. |
| Refactor Query API | `61fc679` | Menyesuaikan query di `routes/auth.js` ke format parameter PostgreSQL (`$1`, `$2`). |

### Pertemuan 12
(menyusul)

### Pertemuan 13
(menyusul)

### Pertemuan 14
(menyusul)

### Pertemuan 15
(menyusul)

### Pertemuan 16
(menyusul)
