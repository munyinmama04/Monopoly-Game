# PRD: Monopoli Segi Enam

Terakhir diperbarui: 2 Januari 2027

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
- Tetap satu file, `index.html`, yang bisa dibuka langsung di browser, tanpa server dan akun. GitHub Pages membuka file yang sama.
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

- Urutan main diundi dengan dadu, dari hasil tertinggi ke terendah. Tidak ada peran pemain.
- Pemain pertama mulai dengan uang 1.500. Tiap urutan berikutnya mendapat tambahan 50: 1.550, 1.600, dan seterusnya. Tambahan ini mengimbangi keuntungan jalan lebih dulu.
- Kas awal bank adalah 5.000 per pemain. Kas ini bisa habis, tetapi tidak bisa minus.

### Gaji START

- Pemain yang melewati atau berhenti di START menerima gaji 1.000 **penuh, atau tidak sama sekali**.
- Gaji dibayar hanya jika kas bank minimal 1.000 x jumlah pemain yang belum bangkrut. Contoh: dengan 6 pemain, kas minimal 6.000.
- Jika kas kurang dari itu, pemain tidak mendapat gaji. Wajar jika sebagian pemain lebih sering menerima gaji daripada yang lain.
- Gaji tidak dibayar saat pemain melewati atau berhenti di START dengan **Keliling Kota**.
- Di mode Bertahan Terakhir, gaji berhenti setelah putaran 10.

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
- Tawaran mulai dari 80% harga dan naik 50 setiap kali. Pemain yang mundur tidak bisa ikut lagi.
- Pemenang membayar harga akhirnya. Pemain yang memulai lelang mendapat komisi 25% dari harga itu, dan sisanya masuk ke bank.
- Jika tidak ada penawar, petak tetap tanpa pemilik dan tidak ada komisi.

### Berhenti di petak milik pemain lain

1. Pemain membayar sewa ke pemilik.
2. Setelah itu, jika uangnya cukup, pemain boleh menekan **Tawar** untuk membeli petak itu, atau **Lewati**.
3. Nilai tawaran selalu tepat **2 kali nilai aset petak**.
4. Pemilik memilih **Terima** atau **Tolak**.
5. Jika diterima, uang tawaran masuk ke pemilik lama, dan petak pindah ke penawar beserta bangunannya. Sewa yang sudah dibayar tidak kembali.
6. Jika ditolak, tidak ada yang berubah. Pemain hanya bisa menawar satu kali setiap berhenti di petak itu.

Aturan ini berlaku untuk tanah, utilitas, dan transport.

### Besar sewa

- **Tanah:** 50% dari nilai aset petak. Jika pemilik menguasai seluruh grup, sewanya 2 kali lipat di semua tingkat bangunan. Contoh: Menteng dengan Rumah bernilai 330, jadi sewanya 165, atau 330 jika grupnya lengkap.
- **Transport:** 80 jika pemiliknya punya 1, atau 220 jika punya 2.
- **Utilitas:** 70 jika pemiliknya punya 1, atau 200 jika punya 2.
- Di mode Bertahan Terakhir, semua sewa naik setelah putaran 10 (lihat bagian Menang).

### Bangunan

| Tingkat | Nama | Biaya naik ke tingkat ini | Kuota yang dipakai |
|---|---|---|---|
| 1 | Kost | Termasuk harga tanah | Tidak ada |
| 2 | Rumah | 1,2 x harga tanah | 1 balok |
| 3 | Apartemen | 1,3 x harga tanah | 1 balok |
| 4 | Hotel | 1,4 x harga tanah | 1 balok |
| 5 | Resort | 1,65 x harga tanah | 1 mahkota, dan 3 balok kembali |

- Kuota dipakai bersama oleh semua pemain: 12 balok dan 4 mahkota.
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
- **Kursus:** bayar 150, lalu gaji START pemain itu naik 200 secara permanen. Boleh diambil berkali-kali. Kursus tidak ditawarkan lagi setelah gaji berhenti di mode Bertahan Terakhir.
- **Keliling Kota:** bayar 100, lalu maju ke petak pilihan. Pemain tidak mendapat gaji jika melewati atau berhenti di START dengan cara ini. Aksi di petak tujuan tetap berlaku.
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

Cara menang dipilih saat membuat permainan baru.

**Target Kekayaan**

- Target = 3.000 + 1.000 x jumlah pemain. Jadi 5.000 untuk 2 pemain, sampai 11.000 untuk 8 pemain.
- Kekayaan semua pemain dicek setiap kali giliran selesai. Pemain yang mencapai target menang. Jika beberapa pemain mencapainya bersamaan, yang terkaya menang.
- Pemain terakhir yang belum bangkrut juga menang.

**Bertahan Terakhir**

- Tidak ada target kekayaan. Permainan selesai hanya saat tinggal satu pemain yang belum bangkrut.
- Mulai putaran 11, gaji START berhenti dan semua sewa naik 100% dari sewa normal setiap putaran: 2 kali lipat di putaran 11, 3 kali lipat di putaran 12, dan seterusnya.
- Aturan ini sama untuk 2 sampai 8 pemain.
- Pemain yang bangkrut harus menunggu sampai permainan selesai.

### Bot

- Mode permainan: semua manusia, Pemain 1 melawan bot, atau semua bot.
- Bot mengikuti semua aturan yang sama dengan pemain manusia.
- Bot yang tidak membeli petak kosong selalu memulai lelang.
- Bot menawar di lelang paling tinggi sebesar harga petak, dan hanya jika uangnya masih tersisa minimal 150.
- Bot memakai Keliling Kota untuk mengejar petak kosong di grup yang sudah ia mulai. Ia melewati START hanya jika petak itu melengkapi grupnya, atau jika gaji sudah berhenti.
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
- Di mode Bertahan Terakhir, tempat angka target menampilkan batas putaran gaji, lalu kenaikan sewa yang sedang berlaku.
- Motif merah hijau hanya dipakai di lantai peta. Panel tengah papan, Lelang, Tawaran, dan Uang kurang berwarna hijau tua polos.
- Kartu pemain berurutan: nama, uang, kekayaan, bilah target, lalu grup yang dimiliki. Di mode Bertahan Terakhir, bilah itu membandingkan kekayaan pemain dengan pemain terkaya. Label Bot berada di samping nama. Label Penjara, Bebas, dan Bangkrut berada di samping uang.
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
| F7 | Target Bertahan Terakhir untuk 3 pemain menjadi 6.000 | Diganti oleh F21 |
| F8 | Ajari bot aturan F3, F4, dan F5 | Selesai |
| F9 | Tombol untuk layar sentuh tablet minimal setinggi 44 piksel | Selesai |
| F10 | Nama pemain yang berisi tanda `"` atau `<` tampil benar | Selesai |
| F11 | Sesuaikan panduan **Aturan** di dalam game | Selesai |
| F12 | Putaran pertama tanpa aksi: pemain hanya melempar dadu dan berjalan sampai melewati START satu kali | Selesai |
| F13 | Desain Tegel di layar utama dan menu | Selesai |
| F14 | Desain Tegel di layar lelang, tawar, jual petak, permainan baru, dan pemenang | Selesai |
| F15 | Sewa tanah 50%, dan 2 kali lipat untuk grup lengkap di semua tingkat bangunan | Selesai |
| F16 | Kuota bangunan menjadi 12 balok dan 4 mahkota | Selesai |
| F17 | Keliling Kota tidak memberi gaji START | Selesai |
| F18 | Lelang mulai dari 80% harga, dengan komisi 25% untuk pemain yang memulainya | Selesai |
| F19 | Tambahan uang awal 50 untuk tiap urutan main | Selesai |
| F20 | Kas bank 5.000 per pemain | Selesai |
| F21 | Bertahan Terakhir tanpa target: gaji berhenti dan sewa naik setelah putaran 10 | Selesai |
| F22 | Ajari bot aturan F15 sampai F21 | Selesai |

Diperbaiki juga saat pengerjaan: dalam mode Pemain 1 melawan bot, lelang yang dimulai manusia dulu menampilkan tombol tawar untuk bot. Sekarang bot menawar sendiri.

## 7. Kriteria selesai

Diuji pada 1 dan 2 Januari 2027 di browser komputer. K1 sampai K5, K7, K11, K14, dan K15 diuji ulang setelah F15 sampai F22. K6, K8, dan K9 juga diuji ulang, tetapi dengan pemeriksaan yang memakai sewa 20% dan uang awal yang sama.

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
| K16 | Sewa, komisi lelang, uang awal, Keliling Kota, dan Bertahan Terakhir berjalan sesuai bagian 4 | Lulus |
| K17 | Pengaturan yang tersimpan dari versi lama memakai angka bawaan baru, tetapi angka yang pernah diubah pemain tetap | Lulus |

### Rincian uji

Uji pada 2 Januari 2027, dengan aturan F15 sampai F22:

- 28.000 pertandingan antarbot, 2.000 untuk tiap jumlah pemain di tiap mode. Semuanya punya pemenang. Jumlah uang dan kuota bangunan diperiksa di setiap langkah, dan tidak pernah salah.
- 32 pemeriksaan aturan baru dan 30 pemeriksaan aturan lama, satu per satu di browser.
- Setiap petak dicoba oleh pemain di putaran pertama. Tidak ada yang berubah.
- Tombol asli diklik secara acak di kedua mode. Permainan tidak macet.
- Tata letak papan diperiksa pada 70 keadaan di tiap mode, dan jendela pada 62 keadaan, di layar 1366x650, 768x1024, dan 1024x768.
- Petak tidak pernah sampai diserahkan ke penagih dalam uji ini. Aturan itu hanya terpakai saat kas bank sangat kecil.

Uji pada 1 Januari 2027, dengan aturan lama: 3.300 pertandingan antarbot, game tanpa internet, dan halaman yang dimuat ulang saat lelang, tawaran, dan penjualan petak.

Lama pertandingan antarbot dengan angka bawaan. "90%" berarti 9 dari 10 pertandingan selesai paling lambat di putaran itu:

| Pemain | Target Kekayaan: nilai tengah / 90% / terlama | Bertahan Terakhir: nilai tengah / 90% / terlama |
|---|---|---|
| 2 | 16 / 20 / 28 putaran | 21 / 29 / 54 putaran |
| 3 | 18 / 21 / 30 putaran | 23 / 30 / 44 putaran |
| 4 | 20 / 24 / 31 putaran | 24 / 31 / 50 putaran |
| 5 | 21 / 26 / 32 putaran | 25 / 32 / 51 putaran |
| 6 | 22 / 27 / 34 putaran | 26 / 34 / 49 putaran |
| 7 | 23 / 29 / 38 putaran | 27 / 35 / 52 putaran |
| 8 | 23 / 30 / 60 putaran | 28 / 36 / 57 putaran |

Angka ini berasal dari bot. Lamanya dalam menit dan keseruannya bagi pemain manusia belum diuji.

## 8. Keputusan Haamid

| Topik | Keputusan |
|---|---|
| Kas bank | 5.000 per pemain, dan bisa habis |
| Uang awal | 1.500, ditambah 50 untuk tiap urutan main berikutnya |
| Sewa tanah | 50% nilai aset, dan 2 kali lipat untuk grup lengkap di semua tingkat |
| Kuota bangunan | 12 balok dan 4 mahkota |
| Syarat gaji START | Kas cukup untuk gaji semua pemain yang belum bangkrut |
| Bank tidak mampu membeli petak | Petak diserahkan ke penagih |
| Nilai tawaran | Tepat 2 kali nilai aset petak |
| Mulai boleh beraktivitas | Setelah mengelilingi papan satu kali |
| Sewa saat menawar | Dibayar dulu |
| Jual bangunan bebas | Dihapus |
| Pemain yang memulai lelang | Tidak ikut menawar, tetapi mendapat komisi 25% |
| Tawaran awal lelang | 80% harga |
| Harga, biaya bangunan, dan kartu | Memakai yang sudah ada |
| Bangun +2 | Boleh melewati bangun merata |
| Bertahan Terakhir | Tanpa target. Gaji berhenti dan sewa naik setelah putaran 10 |
| Keliling Kota | Tanpa gaji START |
| Penjara | Seperti yang sudah ada |
| Bot | Tetap ada |
| Desain | Tegel, dengan motif lantai merah hijau dan huruf pilihan B |

## 9. Asumsi yang dipakai

Haamid menyetujui pengerjaan dengan asumsi A1 sampai A5. A6 sampai A8 ditambahkan pada 2 Januari 2027 dan belum dikonfirmasi Haamid. Semuanya sudah dipakai di game dan masih bisa diubah.

| ID | Asumsi |
|---|---|
| A1 | Jika gaji seorang pemain lebih besar dari 1.000 karena kursus atau event, kas bank juga harus cukup untuk gajinya |
| A2 | Jika kas bank kurang, kartu uang dan kemenangan kasino dibayar sebesar sisa kas |
| A3 | Jika nilai petak yang diserahkan lebih besar dari sisa tagihan, kelebihannya tidak dikembalikan |
| A4 | Bot menerima tawaran, kecuali jika tawaran itu membuat penawar menguasai satu grup penuh |
| A5 | Bot yang uangnya kurang menjual petak termurah yang cukup untuk menutup tagihan |
| A6 | Permainan yang tersimpan dari versi sebelum 2 Januari 2027 bisa dilanjutkan dengan aturan baru, tetapi uang, kas bank, dan kuota bangunannya tetap seperti saat disimpan |
| A7 | Komisi lelang diambil dari uang yang dibayar pemenang, jadi bank menerima 75% |
| A8 | Jika permainan yang sudah lewat putaran 10 diubah menjadi Bertahan Terakhir, gaji langsung berhenti dan sewa langsung naik sesuai putarannya |
