# MATCHARU - Menu & Pemesanan

Web sederhana untuk kafe matcha MATCHARU (minuman matcha dan cookies).
Dibuat dengan HTML + Vanilla JavaScript (ES Modules) untuk Mini Project 1 Back End.

## Fitur
- Lihat menu minuman dan makanan
- Tambah/kurangi jumlah pesanan
- Form data pemesan dengan validasi
- Daftar barang: edit jumlah dan hapus
- Simulasi loading simpan pesanan (async/await)

## Cara Menjalankan
1. Buka folder proyek di VS Code
2. Install ekstensi **Live Server**
3. Klik kanan `index.html`, pilih **Open with Live Server**

## Struktur
- `src/data/state.js`: data & logika (tambah, edit, hapus)
- `src/ui/render.js`: tampilan (DOM)
- `src/utils/helpers.js`: validasi & format rupiah
- `src/utils/asyncSim.js`: simulasi async
- `src/app.js`: penghubung event