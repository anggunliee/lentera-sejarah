document.addEventListener("DOMContentLoaded", () => {
    const gridTokoh = document.getElementById("grid-tokoh");
    const searchInput = document.getElementById("search-input");
    
    // Variabel untuk menyimpan semua data tokoh agar bisa difilter
    let semuaTokoh = []; 

    // 1. Mengambil data dari file index.json
    fetch("index.json")
        .then(response => {
            if (!response.ok) {
                throw new Error("Gagal memuat data tokoh");
            }
            return response.json();
        })
        .then(data => {
            semuaTokoh = data; // Simpan data ke variabel
            tampilkanTokoh(semuaTokoh); // Tampilkan semua tokoh di awal
        })
        .catch(error => {
            console.error("Terjadi kesalahan:", error);
            gridTokoh.innerHTML = "<p>Maaf, data tokoh gagal dimuat.</p>";
        });

    // 2. Fungsi untuk merender kartu ke dalam grid
    function tampilkanTokoh(data) {
        gridTokoh.innerHTML = ""; // Bersihkan grid sebelum mengisi
        
        if (data.length === 0) {
            gridTokoh.innerHTML = "<p>Tokoh tidak ditemukan.</p>";
            return;
        }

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

    // 3. Logika Pencarian (Live Search)
    searchInput.addEventListener("input", (e) => {
        const keyword = e.target.value.toLowerCase();
        
        // Filter tokoh berdasarkan nama
        const hasilFilter = semuaTokoh.filter(tokoh => 
            tokoh.nama.toLowerCase().includes(keyword)
        );
        
        // Tampilkan hasil filter
        tampilkanTokoh(hasilFilter);
    });
});