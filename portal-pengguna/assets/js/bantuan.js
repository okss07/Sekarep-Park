// Pengajuan tiket Customer Service (CS), ubah status tiket, dan hapus tiket

(function () {
  const user = initMemberPage();
  if (!user) return;

  const tbody = document.getElementById('ticketTableBody');
  const feedbackEl = document.getElementById('csFeedback');
  const descInput = document.getElementById('csDeskripsi');
  const errEl = document.getElementById('csError');


    // Merender tabel daftar tiket bantuan milik pengguna aktif
    function renderTickets() {
      const tickets = readCollection(STORE_KEYS.TIKET_CS).filter(
        (t) => t.userId === user.id
      );

      tbody.innerHTML = tickets.map((t) => `
        <tr>
          <td>
            <strong>${t.id} - ${t.kategori}</strong>
            <div class="muted small">
              ${t.plat_terkait ? 'Plat: ' + t.plat_terkait + ' - ' : ''}
              ${t.deskripsi}
            </div>
          </td>
          <td>${t.tanggal}</td>
          <td>${t.status_tiket}</td>
        </tr>
      `).join('');
    }

  // Validasi dan pengiriman tiket baru dari form CS
  document.getElementById('csForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const kategori = document.getElementById('csKategori').value;
    const platTerkait = document.getElementById('csPlat').value.trim().toUpperCase();
    const deskripsi = descInput.value.trim();

    errEl.textContent = '';
    descInput.classList.remove('is-error');

    if (!deskripsi) {
      errEl.textContent = 'Deskripsi kendala wajib diisi.';
      descInput.classList.add('is-error');
      return;
    }

    const tickets = readCollection(STORE_KEYS.TIKET_CS);
    tickets.unshift({
      id: 'TKT-' + Date.now().toString().slice(-6),
      userId: user.id,
      kategori,
      plat_terkait: platTerkait,
      deskripsi,
      status_tiket: 'Menunggu',
      tanggal: formatTanggalISO(0)
    });
    writeCollection(STORE_KEYS.TIKET_CS, tickets);

    e.target.reset();
    feedbackEl.textContent = 'Tiket bantuan berhasil dikirim dengan status Menunggu.';
    feedbackEl.classList.add('show');
    renderTickets();
  });

  renderTickets();
})();