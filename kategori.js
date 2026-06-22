document.addEventListener("DOMContentLoaded", () => {
    const gridTokoh = document.getElementById("grid-tokoh");
    let semuaTokoh = []; // Variabel untuk menyimpan data 31 tokoh

    // 1. Ambil data dari index.json
    fetch("index.json")
        .then(response => response.json())
        .then(data => {
            semuaTokoh = data;
            renderTokoh(semuaTokoh); // Tampilkan semua tokoh saat halaman terbuka
        });

    // 2. Fungsi untuk menampilkan tokoh di layar
    function renderTokoh(data) {
        gridTokoh.innerHTML = "";
        data.forEach(tokoh => {
            const card = document.createElement("div");
            card.className = "card-tokoh";
            card.innerHTML = `
                <img src="${tokoh.foto}" alt="${tokoh.nama}">
                <h3>${tokoh.nama}</h3>
                <p>${tokoh.deskripsi_pendek}</p>
                <a href="detail.html?id=${tokoh.id}" class="btn-detail">Baca Detail</a>
            `;
            gridTokoh.appendChild(card);
        });
    }

    // 3. Fungsi untuk filter kategori (dipanggil oleh tombol di HTML)
    window.filterKategori = (kategori) => {
        if (kategori === 'Semua') {
            renderTokoh(semuaTokoh);
        } else {
            const hasilFilter = semuaTokoh.filter(tokoh => tokoh.kategori === kategori);
            renderTokoh(hasilFilter);
        }
    };
});