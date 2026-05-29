// Array penampung data barang (State utama aplikasi)
let dataBarang = [];

// Seleksi elemen DOM
const barangForm = document.getElementById('barangForm');
const kodeInput = document.getElementById('kodeBarang');
const namaInput = document.getElementById('namaBarang');
const hargaInput = document.getElementById('hargaBarang');
const editIndexInput = document.getElementById('editIndex');
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');
const tableBody = document.querySelector('#barangTable tbody');

// 1. FUNGSI UNTUK MENAMPILKAN DATA (READ)
function renderTable() {
    // Kosongkan isi tabel sebelum diisi ulang
    tableBody.innerHTML = '';

    dataBarang.forEach((barang, index) => {
        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td>${barang.kode}</td>
            <td>${barang.nama}</td>
            <td>Rp ${parseInt(barang.harga).toLocaleString('id-ID')}</td>
            <td>
                <button class="btn-edit" onclick="editBarang(${index})">Edit</button>
                <button class="btn-delete" onclick="hapusBarang(${index})">Hapus</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// 2. FUNGSI TAMBAH ATAU UPDATE DATA (CREATE & UPDATE)
barangForm.addEventListener('submit', function(event) {
    event.preventDefault(); // Mencegah reload halaman saat submit

    const kode = kodeInput.value.trim();
    const nama = namaInput.value.trim();
    const harga = hargaInput.value.trim();
    const editIndex = parseInt(editIndexInput.value);

    // Validasi sederhana untuk kode barang ganda (hanya saat tambah data baru)
    if (editIndex === -1 && dataBarang.some(b => b.kode.toLowerCase() === kode.toLowerCase())) {
        alert("Kode Barang sudah digunakan!");
        return;
    }

    if (editIndex === -1) {
        // Mode: Tambah Data Baru
        dataBarang.push({ kode, nama, harga });
    } else {
        // Mode: Edit Data yang Sudah Ada
        dataBarang[editIndex] = { kode, nama, harga };
        resetForm();
    }

    // Refresh tabel dan kosongkan form kembali
    renderTable();
    barangForm.reset();
});

// 3. FUNGSI UNTUK MEMICU MODUL EDIT (Pindah data ke form)
function editBarang(index) {
    const barang = dataBarang[index];
    
    kodeInput.value = barang.kode;
    namaInput.value = barang.nama;
    hargaInput.value = barang.harga;
    editIndexInput.value = index; // Menyimpan index target

    // Mengubah tampilan tombol submit
    submitBtn.textContent = "Perbarui Barang";
    submitBtn.style.backgroundColor = "#007bff";
    cancelBtn.classList.remove('btn-hidden');
}

// 4. FUNGSI HAPUS (DELETE)
function hapusBarang(index) {
    if (confirm(`Apakah Anda yakin ingin menghapus ${dataBarang[index].nama}?`)) {
        dataBarang.splice(index, 1); // Menghapus 1 elemen pada index terpilih
        renderTable();
        resetForm(); // Reset jika user menghapus saat sedang mode edit
    }
}

// 5. FUNGSI BATAL EDIT & RESET STATE FORM
cancelBtn.addEventListener('click', resetForm);

function resetForm() {
    barangForm.reset();
    editIndexInput.value = "-1";
    submitBtn.textContent = "Simpan Barang";
    submitBtn.style.backgroundColor = "#28a745";
    cancelBtn.classList.add('btn-hidden');
}