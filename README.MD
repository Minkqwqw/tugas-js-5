# Laporan Tugas 5 - Dasar JavaScript

**Nama:** Muhammad Amir Al Aqwa  
**Asal Kampus:** STT Terpadu Nurul Fikri

## Deskripsi Tugas
Tugas ini bertujuan untuk mengimplementasikan fitur manajemen produk sederhana pada toko online menggunakan JavaScript modern (ES6+). Fitur yang diimplementasikan meliputi:
- Menampilkan daftar produk awal.
- Menambahkan produk baru.
- Menghapus produk berdasarkan ID.

## Konsep JavaScript yang Digunakan
1. **Spread Operator (`...`)**: Digunakan dalam fungsi `tambahProduk` untuk menggabungkan array lama dengan objek produk baru ke dalam array yang baru.
2. **Rest Parameter (`...args`)**: Digunakan dalam fungsi `hapusProduk` untuk menangkap argumen ID secara fleksibel dan pada `eventHandler`.
3. **Destructuring**: Digunakan dalam fungsi `tampilkanProduk` untuk mengekstrak properti `nama` dan `harga` langsung dari objek produk saat iterasi `forEach`.
4. **Event Listener/Handler**: Menggunakan objek `eventHandler` untuk mengelola pemanggilan fungsi secara lebih terorganisir.

## Hasil Output (Screenshot)
Berikut adalah tampilan hasil eksekusi program:

![Output Program](./img/output.png)

## Cara Menjalankan
1. Pastikan Anda memiliki **Node.js** terinstal di komputer.
2. Buka terminal atau command prompt.
3. Jalankan perintah:
   ```bash
   node tugas5.js