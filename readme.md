Nama : Pranada Al Fath Refandra  
NIM  : 24090027  

Link Repository : https://alfathrev.github.io/uts-pranada-24090027/  


================================
      Deskripsi Singkat Project
================================

Project ini merupakan aplikasi web sederhana untuk mengelola data produk dengan tampilan bertema pastel (soft green), sidebar navigasi, serta validasi login menggunakan JavaScript.  
Aplikasi dirancang mengikuti contoh desain yang diberikan pada soal UTS, dengan struktur halaman yang rapi dan responsif.


Aplikasi ini terdiri dari tiga halaman utama:

-------------------------------------------------
1. index.html — Halaman Login
-------------------------------------------------
Fungsi:
- User harus login sebelum bisa masuk ke halaman dashboard.
- Validasi login dilakukan menggunakan JavaScript.
- Email dan password harus diisi dengan benar.
- Jika input salah → muncul pesan error sesuai ketentuan UTS.
- Jika input kosong → muncul pesan error.

Akun login yang benar:
- **Email:** `pranadaalfath@gmail.com`
- **Password:** `24090027`

Jika login berhasil → diarahkan ke `dashboard.html`.


-------------------------------------------------
2. dashboard.html — Halaman Dashboard
-------------------------------------------------
Menampilkan ringkasan data:
- Total Products  
- Total Sales  
- Total Revenue  

Fitur:
- Sidebar navigasi dengan icon SVG outline (sesuai desain pdf).
- Tombol navigasi:
  - Dashboard
  - Products
- Card summary dibuat menyerupai desain contoh (tanpa shadow, border tipis).
- Layout lebar dan rapi sesuai tampilan pada soal.


-------------------------------------------------
3. products.html — Halaman List Data Produk
-------------------------------------------------
Tabel berisi daftar produk dengan data:
- Nomor
- Nama Produk
- Harga
- Stok
- Aksi (Edit & Delete)

Fitur:
- Data produk dirender otomatis menggunakan JavaScript.
- Tombol Edit → menampilkan popup alert (simulasi edit).
- Tombol Delete → menghapus data dari tabel (simulasi penghapusan).
- Tampilan tabel menggunakan style soft pastel sesuai desain.



