# Praktikum Evolusi JavaScript & DOM Manipulation

Nama: Kharizma Rizkiah
NIM: H1101241050

# Tugas 1 — ES5 vs ES6 (Variabel & Fungsi)
Memahami perbedaan penulisan JavaScript lama (ES5) dan modern (ES6).

📌 Kode
var nama = "Budi";

function sapaES5(user) {
  return "Halo " + user + ", selamat datang!";
}

console.log(sapaES5(nama));

const namaModern = "Budi";

const sapaES6 = (user) => `Halo ${user}, selamat datang di era modern!`;

console.log(sapaES6(namaModern));

const perkalian = (a, b) => a * b;

console.log(perkalian(5, 4));

📖 Penjelasan
var digunakan di ES5, sedangkan ES6 menggunakan const atau let yang lebih aman.
Function biasa diganti dengan arrow function agar lebih ringkas.
Template literal (${}) menggantikan penggabungan string dengan +.
Fungsi perkalian dibuat dengan arrow function untuk latihan.

# Tugas 2 — Destructuring & Spread Operator
Memahami cara mengambil data dari objek dan memodifikasi array dengan mudah.

📌 Kode
const mahasiswa = {
  id: 1,
  nama: "Rizma",
  prodi: "Sistem Informasi",
  hobi: ["Coding", "Renang"]
};

const { nama, prodi } = mahasiswa;

console.log(`Mahasiswa bernama ${nama} dari prodi ${prodi}`);

const hobiBaru = [...mahasiswa.hobi, "Membaca"];

console.log("Hobi Baru:", hobiBaru);

📖 Penjelasan
Destructuring digunakan untuk mengambil nilai nama dan prodi dari objek tanpa menulis mahasiswa.nama.
Spread operator (...) digunakan untuk menyalin isi array dan menambahkan data baru tanpa mengubah data lama.
Ini sering digunakan di framework seperti React.

# Tugas 3 — DOM Manipulation
Memahami cara JavaScript berinteraksi dengan HTML.

📌 Kode
<h1 id="judul">Teks Awal</h1>

<input type="text" id="inputNama">
<button id="btnUbah">Ubah Teks</button>

<script>
const judul = document.getElementById('judul');
const input = document.getElementById('inputNama');
const tombol = document.getElementById('btnUbah');

tombol.addEventListener('click', () => {
  const namaUser = input.value;
  judul.innerText = `Selamat Datang, ${namaUser}!`;
  judul.classList.toggle('pulas');
});
</script>

📖 Penjelasan
getElementById() digunakan untuk mengambil elemen HTML.
addEventListener() digunakan untuk menangani event klik.
innerText digunakan untuk mengubah isi teks.
classList.toggle() digunakan untuk menambah atau menghapus class CSS secara otomatis.

# Tugas 4 — Array Methods
Memahami penggunaan .filter() dan .map() dalam array.

📌 Kode
const daftarNilai = [80, 45, 90, 60, 30, 100];

const lulus = daftarNilai.filter(nilai => nilai >= 60);

const statusNilai = daftarNilai.map(nilai =>
  nilai >= 60 ? "Lulus" : "Remedial"
);

console.log("Daftar Lulus:", lulus);
console.log("Status Mahasiswa:", statusNilai);

📖 Penjelasan
.filter() digunakan untuk menyaring data (nilai ≥ 60).
.map() digunakan untuk mengubah data menjadi format lain.
Operator ? : digunakan untuk kondisi (ternary).

# Tugas 5 — Mini Project To-Do List
Menggabungkan semua konsep ES6 dan DOM untuk membuat aplikasi sederhana.

📌 Kode Inti
let semuaTugas = ['Belajar ES6', 'Praktikum DOM'];

const render = () => {
  const html = semuaTugas.map((tugas) => {
    return `<li>${tugas} <span>✅</span></li>`;
  }).join('');

  wadahList.innerHTML = html;
};

tombol.addEventListener('click', () => {
  const tugasBaru = input.value;

  if (tugasBaru !== "") {
    semuaTugas = [...semuaTugas, tugasBaru];
    input.value = "";
    render();
  } else {
    alert("Isi tugasnya dulu!");
  }
});

render();

📖 Penjelasan
1. State Management
Data disimpan dalam array semuaTugas sebagai sumber utama data.
2. Declarative Rendering
Tampilan dibuat berdasarkan isi array menggunakan fungsi render().
3. Spread Operator
Digunakan untuk menambah data ke array tanpa mengubah data lama.
4. .map()
Digunakan untuk mengubah data array menjadi HTML <li>.
5. .join('')
Digunakan untuk mengubah array menjadi string agar bisa ditampilkan di innerHTML.

▶️ Cara Menjalankan Program
1. Menjalankan File JavaScript (.js)

File:
Tugas1.js
Tugas2.js
Tugas4.js

Menggunakan Node.js (di Codespaces / VS Code)
Buka terminal
Pastikan berada di folder project
Jalankan perintah berikut:
node Tugas1.js
node Tugas2.js
node Tugas4.js
📌 Hasil:
Output akan muncul di terminal
Contoh:
Halo Budi, selamat datang!
20

2. Menjalankan Tugas 3 (DOM) — index.html
Cara menjalankan:
Cara 1 (Recommended di Codespaces):
Klik file index.html
Klik kanan
Pilih Open with Live Server

Cara 2 (Manual URL):
Buka browser lalu akses:
https://miniature-waffle-5g95jw7q6g6vh7j4-5501.app.github.dev/index.html
📌 Cara penggunaan:
Ketik nama di input
Klik tombol Ubah Teks

Teks akan berubah menjadi:
Selamat Datang, [nama]!

3. Menjalankan Mini Project — todo.html
Cara menjalankan:
Buka browser lalu akses:
https://miniature-waffle-5g95jw7q6g6vh7j4-5501.app.github.dev/todo.html

⚠️ Penting:
Jangan buka / saja, harus langsung ke:
/todo.html

📌 Cara penggunaan:
Ketik tugas di input
Klik tombol Tambah
Tugas akan muncul di daftar