// ===============================
// Fungsi untuk tombol Pesan Sekarang / Hubungi Kami
// ===============================
function showMessage() {
    const pesan = encodeURIComponent(
        "Halo Kopi Nusantara,\n\nSaya tertarik dengan produk kopi yang tersedia. Mohon informasi lebih lanjut.\n\nTerima kasih."
    );

    const noWA = "085709303579";
    const email = "raihanzen4@gmail.com";

    // Pilihan WA atau Email
    const pilih = confirm(
        "Pilih cara menghubungi kami:\n\nOK = WhatsApp\nCancel = Email"
    );

    if (pilih) {
        // WhatsApp
        window.open(
            `https://wa.me/62${noWA.substring(1)}?text=${pesan}`,
            "_blank"
        );
    } else {
        // Email
        window.location.href =
            `mailto:${email}?subject=Pesanan Kopi Nusantara&body=${pesan}`;
    }
}

// ===============================
// Fungsi validasi form pemesanan
// ===============================
function validateForm() {
    const nama = document.getElementById('nama').value.trim();
    const email = document.getElementById('email').value.trim();
    const produk = document.getElementById('produk').value;
    const jumlah = document.getElementById('jumlah').value;
    const alamat = document.getElementById('alamat').value.trim();

    // Validasi nama
    if (nama === '') {
        alert('Nama harus diisi!');
        return false;
    }

    // Validasi email
    if (email === '') {
        alert('Email harus diisi!');
        return false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert('Format email tidak valid!');
        return false;
    }

    // Validasi produk
    if (produk === '') {
        alert('Silakan pilih produk yang ingin dipesan!');
        return false;
    }

    // Validasi jumlah
    if (jumlah < 1) {
        alert('Jumlah pesanan minimal 1 pack!');
        return false;
    }

    // Validasi alamat
    if (alamat === '') {
        alert('Alamat pengiriman harus diisi!');
        return false;
    }

    // ===============================
    // Kirim hasil form ke WhatsApp
    // ===============================
    const pesan = encodeURIComponent(
        "Halo Kopi Nusantara,\n\n" +
        "Saya ingin memesan dengan data berikut:\n\n" +
        "Nama: " + nama + "\n" +
        "Email: " + email + "\n" +
        "Produk: " + produk + "\n" +
        "Jumlah: " + jumlah + " pack\n" +
        "Alamat: " + alamat + "\n\n" +
        "Terima kasih."
    );

    window.open(
        "https://wa.me/6285709303579?text=" + pesan,
        "_blank"
    );

    // Reset form
    document.querySelector("form").reset();

    return false; // supaya form tidak reload halaman
}
