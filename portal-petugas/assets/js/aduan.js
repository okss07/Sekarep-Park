
(function () {
  // Memeriksa autentikasi petugas sebelum membuka halaman
  const petugas = requirePetugasAuth();
  if (!petugas) return;

  // Menampilkan nama petugas yang sedang login
  document.getElementById('ptgNameBadge').textContent =
    'Petugas: ' + petugas.nama;

  // Menambahkan fungsi logout pada tombol
  document.getElementById('ptgLogoutBtn')
    .addEventListener('click', logoutPetugas);

  const tbody = document.getElementById('aduanTableBody');

  // Menampilkan seluruh aduan yang dikirim oleh pengguna
  function renderAduan() {
    const tickets = readCollection(STORE_KEYS.TIKET_CS);
    const users = readCollection(STORE_KEYS.USERS);

    // Menampilkan pesan jika belum ada aduan
    if (tickets.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5">Belum ada aduan.</td></tr>';
      return;
    }

    // Menampilkan data aduan ke dalam tabel
    tbody.innerHTML = tickets.map(t => {
      // Mencari data pengguna berdasarkan ID pemilik aduan
      const user = users.find(u => u.id === t.userId);

      return `
        <tr>
          <td>${t.id}</td>
          <td>${user ? user.nama : 'Pengguna tidak ditemukan'}</td>
          <td>${t.kategori}<br>${t.deskripsi}</td>
          <td>${t.tanggal}</td>

          <!-- Pilihan status yang dapat diubah oleh petugas -->
          <td>
            <select data-id="${t.id}">
              <option value="Menunggu" ${t.status_tiket === 'Menunggu' ? 'selected' : ''}>Menunggu</option>
              <option value="Diproses" ${t.status_tiket === 'Diproses' ? 'selected' : ''}>Diproses</option>
              <option value="Selesai" ${t.status_tiket === 'Selesai' ? 'selected' : ''}>Selesai</option>
            </select>
          </td>
        </tr>
      `;
    }).join('');
  }

  // Menangani perubahan status aduan oleh petugas
  tbody.addEventListener('change', function (e) {
    // Memastikan elemen yang diubah adalah pilihan status
    if (e.target.tagName !== 'SELECT') return;

    // Memperbarui status aduan berdasarkan ID tiket
    const updated = readCollection(STORE_KEYS.TIKET_CS).map(t =>
      t.id === e.target.dataset.id
        ? { ...t, status_tiket: e.target.value }
        : t
    );

    // Menyimpan perubahan status dan memperbarui tabel
    writeCollection(STORE_KEYS.TIKET_CS, updated);
    renderAduan();
  });

  // Menampilkan daftar aduan saat halaman pertama kali dibuka
  renderAduan();
})();