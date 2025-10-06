function ubahKonten() {
    const judul = document.getElementById("judul");
    const paragraf = document.getElementById("paragraf");

    judul.textContent = "Judul Baru!";
    paragraf.textContent = "Konten paragraf telah berhasil diubah.";

    judul.style.color = "purple";
    judul.style.fontSize = "3em";
    paragraf.style.backgroundColor = "lightyellow";
    paragraf.style.padding = "10px";
    console.log("Konten telah diubah.");
}

function resetKonten() {
    const judul = document.getElementById("judul");
    const paragraf = document.getElementById("paragraf");

    judul.textContent = "Judul Asli";
    paragraf.textContent = "Ini adalah teks awal paragraf.";

    judul.style.color = "";
    judul.style.fontSize = "";
    paragraf.style.backgroundColor = "";
    paragraf.style.padding = "";
    console.log("Konten telah di-reset.");
}