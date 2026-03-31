/**
 * Tugas Pertemuan 5 JS - Manajemen Produk
 * Nama: Muhammad Amir Al Aqwa
 */

// Data Produk Awal (Minimal 5)
let produkList = [
    { id: 1, nama: "Laptop", harga: 12000000 },
    { id: 2, nama: "Smartphone", harga: 5000000 },
    { id: 3, nama: "Keyboard Mechanical", harga: 1500000 },
    { id: 4, nama: "Monitor 144Hz", harga: 3000000 },
    { id: 5, nama: "Mouse Wireless", harga: 800000 }
];

// Menambahkan Produk dengan Spread Operator
// Menggunakan spread operator untuk membuat array baru tanpa mutasi langsung
function tambahProduk(id, nama, harga) {
    const produkBaru = { id, nama, harga };
    produkList = [...produkList, produkBaru]; 
    console.log(`--- Produk "${nama}" berhasil ditambahkan ---`);
}

// Menghapus Produk dengan Rest Parameter & Filter
// Menggunakan rest parameter jika ingin menghapus berdasarkan ID yang fleksibel
function hapusProduk(...ids) {
    const idHapus = ids[0]; // Mengambil ID pertama dari rest parameter
    const produkYangDicari = produkList.find(p => p.id === idHapus);
    produkList = produkList.filter(produk => produk.id !== idHapus);
    console.log(`--- Produk dengan ID ${idHapus} (${produkYangDicari.nama}) berhasil dihapus ---`);
}

// Menampilkan Produk dengan Destructuring
function tampilkanProduk() {
    console.log("\nDAFTAR PRODUK SAAT INI:");
    produkList.forEach(({ nama, harga }) => { // Destructuring langsung di parameter
        console.log(`- ${nama}: Rp${harga.toLocaleString('id-ID')}`);
    });
    console.log("---------------------------\n");
}

// Event Handler Objek
const eventHandler = {
    handleAction: function(action, ...params) {
        action(...params);
    }
};

// Menampilkan data produk awal
tampilkanProduk();

// Contoh penambahan data
eventHandler.handleAction(tambahProduk, 6, "Tablet", 7000000);
tampilkanProduk();

// Contoh penghapusan data
eventHandler.handleAction(hapusProduk, 2);
tampilkanProduk();