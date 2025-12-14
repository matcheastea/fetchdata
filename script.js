// arrow function
let greetings = (nama) => console.log(`Halo ${nama}, Selamat Siang!`)

// spred operator
// data awal (dummy)
const dataNilai = {
    matkul: "Algoritma dan Pemrograman",
    nilai: 90,
    status: "Lulus"
    // di atas adalah objek
};

// data tambahan
const dataTambahan = {semester: 2, aktif: true};

// menggabungkan dataNilai dengan dataTambahan
const dataMahasiswa = {...dataNilai, ...dataTambahan};
console.log("Data Mahasiswa:", dataMahasiswa );

