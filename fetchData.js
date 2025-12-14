// fungsi async

const getDataMahasiswa = async(id) => {
    try{
        console.log("Proses Ambil data dari server")

        // await fetch
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)

        if(!response.ok){
            throw new Error("Mahasiswa tidak ditemukan");
        }

        constdataAPI = await response.json();

        // destructuring

        const{name, email, phone} = dataAPI;

        console.log("Data berhasil didapatkan!");

        return {
            id: id,
            namaLengkap: name,
            kontak: phone,
        };
    }catch (error){
        console.log("Terjadi Error:", error.messsage);
    }finally{
        console.log("Request Selesai");
    }
};

const main = async()=> {
    const sukses = await getDataMahasiswa(8);
    console.log("Hasil Fetch Data Mahasiswa:", sukses);

    const gagal = await getDataMahasiswa(999);
    console.log("Error:", gagal)
};

main();