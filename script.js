const btnPromo = document.getElementById("btnPromo");
const form = document.getElementById("formPemesanan");
const hasil = document.getElementById("hasil");

// Alert promo
btnPromo.addEventListener("click", function () {
    alert("Informasi: Distribusi bahan ajar sedang dibuka untuk semester aktif!");
});

// Validasi form
form.addEventListener("submit", function (event) {
    event.preventDefault();

    const nama = document.getElementById("nama").value;
    const jumlah = document.getElementById("jumlah").value;

    if (nama === "" || jumlah === "") {
        alert("Data tidak boleh kosong!");
        return;
    }

    function pilihModul(modul) {
        alert("Anda memilih bahan ajar: " + modul);
    }

    hasil.innerHTML = `Terima kasih ${nama}, pengajuan bahan ajar sebanyak ${jumlah} berhasil diproses.`;

    form.reset();
});