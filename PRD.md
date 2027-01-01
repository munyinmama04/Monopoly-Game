# PRD: Monopoli Segi Enam

Terakhir diperbarui: 1 Januari 2027

Dokumen ini menjelaskan game yang **diinginkan**. Status pengerjaannya ada di bagian 6, dan hasil ujinya di bagian 7.

## 1. Tujuan

Game papan bergaya monopoli untuk 2 sampai 8 orang yang bermain bergantian di **satu perangkat**.

Game dianggap berhasil jika satu pertandingan:

- bisa dimainkan sampai ada pemenang tanpa macet;
- tidak pernah salah menghitung uang;
- bisa dilanjutkan setelah ditutup;
- cepat selesai, dengan aturan yang sederhana.

## 2. Batasan

- Perangkat: **tablet dan PC/laptop saja**.
- Untuk dimainkan Haamid sendiri. Kode disimpan di repositori GitHub milik Haamid, dan game dibuka lewat GitHub Pages. Repositori dan alamat game bersifat publik.
- Tetap satu file, `Monopoli Segi Enam.html`, yang bisa dibuka langsung di browser, tanpa server dan akun. `index.html` hanya mengarahkan alamat GitHub Pages ke file itu.
- Tanpa internet, semua aturan dan font tetap sama. Hanya animasi yang berkurang.
- Permainan tersimpan di browser yang dipakai. Membuka game di browser atau perangkat lain berarti mulai dari awal.

## 3. Di luar cakupan

- HP.
- Penerbitan ke Play Store, App Store, dan toko aplikasi lain.
- Main online dari perangkat masing-masing.
- Peran pemain, gadai, tebus, tebus paksa, dan tukar.

## 4. Aturan main

Angka di bawah adalah nilai bawaan. Uang, persentase, kuota, sisi dadu, kartu uang, dan nama bisa diubah di menu **Pengaturan**.

### Istilah

- **Nilai aset petak:** harga petak ditambah biaya semua bangunan di atasnya. Contoh: Menteng seharga 150 dengan Rumah (1,2 x 150 = 180) bernilai 330.
- **Kekayaan:** uang ditambah nilai aset semua petak yang dimiliki.
- **Penagih:** pihak yang harus dibayar, yaitu pemain lain atau bank.

### Persiapan

- Tiap pemain mulai dengan uang 1.500. Semua pemain setara, tanpa peran.
- Urutan main diundi dengan dadu, dari hasil tertinggi ke terendah.
- Kas awal bank adalah 3.500 per pemain. Kas ini bisa habis, tetapi tidak bisa minus.

### Gaji START

- Pemain yang melewati atau berhenti di START menerima gaji 1.000 **penuh, atau tidak sama sekali**.
- Gaji dibayar hanya jika kas bank minimal 1.000 x jumlah pemain yang belum bangkrut. Contoh: dengan 6 pemain, kas minimal 6.000.
- Jika kas kurang dari itu, pemain tidak mendapat gaji. Wajar jika sebagian pemain lebih sering menerima gaji daripada yang lain.

### Papan (48 petak)

| Jenis petak | Jumlah |
|---|---|
| Tanah, terbagi dalam 12 grup | 30 |
| Utilitas | 2 |
| Transport | 2 |
| Dana Umum | 3 |
| Kesempatan | 3 |
| Pajak | 2 |
| Sudut: START, Mengunjungi Penjara, Kasino, Masuk Penjara, Kursus, Keliling Kota | 6 |

Harga tiap petak tanah:

| Grup | Petak | Harga | Grup | Petak | Harga |
|---|---|---|---|---|---|
| A Menteng | 2 | 150 | G PIK | 2 | 600 |
| B Kemang | 3 | 225 | H Sudirman | 3 | 675 |
| C Dago | 2 | 300 | I Thamrin | 2 | 750 |
| D Braga | 3 | 375 | J Kuningan | 3 | 825 |
| E Canggu | 2 | 450 | K Malioboro | 2 | 900 |
| F Ubud | 3 | 525 | L Darmo | 3 | 975 |

Harga utilitas: PLTS Surya 280 dan PLTU Bara 370. Harga transport: Stasiun 310 dan Tol Lingkar 400.

### Giliran

1. Sebelum melempar dadu, pemain boleh membangun.
2. Pemain melempar 2 dadu bersisi 8 dan maju sesuai jumlahnya.
3. Pemain menyelesaikan aksi di petak tujuan.
4. Angka kembar memberi satu lemparan tambahan. Kembar 3 kali berturut-turut berarti masuk penjara.

### Putaran pertama

- Pemain harus mengelilingi papan satu kali dulu. Selama itu ia hanya melempar dadu dan berjalan.
- Petak yang ia injak tidak berpengaruh apa pun: tidak ada beli, lelang, tawar, sewa, pajak, kartu, kasino, kursus, wisata, atau penjara. Ia juga tidak bisa ikut lelang pemain lain.
- Angka kembar tetap memberi lemparan tambahan, tetapi kembar 3 kali tidak membuatnya masuk penjara.
- Putaran pertama selesai saat pemain melewati atau berhenti di START. Ia langsung menerima gaji START, dan semua aturan mulai berlaku untuknya, termasuk di petak tempat ia berhenti saat itu.
- Hitungannya per pemain, jadi pemain yang lebih cepat berkeliling mulai lebih dulu.
- Tombol **Lelang** tidak muncul jika belum ada pemain lain yang boleh ikut.

### Berhenti di petak tanpa pemilik

Pemain memilih satu dari tiga tombol:

| Tombol | Akibat |
|---|---|
| **Beli** | Pemain membayar harga petak ke bank. Tanah langsung bertingkat 1 (Kost). |
| **Lelang** | Petak dilelang kepada pemain lain. |
| **Lewati** | Tidak terjadi apa-apa. Petak tetap tanpa pemilik dan tidak ada yang boleh menawar. |

Aturan lelang:

- Lelang hanya terjadi jika pemain yang berhenti di petak itu menekan **Lelang**. Ia sendiri tidak ikut menawar.
- Tawaran mulai dari 50% harga dan naik 50 setiap kali. Pemain yang mundur tidak bisa ikut lagi.
- Pemenang membayar ke bank. Jika tidak ada penawar, petak tetap tanpa pemilik.

### Berhenti di petak milik pemain lain

1. Pemain membayar sewa ke pemilik.
2. Setelah itu, jika uangnya cukup, pemain boleh menekan **Tawar** untuk membeli petak itu, atau **Lewati**.
3. Nilai tawaran selalu tepat **2 kali nilai aset petak**.
4. Pemilik memilih **Terima** atau **Tolak**.
5. Jika diterima, uang tawaran masuk ke pemilik lama, dan petak pindah ke penawar beserta bangunannya. Sewa yang sudah dibayar tidak kembali.
6. Jika ditolak, tidak ada yang berubah. Pemain hanya bisa menawar satu kali setiap berhenti di petak itu.

Aturan ini berlaku untuk tanah, utilitas, dan transport.

### Besar sewa

- **Tanah:** 20% dari nilai aset petak. Jika pemilik menguasai seluruh grup, petak yang masih Kost bersewa 2 kali lipat.
- **Transport:** 80 jika pemiliknya punya 1, atau 220 jika punya 2.
- **Utilitas:** 70 jika pemiliknya punya 1, atau 200 jika punya 2.

### Bangunan

| Tingkat | Nama | Biaya naik ke tingkat ini | Kuota yang dipakai |
|---|---|---|---|
| 1 | Kost | Termasuk harga tanah | Tidak ada |
| 2 | Rumah | 1,2 x harga tanah | 1 balok |
| 3 | Apartemen | 1,3 x harga tanah | 1 balok |
| 4 | Hotel | 1,4 x harga tanah | 1 balok |
| 5 | Resort | 1,65 x harga tanah | 1 mahkota, dan 3 balok kembali |

- Kuota dipakai bersama oleh semua pemain: 36 balok dan 12 mahkota.
- Pemain harus memiliki seluruh grup, dan petak yang dinaikkan harus yang tingkatnya paling rendah di grup itu.
- **Bangun +2** menaikkan satu petak dua tingkat sekaligus, paling tinggi sampai Hotel. Selisih tingkat dalam grup boleh menjadi 2. Ini disengaja supaya balok cepat habis dan permainan cepat selesai.
- Pemain yang berhenti di petaknya sendiri boleh membangun di sana. Setelah itu gilirannya selesai, kecuali angka dadunya kembar.
- Bangunan tidak bisa dijual terpisah. Bangunan hanya hilang saat petaknya dijual atau diserahkan.

### Uang kurang

Jika uang pemain tidak cukup untuk membayar tagihan, permainan berhenti sampai ia menyelesaikannya:

1. Game menampilkan sisa tagihan dan daftar petak miliknya beserta nilai asetnya.
2. Pemain memilih sendiri petak yang dijual: satu, beberapa, atau semuanya, sesuai kebutuhan.
3. Bank membayar petak sebesar nilai asetnya. Semua bangunan dan tanda pemilik di petak itu hilang, balok atau mahkotanya kembali ke kuota, dan petak kembali tanpa pemilik.
4. Jika kas bank tidak cukup untuk membeli petak yang dipilih, petak diserahkan ke penagih dan tagihan berkurang sebesar nilai asetnya. Bangunannya hilang, sehingga tanahnya kembali menjadi Kost. Jika penagihnya bank, petak kembali tanpa pemilik.
5. Setelah uangnya cukup, tagihan dibayar. Sisa uang tetap milik pemain.

Pemain hanya boleh menjual petak saat uangnya kurang. Membeli, menawar, membangun, bertaruh, dan membayar kursus atau wisata hanya bisa dengan uang yang ada.

### Bangkrut

Pemain bangkrut jika semua petaknya sudah habis dan uangnya masih kurang. Sisa uangnya diberikan ke penagih, lalu ia keluar dari permainan.

### Kartu

Kartu dikocok, diambil satu per satu, lalu dikocok ulang setelah habis.

- **Dana Umum (19 kartu):** terima atau bayar 50, 75, 100, 150, 200, 250, 300, 400, dan 500, serta 1 kartu Bebas Penjara.
- **Kesempatan (22 kartu):**
  - terima 100, 150, 200, atau 300;
  - bayar 50, 100, 150, 200, atau 300;
  - maju 2, 4, 6, atau 9 petak;
  - mundur 2, 4, atau 6 petak;
  - pergi ke START, Kasino, Kursus, atau Keliling Kota;
  - masuk penjara;
  - 1 kartu Bebas Penjara.

### Petak khusus

- **Pajak:** bayar 12% dari nilai aset semua petak yang dimiliki.
- **Kasino:** taruhan 200 dengan satu dadu. Angka 5 sampai 8 menang 200, selain itu kalah 200.
- **Kursus:** bayar 150, lalu gaji START pemain itu naik 200 secara permanen. Boleh diambil berkali-kali.
- **Keliling Kota:** bayar 100, lalu maju ke petak pilihan. Gaji START berlaku jika melewatinya, dan aksi di petak tujuan tetap berlaku.
- **Mengunjungi Penjara:** tidak ada hukuman.

Kasino, Kursus, dan Keliling Kota boleh dilewati.

### Penjara

- Pemain masuk penjara karena berhenti di Masuk Penjara, mengambil kartu Masuk Penjara, atau kembar 3 kali.
- Pemain keluar dengan membayar 500 sebelum melempar, atau dengan angka kembar. Kembar saat keluar penjara tidak memberi lemparan tambahan.
- Jika lemparan pada giliran ketiga tidak kembar, pemain wajib membayar 500 lalu maju sesuai dadu.
- Kartu Bebas Penjara terpakai otomatis, dan pemain tetap di petaknya.

### Event global

Setiap 5 putaran muncul satu event acak yang berlaku 2 putaran: sewa +25%, biaya bangun -20%, bebas pajak, atau gaji START +250.

### Menang

Kekayaan semua pemain dicek setiap kali giliran selesai. Pemain yang mencapai target menang. Jika beberapa pemain mencapainya bersamaan, yang terkaya menang. Di kedua mode, pemain terakhir yang belum bangkrut juga menang.

- **Target Kekayaan:** 3.000 + 1.000 x jumlah pemain.
- **Bertahan Terakhir:** (jumlah pemain - 1) x uang awal. Untuk 2 dan 3 pemain, targetnya sama dengan Target Kekayaan supaya permainan tidak terlalu singkat.

| Pemain | Target Kekayaan | Bertahan Terakhir |
|---|---|---|
| 2 | 5.000 | 5.000 |
| 3 | 6.000 | 6.000 |
| 4 | 7.000 | 4.500 |
| 5 | 8.000 | 6.000 |
| 6 | 9.000 | 7.500 |
| 7 | 10.000 | 9.000 |
| 8 | 11.000 | 10.500 |

### Bot

- Mode permainan: semua manusia, Pemain 1 melawan bot, atau semua bot.
- Bot mengikuti semua aturan yang sama dengan pemain manusia.
- Bot yang tidak membeli petak kosong selalu memulai lelang.
- Bot menawar petak lawan hanya jika sudah punya petak lain di grup itu dan uangnya masih tersisa minimal 500 setelah membayar.

## 5. Fitur pendukung

- Pengaturan nama pemain, angka aturan, dan nama petak.
- Dua gaya papan, tema gelap dan terang, suara, zoom, dan tiga kecepatan. Semuanya ada di tombol menu.
- Simpan otomatis. Lemparan dadu tidak bisa diulang dengan menutup game.
- Riwayat kejadian, serta grafik dan statistik di akhir permainan.

### Tampilan

Gaya yang dipilih Haamid adalah **Tegel**, seperti lantai tegel kunci. Gambar contohnya ada di folder `desain`.

- Papan memenuhi layar, dan motif bunga merah hijau mengisi bagian tengahnya.
- Pemain duduk di empat sudut layar, paling banyak dua orang per sudut. Sudut pemain yang sedang giliran menyala dengan warnanya.
- Panel di tengah hanya menampilkan satu keputusan, alasannya, dan tombolnya.
- Petak memakai nama lengkap, tanpa kode. Nama yang terlalu panjang dipotong dengan tanda titik tiga.
- Setiap petak sudut punya warna sendiri. Setiap ikon petak sudut dan petak khusus punya warna gradasi sendiri.
- Bangunan memakai warna pemiliknya.
- Jendela (Menu, Pengaturan, Permainan Baru, Aturan Main, Pemenang) memakai warna yang sama dengan latar layar utama: merah marun dengan bunga merah dan emas.
- Motif bunga di latar, kartu pemain, dan jendela sangat samar (opacity sekitar 15%) dan lebih besar dari bunga lantai, supaya peta tetap menonjol. Di kartu pemain, motif memudar di belakang tulisan.
- Motif merah hijau hanya dipakai di lantai peta. Panel tengah papan, Lelang, Tawaran, dan Uang kurang berwarna hijau tua polos.
- Kartu pemain berurutan: nama, uang, kekayaan, bilah target, lalu grup yang dimiliki. Label Bot berada di samping nama. Label Penjara, Bebas, dan Bangkrut berada di samping uang.
- Huruf, tombol, dan lebar semua jendela mengikuti ukuran layar. Di layar mendatar, Menu dan Aturan Main memakai dua kolom. Di tablet tegak, keduanya memakai satu kolom.
- Menyentuh petak membuka sertifikatnya di tengah, termasuk tombol **Bangun**.
- Lelang, tawaran, dan jual petak muncul di tengah papan tanpa menggelapkan layar. Sudut pemain yang harus menjawab menyala.
- Saat uang kurang, petak yang bisa dijual tampil sebagai gambar petaknya beserta harganya.
- Layar Permainan Baru menampilkan semua pilihan sebagai tombol.
- Di semua layar, kartu yang mewakili petak memakai warna dan ikon petak itu di papan, dan nama pemain memakai warna pemainnya.
- Layar pemenang berwarna sesuai pemenangnya, dengan grafik kekayaan dan tabel peringkat.
- Huruf memakai Young Serif dan Alegreya Sans, yang tersimpan di dalam file game.

## 6. Pekerjaan

| ID | Pekerjaan | Status |
|---|---|---|
| F1 | Gaji START penuh atau tidak sama sekali, sesuai syarat kas bank | Selesai |
| F2 | Hapus peran dari permainan baru, tampilan, dan Pengaturan | Selesai |
| F3 | Pisahkan tombol **Lelang** dan **Lewati** | Selesai |
| F4 | Tombol **Tawar** di petak lawan, dengan jawaban **Terima** atau **Tolak** | Selesai |
| F5 | Layar menjual petak saat uang kurang, menggantikan jual dan gadai otomatis | Selesai |
| F6 | Hapus gadai, tebus, tebus paksa, tukar, dan tombol jual bangunan | Selesai |
| F7 | Target Bertahan Terakhir untuk 3 pemain menjadi 6.000 | Selesai |
| F8 | Ajari bot aturan F3, F4, dan F5 | Selesai |
| F9 | Tombol untuk layar sentuh tablet minimal setinggi 44 piksel | Selesai |
| F10 | Nama pemain yang berisi tanda `"` atau `<` tampil benar | Selesai |
| F11 | Sesuaikan panduan **Aturan** di dalam game | Selesai |
| F12 | Putaran pertama tanpa aksi: pemain hanya melempar dadu dan berjalan sampai melewati START satu kali | Selesai |
| F13 | Desain Tegel di layar utama dan menu | Selesai |
| F14 | Desain Tegel di layar lelang, tawar, jual petak, permainan baru, dan pemenang | Selesai |

Diperbaiki juga saat pengerjaan: dalam mode Pemain 1 melawan bot, lelang yang dimulai manusia dulu menampilkan tombol tawar untuk bot. Sekarang bot menawar sendiri.

## 7. Kriteria selesai

Diuji pada 1 Januari 2027 di browser komputer.

| ID | Kriteria | Hasil |
|---|---|---|
| K1 | Jumlah uang semua pemain ditambah kas bank selalu tetap | Lulus |
| K2 | Uang pemain dan kas bank tidak pernah minus | Lulus |
| K3 | Jumlah bangunan di papan ditambah sisa kuota selalu tetap | Lulus |
| K4 | Setiap pertandingan menghasilkan pemenang, di kedua mode, untuk 2 sampai 8 pemain | Lulus |
| K5 | Dengan 6 pemain, gaji dibayar penuh saat kas bank 6.000 dan tidak dibayar saat kas 5.999 | Lulus |
| K6 | **Lewati** tidak pernah memulai lelang | Lulus |
| K7 | Tawaran selalu 2 kali nilai aset petak, dan penolakan tidak mengubah uang atau pemilik | Lulus |
| K8 | Pemain dengan uang kurang bisa memilih petak yang dijual, dan petak itu kembali kosong | Lulus |
| K9 | Petak yang tidak mampu dibeli bank berpindah ke penagih | Lulus |
| K10 | Game yang ditutup saat lelang, tawaran, atau penjualan petak bisa dilanjutkan tanpa salah hitung | Lulus |
| K11 | Papan dan tombol giliran muat di tablet (768x1024 dan 1024x768) dan laptop (1366x768) | Lulus dalam simulasi layar, belum di tablet asli |
| K12 | Aturan tetap jalan tanpa internet | Lulus |
| K13 | Satu pertandingan penuh dimainkan oleh minimal 2 orang, termasuk lelang, tawar, dan jual petak | Belum diuji, perlu dimainkan Haamid |
| K14 | Selama putaran pertama, uang pemain tidak berubah, dan ia tidak bisa mendapat petak, kartu, atau masuk penjara | Lulus |
| K15 | Dengan 2 sampai 8 pemain, tidak ada tulisan atau tombol yang menutupi petak, terpotong, atau keluar layar | Lulus dalam simulasi layar, belum di tablet asli |

### Rincian uji

- 3.300 pertandingan antarbot dimainkan otomatis untuk 2 sampai 8 pemain. Semuanya punya pemenang, tanpa uang minus atau salah hitung.
- Dari jumlah itu, 840 pertandingan memakai aturan terakhir (F12). 500 pertandingan sebelum F12 sengaja memakai kas bank kecil atau kosong.
- Setiap petak dicoba oleh pemain di putaran pertama, baik petak kosong maupun milik lawan. Tidak ada yang berubah.
- 35 pemeriksaan aturan satu per satu, termasuk batas gaji 6.000 dan 5.999, tawar, jual petak, dan nama dengan tanda khusus.
- Halaman dimuat ulang saat lelang, tawaran, dan penjualan petak. Lelang yang terputus kembali ke pilihan Beli, Lelang, atau Lewati.
- Setelah desain Tegel dipasang, pemeriksaan aturan diulang dan lulus, ditambah 280 pertandingan antarbot. Tata letak diperiksa pada 70 keadaan di tiap ukuran layar: 1024x768, 768x1024, dan 1366x650 (ruang yang tersisa di browser laptop 1366x768). Layar lelang, tawar, jual petak, permainan baru, dan pemenang diperiksa pada 62 keadaan di ukuran yang sama, ditambah 1180x740.
- Dengan kas bank bawaan, petak tidak pernah sampai diserahkan ke penagih dalam uji ini. Aturan itu hanya terpakai saat kas bank sangat kecil.

Lama pertandingan antarbot dengan angka bawaan dan aturan F12 (60 pertandingan per baris dan mode):

| Pemain | Target Kekayaan: nilai tengah (terlama) | Bertahan Terakhir: nilai tengah (terlama) |
|---|---|---|
| 2 | 15 (25) putaran | 15 (24) putaran |
| 3 | 19 (24) putaran | 18 (25) putaran |
| 4 | 22 (30) putaran | 12 (18) putaran |
| 5 | 25 (37) putaran | 18 (26) putaran |
| 6 | 28 (38) putaran | 22 (29) putaran |
| 7 | 29 (74) putaran | 26 (49) putaran |
| 8 | 34 (113) putaran | 31 (82) putaran |

## 8. Keputusan Haamid

| Topik | Keputusan |
|---|---|
| Kas bank | Bisa habis |
| Syarat gaji START | Kas cukup untuk gaji semua pemain yang belum bangkrut |
| Bank tidak mampu membeli petak | Petak diserahkan ke penagih |
| Nilai tawaran | Tepat 2 kali nilai aset petak |
| Mulai boleh beraktivitas | Setelah mengelilingi papan satu kali |
| Sewa saat menawar | Dibayar dulu |
| Jual bangunan bebas | Dihapus |
| Pemain yang memulai lelang | Tidak ikut menawar |
| Harga, biaya bangunan, dan kartu | Memakai yang sudah ada |
| Bangun +2 | Boleh melewati bangun merata |
| Bertahan Terakhir untuk 2 dan 3 pemain | Sama dengan Target Kekayaan |
| Penjara dan Keliling Kota | Seperti yang sudah ada |
| Bot | Tetap ada |
| Desain | Tegel, dengan motif lantai merah hijau dan huruf pilihan B |

## 9. Asumsi yang dipakai

Haamid menyetujui pengerjaan dengan asumsi ini. Semuanya sudah dipakai di game dan masih bisa diubah.

| ID | Asumsi |
|---|---|
| A1 | Jika gaji seorang pemain lebih besar dari 1.000 karena kursus atau event, kas bank juga harus cukup untuk gajinya |
| A2 | Jika kas bank kurang, kartu uang dan kemenangan kasino dibayar sebesar sisa kas |
| A3 | Jika nilai petak yang diserahkan lebih besar dari sisa tagihan, kelebihannya tidak dikembalikan |
| A4 | Bot menerima tawaran, kecuali jika tawaran itu membuat penawar menguasai satu grup penuh |
| A5 | Bot yang uangnya kurang menjual petak termurah yang cukup untuk menutup tagihan |
| A6 | Permainan lama yang masih tersimpan tidak dilanjutkan, karena aturannya berbeda |
