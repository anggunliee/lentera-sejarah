document.addEventListener("DOMContentLoaded", () => {
    const detailContainer = document.getElementById("detail-tokoh");
    const urlParams = new URLSearchParams(window.location.search);
    const idTokoh = urlParams.get('id');

    fetch("index.json")
        .then(response => response.json())
        .then(data => {
            // Mencari tokoh berdasarkan ID
            const tokoh = data.find(t => t.id == idTokoh);

            if (tokoh) {
                detailContainer.innerHTML = `
                    <img src="${tokoh.foto}" alt="${tokoh.nama}" class="foto-detail">
                    <h2>${tokoh.nama}</h2>
                    <p><strong>Kategori:</strong> ${tokoh.kategori}</p>
                    <p><strong>Masa Hidup:</strong> ${tokoh.tahun_lahir} - ${tokoh.tahun_wafat}</p>
                    <hr style="margin: 20px 0; border: 0; border-top: 1px solid #efebe9;">
                    <p><strong>Ringkasan:</strong> ${tokoh.deskripsi_pendek}</p>
                    <p><strong>Perjalanan Hidup:</strong> ${tokoh.perjalanan_hidup}</p>
                    <p><strong>Kontribusi:</strong> ${tokoh.kontribusi}</p>
                    <br>
                    <a href="index.html" class="btn-kembali">Kembali ke Beranda</a>
                `;
            } else {
                detailContainer.innerHTML = "<p>Maaf, data tokoh tidak ditemukan.</p>";
            }
        })
        .catch(error => {
            console.error("Error:", error);
            detailContainer.innerHTML = "<p>Gagal memuat detail tokoh.</p>";
        });
});