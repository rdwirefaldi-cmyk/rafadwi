// 1. Buat array isinya angka acak
let angka = [15, 8, 23, 42, 4, 16, 9, 30];
console.log("Array awal:", angka);

// 2. Urutkan nilainya dari terbesar ke terkecil (Descending)
// Menggunakan copy array agar array asli tidak berubah untuk perintah berikutnya
let terbesarKeTerkecil = [...angka].sort((a, b) => b - a);
console.log("2. Urut besar ke kecil:", terbesarKeTerkecil);

// 3. Urutkan nilainya dari terkecil ke terbesar (Ascending)
let terkecilKeTerbesar = [...angka].sort((a, b) => a - b);
console.log("3. Urut kecil ke besar:", terkecilKeTerbesar);

// 4. Jumlahkan nilai semua yang ada di dalam array
let totalJumlah = angka.reduce((akumulator, nilaiSaatIni) => akumulator + nilaiSaatIni, 0);
console.log("4. Jumlah semua nilai:", totalJumlah);

// 5. Tampilkan angka dalam array, jika bilangan ganjil maka tidak ditampilkan (hanya menampilkan bilangan genap)
console.log("5. Angka genap saja (ganjil tidak ditampilkan):");
angka.forEach((n) => {
    if (n % 2 === 0) {
        console.log(n);
    }
});