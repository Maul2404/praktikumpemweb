// SIMULASI DATA CUACA
const weatherData = {
    "Jakarta": {
        temperature: 30,
        condition: "Cerah"
    },
    "Bandung": {
        temperature: 25,
        condition: "Hujan Ringan"
    },
    "Surabaya": {
        temperature: 33,
        condition: "Panas Terik"
    },
    "Samarinda": {
        temperature: 28,
        condition: "Mendung"
    }
    // Anda bisa tambahkan kota lain di sini
};

function showWeather() {
    // 1. Bersihkan console untuk output yang rapi
    console.clear();
    
    // 2. Ambil nilai dari input, konversi ke huruf kecil (lowercase)
    const cityInput = document.getElementById("city-input").value.trim().toLowerCase();
    
    // 3. Cek apakah input kosong
    if (cityInput === "") {
        console.log("⚠️ Peringatan: Mohon masukkan nama kota.");
        return;
    }

    // 4. Cari data cuaca
    // Normalisasi kunci data cuaca (misal: 'samarinda')
    const normalizedCity = cityInput.charAt(0).toUpperCase() + cityInput.slice(1);
    
    // Cek apakah kota ada di dalam objek weatherData
    if (weatherData.hasOwnProperty(normalizedCity)) {
        const data = weatherData[normalizedCity];
        
        // 5. Tampilkan hasil di Console
        console.log(`Cuaca di ${normalizedCity}:`);
        console.log(`Suhu: ${data.temperature}°C`);
        console.log(`Kondisi: ${data.condition}`);
        
    } else {
        // 6. Jika kota tidak ditemukan
        console.log(`❌ Maaf, data cuaca untuk kota "${normalizedCity}" tidak ditemukan dalam simulasi.`);
    }
}