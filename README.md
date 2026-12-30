### Pertemuan 9 (5 – 12 November 2026)
- Perancangan dan dokumentasi SRS dilakukan di repository Mobile (`0111_BukuRamadan`).

### Pertemuan 10 (12 – 19 November 2026)

| Nama Pekerjaan | Hash Commit | Deskripsi |
| :--- | :--- | :--- |
| Inisialisasi Project | `1faef81` | Setup project Node.js, inisialisasi `package.json`, dan install dependency dasar. |
| Konfigurasi Database | `e3c2695` | Membuat koneksi database MySQL (`config/db.js`) dan file `.env.example`. |
| Skema SQL | `1135cb6` | Membuat tabel `users` dan `refresh_tokens` di `sql/schema.sql`. |
| Route Autentikasi | `5a0ab30` | Implementasi endpoint register, login, refresh, dan logout dengan JWT & bcrypt. |
| Middleware & Server | `46f1000` | Membuat middleware verifikasi token dan file utama `index.js`. |
| Script NPM | `b20f448` | Menambahkan script `start` dan `dev` di `package.json` untuk menjalankan server. |

### Pertemuan 11 (19 – 26 November 2026)

| Nama Pekerjaan | Hash Commit | Deskripsi |
| :--- | :--- | :--- |
| Ganti Dependency DB | `f4c7718` | Mengganti library `mysql2` menjadi `pg` (PostgreSQL). |
| Konfigurasi PostgreSQL | `91284aa` | Menyesuaikan koneksi database (`config/db.js`) ke PostgreSQL. |
| Skema SQL PostgreSQL | `94d0e6e` | Mengubah format skema SQL ke standar PostgreSQL. |
| Refactor Query API | `61fc679` | Menyesuaikan query di `routes/auth.js` ke format parameter PostgreSQL (`$1`, `$2`). |

### Pertemuan 12 (26 November – 3 Desember 2026)
- Perancangan ulang struktur database ke ORM Sequelize dan penyesuaian desain endpoint API pada repository Mobile.

### Pertemuan 13 (3 – 10 Desember 2026)

| Nama Pekerjaan | Hash Commit | Deskripsi |
| :--- | :--- | :--- |
| Konfigurasi Environment & Sequelize | `8c13136` – `1752acc` | Memperbarui `.env.example`, menambahkan `.sequelizerc`, serta menginstal dependensi `sequelize`, `pg-hstore`, dan `express-validator`. |
| Pembersihan File Lama | `1a69ab4` – `d9ea904` | Menghapus file lama yang sudah tidak terpakai (`routes/auth.js`, `middleware/auth.js`, dan `sql/schema.sql`). |
| Konfigurasi Database Sequelize | `eab8045` – `c64fbd7` | Menambahkan `config/config.js` dan mengubah koneksi database dari `pg` pool ke Sequelize di `config/db.js`. |
| Pembuatan Model Sequelize | `5f03696` – `5b6797e` | Membuat seluruh model Sequelize (`Puasa`, `Salat`, `Ceramah`, `Tilawah`, `Amalan`, `LaporanRamadan`, `User`) beserta `models/index.js`. |
| Middleware Autentikasi & Upload | `af33bea` – `7b83583` | Menambahkan `authMiddleware` (JWT), `uploadMiddleware`, dan `validateRequestMiddleware`. |
| Validasi Input Modul | `aa44c60` – `6a2820a` | Menambahkan skema validasi input untuk modul `auth`, `puasa`/`salat`, `ceramah`, `tilawah`, `amalan`, dan `laporan_ramadan`. |
| Implementasi Controller API | `b355f38` – `44f748b` | Membuat controller lengkap untuk seluruh fitur autentikasi, pencatatan ibadah harian, dan rekap galeri laporan Ramadan. |
| Routing Terpusat & Server | `51ddcd8` – `0b423dc` | Menggabungkan seluruh endpoint ke `routes/apiRoutes.js` dan memperbarui konfigurasi server utama di `index.js`. |

### Pertemuan 14 (10 – 17 Desember 2026)

| Nama Pekerjaan | Hash Commit | Deskripsi |
| :--- | :--- | :--- |
| Perbaikan Validasi & Fitur Tilawah | `b84bbed` | Memperketat validasi kategori dzikir (`amalanValidation.js`), menambahkan master data 114 surah (`utils/daftarSurah.js`), mendukung pilihan multi-surah dan perhitungan otomatis `jumlah_ayat` (`tilawahController.js`, `tilawahValidation.js`, & `models/tilawah.js`), serta memblokir input angka penuh dan mewajibkan ringkasan pada ceramah (`ceramahValidation.js`). |

### Pertemuan 15 (17 – 24 Desember 2026)

| Nama Pekerjaan | Hash Commit | Deskripsi |
| :--- | :--- | :--- |
| Perbaikan Laporan & Galeri Bukti | `d00ddd4` | Memperbaiki logika rekap laporan Ramadan, penanganan status telat mengisi, serta tautan galeri bukti ibadah. |

### Pertemuan 16 (24 – 31 Desember 2026)

| Nama Pekerjaan | Hash Commit | Deskripsi |
| :--- | :--- | :--- |
| Perbaikan Controller Puasa & Model | `0a4e75d` | Mengembalikan fungsi `puasaSalatController` dan menambahkan atribut timestamp `dibuat_pada` pada model. |
