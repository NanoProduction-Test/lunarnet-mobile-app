// =========================================================================
// 1. SELEKSI ELEMEN DOM
// =========================================================================
const btnHitung = document.getElementById('btnHitung');
const orderForm = document.getElementById('orderForm');
const pilihanPaket = document.getElementById('pilihanPaket');
const namaLengkap = document.getElementById('namaLengkap');
const alamatPemasangan = document.getElementById('alamatPemasangan');

// Elemen rincian output biaya
const subtotalBiayaSpan = document.getElementById('subtotalBiaya');
const ppnBiayaSpan = document.getElementById('ppnBiaya');
const totalAkhirSpan = document.getElementById('totalAkhir');

// Konstanta Aturan Biaya
const BIAYA_INSTALASI = 150000;
const TARIF_PPN = 0.12; // PPN 12%

// =========================================================================
// 2. FUNGSI UNTUK RESET TAMPILAN NOTA MENJADI NOL
// =========================================================================
function resetTampilanBiaya() {
    subtotalBiayaSpan.innerText = "Rp 0";
    ppnBiayaSpan.innerText = "Rp 0";
    totalAkhirSpan.innerText = "Rp 0";
}

// =========================================================================
// 3. FUNGSI UTAMA KALKULATOR BIAYA
// =========================================================================
function hitungTotalBiaya() {
    const hargaPaket = parseInt(pilihanPaket.value);

    if (isNaN(hargaPaket) || pilihanPaket.value === "") {
        resetTampilanBiaya();
        return false; 
    }

    // Alur kalkulasi data
    const subtotal = hargaPaket + BIAYA_INSTALASI; 
    const nilaiPPN = subtotal * TARIF_PPN;          
    const totalAkhir = subtotal + nilaiPPN;        

    // Tampilkan data ke HTML
    subtotalBiayaSpan.innerText = "Rp " + subtotal.toLocaleString('id-ID');
    ppnBiayaSpan.innerText = "Rp " + nilaiPPN.toLocaleString('id-ID');
    totalAkhirSpan.innerText = "Rp " + totalAkhir.toLocaleString('id-ID');
    
    return true; 
}

// Event saat tombol manual "Hitung Total Harga" diklik
btnHitung.addEventListener('click', function() {
    const sukses = hitungTotalBiaya();
    if (!sukses) {
        alert("Silakan pilih paket internet terlebih dahulu sebelum menghitung!");
    }
});

// =========================================================================
// 4. LOGIKA TOMBOL CARD (Hanya Pilih & Scroll, Tidak Hitung Otomatis)
// =========================================================================
const tombolCardPaket = document.querySelectorAll('.btn-select-paket, .btn-select-paket-prep');

tombolCardPaket.forEach(tombol => {
    tombol.addEventListener('click', function() {
        const hargaSelected = this.getAttribute('data-value');
        
        // Pilih paket pada dropdown form secara otomatis
        pilihanPaket.value = hargaSelected;

        // Reset tampilan nota menjadi Rp 0 (User wajib klik tombol hitung dulu)
        resetTampilanBiaya();

        // Meluncur halus ke section form pemesanan
        document.getElementById('pesan').scrollIntoView({ 
            behavior: 'smooth' 
        });
    });
});

// =========================================================================
// 5. EVENT DETEKSI PERUBAHAN MANUAL PADA DROPDOWN (PILIHAN PAKET)
// =========================================================================
// Jika user mengubah paket lewat dropdown secara manual, reset nota ke Rp 0
pilihanPaket.addEventListener('change', function() {
    resetTampilanBiaya();
});

// =========================================================================
// 6. VALIDASI FORM & SUBMIT PESANAN
// =========================================================================
orderForm.addEventListener('submit', function(event) {
    event.preventDefault(); 

    const nama = namaLengkap.value.trim();
    const alamat = alamatPemasangan.value.trim();
    
    const paketTerpilih = pilihanPaket.options[pilihanPaket.selectedIndex];
    const namaPaket = paketTerpilih.getAttribute('data-nama');

    if (nama === "" || alamat === "" || pilihanPaket.value === "") {
        alert("Mohon lengkapi data diri dan alamat pemasangan!");
    } else {
        alert("Terima kasih, " + nama + ". Pesanan layanan " + namaPaket + " Anda sedang kami proses.");
        
        // Reset form setelah sukses
        orderForm.reset();
        resetTampilanBiaya(); 
    }
});