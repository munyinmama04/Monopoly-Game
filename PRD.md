# PRD: Monopoli Segi Enam

Terakhir diperbarui: 31 Desember 2026

## 1. Tujuan

Game papan bergaya monopoli untuk 2 sampai 8 orang yang duduk bersama dan bermain bergantian di **satu perangkat**. Game ini untuk pemakaian pribadi.

Game dianggap berhasil jika satu pertandingan bisa dimainkan dari awal sampai ada pemenang tanpa macet, tanpa salah hitung uang, dan bisa dilanjutkan setelah ditutup.

## 2. Batasan

- Tetap satu file, `Monopoli Segi Enam.html`, yang dibuka langsung di browser.
- Tanpa server, akun, atau internet. Jika internet mati, animasi dan font boleh lebih sederhana, tetapi semua aturan harus tetap jalan.
- Permainan tersimpan di browser yang dipakai. Berpindah browser berarti mulai dari awal.
- Perangkat utama: laptop. HP adalah prioritas kedua karena petak papan terlalu kecil untuk disentuh (lihat T2).

## 3. Di luar cakupan

- Main online dari perangkat masing-masing.
- Penerbitan ke Play Store, App Store, atau situs publik.
- Akun, peringkat, dan obrolan.

## 4. Aturan main

Angka di bawah adalah nilai bawaan. Semuanya bisa diubah di menu **Pengaturan**. Jika nilai bawaan di kode (`DEF`) berubah, perbarui bagian ini juga.

### Persiapan

- Tiap pemain mulai dengan uang 1.500. Bank mulai dengan 3.500 per pemain.
- Urutan main ditentukan oleh lemparan dadu tertinggi.
- Tiap pemain boleh memilih satu peran: Standar, Kontraktor (biaya bangun -15%), Bankir (gaji START +200), atau Makelar (sewa +15%).

### Papan (48 petak)

| Jenis petak | Jumlah |
|---|---|
| Tanah, terbagi dalam 12 grup | 30 |
| Utilitas dan transport | 4 |
| Kartu (Dana Umum dan Kesempatan) | 6 |
| Pajak | 2 |
| Sudut (START, Mengunjungi Penjara, Kasino, Masuk Penjara, Kursus, Keliling Kota) | 6 |

### Giliran

1. Lempar 2 dadu bersisi 8, lalu maju sesuai jumlahnya.
2. Melewati atau berhenti di START memberi gaji 1.000, selama kas bank cukup.
3. Selesaikan aksi di petak tujuan.
4. Angka kembar memberi satu lemparan tambahan. Kembar 3 kali berturut-turut berarti masuk penjara.

### Properti

- **Beli:** pemain yang berhenti di petak tanpa pemilik boleh membelinya.
- **Lelang:** jika tidak dibeli, pemain lain melelangnya mulai 50% harga, naik 50 per tawaran. Pemain yang menolak membeli tidak ikut lelang.
- **Sewa tanah:** 20% dari nilai tanah dan bangunannya. Grup lengkap yang belum dibangun: sewa 2 kali lipat.
- **Sewa transport:** 80 jika punya 1, 220 jika punya 2.
- **Sewa utilitas:** 70 jika punya 1, 200 jika punya 2.
- **Bangun:** harus punya seluruh grup, tidak ada yang digadai, dan dibangun merata. Tingkatnya Kost, Rumah, Apartemen, Hotel, Resort.
- **Kuota bangunan bersama:** 36 balok dan 12 mahkota Resort.
- **Gadai:** pemilik mendapat 50% harga dan menebus dengan 55%. Properti yang digadai tidak menghasilkan sewa.
- **Tebus paksa:** pemain yang berhenti di properti gadai milik lawan boleh mengambilnya dengan membayar 130% harga. Pemilik lama mendapat 55%.
- **Tukar:** pemain yang sedang giliran boleh menukar uang dan properti yang belum dibangun, jika lawan setuju.

### Petak khusus

- **Pajak:** 12% dari nilai seluruh properti pemain.
- **Kasino:** bertaruh 200, menang jika satu dadu menunjukkan 5 atau lebih.
- **Kursus:** bayar 150, gaji START pemain itu naik 200 secara permanen.
- **Keliling Kota:** bayar 100, lalu pindah ke petak pilihan.
- **Penjara:** keluar dengan angka kembar, membayar 500, atau wajib membayar pada giliran ketiga. Kartu Bebas Penjara terpakai otomatis saat pemain akan masuk penjara.

### Event global

Setiap 5 putaran muncul satu event acak selama 2 putaran: sewa +25%, biaya bangun -20%, bebas pajak, atau gaji START +250.

### Bangkrut dan menang

- Jika uang kurang, game otomatis menjual bangunan lalu menggadaikan properti. Jika masih kurang, pemain bangkrut dan asetnya berpindah ke penagih, yaitu pemain lain atau bank.
- **Target Kekayaan:** pemenang adalah pemain dengan kekayaan minimal 3.000 + 1.000 per pemain, dicek di akhir setiap giliran.
- **Bertahan Terakhir:** pemenang adalah satu-satunya pemain yang belum bangkrut.

## 5. Fitur yang sudah ada

- 2 sampai 8 pemain, dengan mode semua manusia, Pemain 1 melawan bot, atau semua bot.
- Nama dan peran pemain, pengaturan angka dan nama petak, dua gaya papan, tema gelap dan terang, suara, zoom.
- Simpan otomatis, riwayat kejadian, serta grafik dan statistik di akhir permainan.

## 6. Kriteria selesai

Uji ulang daftar ini setiap kali aturan atau penyimpanan diubah.

| ID | Kriteria | Status |
|---|---|---|
| K1 | Jumlah uang pemain ditambah kas bank selalu tetap | Lolos |
| K2 | Uang pemain tidak pernah minus | Lolos |
| K3 | Kas bank tidak pernah minus | **Gagal** (T4) |
| K4 | Jumlah bangunan di papan ditambah sisa kuota selalu tetap | Lolos |
| K5 | Mode Target Kekayaan selalu menghasilkan pemenang | Lolos |
| K6 | Mode Bertahan Terakhir selesai dalam waktu wajar | **Gagal** (T5) |
| K7 | Game bisa dilanjutkan setelah ditutup kapan pun, tanpa mengulang lemparan dadu. Lelang yang terputus dimulai lagi dari pilihan beli atau lelang | Lolos |
| K8 | Aturan tetap jalan tanpa internet | Lolos |
| K9 | Tampilan muat di layar laptop 1366x768 | Lolos |
| K10 | Tampilan muat di lebar HP 375 piksel | **Gagal** (T2) |
| K11 | Satu pertandingan penuh oleh minimal 2 orang, termasuk lelang dan tukar | Belum diuji |

K1 sampai K6 diuji dengan 150 pertandingan bot otomatis: 25 pertandingan untuk tiap gabungan 2, 4, dan 8 pemain dengan dua syarat menang.

## 7. Masalah yang harus diperbaiki

Urut dari yang paling penting. T1, T3, dan T8 (simpanan) sudah diperbaiki, jadi nomornya tidak dipakai lagi.

| ID | Masalah | Hasil yang diharapkan |
|---|---|---|
| T2 | Di HP, halaman melebar melewati layar (sekitar 700 piksel pada layar 375). Setelah lebarnya diperbaiki, petak hanya sekitar 17 piksel, jadi perlu zoom | Halaman muat dan petak bisa disentuh |
| T4 | Kas bank bisa minus karena bank tetap membayar saat bangunan dijual. Terjadi di 42 dari 75 pertandingan Bertahan Terakhir | Sesuai keputusan P1 |
| T5 | Bertahan Terakhir sering tidak selesai: 35 dari 75 pertandingan bot belum punya pemenang setelah 400 putaran | Sesuai keputusan P2 |
| T6 | Tombol **Bangun +2** melanggar aturan bangun merata: satu petak bisa tingkat 3 saat petak lain di grupnya masih tingkat 1 | Sesuai keputusan P3 |
| T7 | Nama pemain yang berisi tanda `"` atau `<` terpotong atau tampil salah | Nama tampil sama seperti yang diketik |

## 8. Keputusan yang masih terbuka

| ID | Pertanyaan | Saran |
|---|---|---|
| P1 | Apa yang terjadi saat bank kehabisan uang? | Bank tidak bisa habis, seperti aturan monopoli umumnya |
| P2 | Bagaimana Bertahan Terakhir dibatasi? | Setelah jumlah putaran tertentu, pemain terkaya menang |
| P3 | Apakah Bangun +2 boleh melanggar bangun merata? | Tidak, hapus tombolnya |

## 9. Urutan pengerjaan

1. Putuskan P1 sampai P3, lalu perbaiki T4 sampai T6.
2. Perbaiki T7.
3. Mainkan satu pertandingan penuh bersama teman (K11).
4. Perbaiki T2 jika game memang akan dimainkan di HP.
