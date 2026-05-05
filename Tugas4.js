const daftarNilai = [80, 45, 90, 60, 30, 100];

const lulus = daftarNilai.filter(nilai => nilai >= 60);

const statusNilai = daftarNilai.map(nilai =>
    nilai >= 60 ? "Lulus" : "Remedial"
);

console.log("Daftar Lulus:", lulus);
console.log("Status Mahasiswa:", statusNilai);