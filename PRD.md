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

Angka di bawah adalah nilai bawaan. Uang, persentase, kuota, dan nama bisa diubah di menu **Pengaturan**. Kartu Dana, kartu Peluang, dan jumlah sisi dadu tetap, jadi tidak ada di Pengaturan.

### Istilah

- **Nilai aset petak:** harga petak ditambah biaya semua bangunan di atasnya. Contoh: Kupang seharga 150 dengan Rumah (1,2 x 150 = 180) bernilai 330.
- **Kekayaan:** uang ditambah nilai aset semua petak yang dimiliki.
- **Penagih:** pihak yang harus dibayar, yaitu pemain lain atau bank.

### Persiapan

- Pemain 1 selalu jalan pertama, lalu Pemain 2, dan seterusnya. Para pemain menentukan sendiri siapa yang menjadi Pemain 1 dengan mengisi nama di Permainan Baru. Tidak ada peran pemain.
- Semua pemain mulai dengan uang yang sama: 2.000.
- Kas awal bank adalah 5.000 per pemain. Kas ini bisa habis, tetapi tidak bisa minus.

### Gaji START

- Pemain yang melewati atau berhenti di START menerima gaji 1.000 **penuh, atau tidak sama sekali**.
- Gaji dibayar hanya jika kas bank minimal 1.000 x jumlah pemain yang belum bangkrut. Contoh: dengan 6 pemain, kas minimal 6.000.
- Jika kas kurang dari itu, pemain tidak mendapat gaji. Wajar jika sebagian pemain lebih sering menerima gaji daripada yang lain.
- Gaji tidak dibayar saat pemain melewati atau berhenti di START dengan **Keliling Kota**.
- Nomor putaran tidak berpengaruh pada gaji. Gaji tetap dibayar di semua putaran, di kedua cara menang.

### Berhenti tepat di START

- Pemain boleh memilih satu kota miliknya untuk dinaikkan satu tingkat, atau melewatinya. Grupnya tidak harus lengkap, dan tingkat kota lain di grup itu tidak berpengaruh.
- Kenaikan ini gratis, tetapi kuota balok atau mahkota tetap berlaku.
- Aturan ini berlaku juga jika pemain sampai di START karena kartu atau Keliling Kota, tetapi tidak berlaku jika angka dadunya kembar.
- Jika tidak ada kota yang bisa dinaikkan, pilihan ini tidak muncul.

### Papan (48 petak)

| Jenis petak | Jumlah |
|---|---|
| Kota (tanah), terbagi dalam 12 grup | 30 |
| Utilitas | 2 |
| Transport | 2 |
| Dana | 3 |
| Peluang | 3 |
| Pajak | 2 |
| Sudut: START, Mengunjungi Penjara, Kasino, Masuk Penjara, Kursus, Keliling Kota | 6 |

Tiap petak kota memakai nama ibu kota provinsi. Urutannya dari biaya hidup termurah sampai termahal. Kota pertama berharga 150, dan tiap kota berikutnya lebih mahal 30. Grup hanya memakai huruf, dari A sampai L.

| Grup | Kota dan harganya |
|---|---|
| A | Kupang 150, Mamuju 180 |
| B | Palembang 210, Gorontalo 240, Mataram 270 |
| C | Semarang 300, Palu 330 |
| D | Surabaya 360, Medan 390, Kendari 420 |
| E | Banda Aceh 450, Makassar 480 |
| F | Bengkulu 510, Manado 540, Jambi 570 |
| G | Padang 600, Pontianak 630 |
| H | Banjarbaru 660, Bandung 690, Pekanbaru 720 |
| I | Ambon 750, Serang 780 |
| J | Sofifi 810, Yogyakarta 840, Manokwari 870 |
| K | Denpasar 900, Jayapura 930 |
| L | Merauke 960, Samarinda 990, Jakarta 1.020 |

Urutan biaya hidup memakai angka Kebutuhan Hidup Layak (KHL) 2025 dari Kementerian Ketenagakerjaan. Angka itu dihitung per provinsi, bukan per kota. Papan hanya punya 30 petak kota, jadi 8 dari 38 ibu kota tidak dipakai:

- Bandar Lampung, Palangka Raya, Pangkalpinang, Tanjung Selor, dan Tanjungpinang, karena namanya tidak muat utuh di petak.
- Sorong, Nabire, dan Wamena, karena KHL-nya sama persis dengan kota Papua lain yang sudah dipakai.

Harga utilitas: PLTS Surya 280 dan PLTU Bara 370. Harga transport: Stasiun 310 dan Tol Lingkar 400.

### Giliran

1. Sebelum melempar dadu, pemain boleh membangun.
2. Pemain melempar 2 dadu bersisi 8 dan maju sesuai jumlahnya.
3. Pemain menyelesaikan aksi di petak tujuan.
4. Angka kembar memberi satu lemparan tambahan. Kembar 3 kali berturut-turut berarti masuk penjara.

### Angka kembar

- Petak tujuan tidak berpengaruh apa pun. Pemain tidak bisa membeli, memulai lelang, menawar, atau membangun, dan tidak membayar sewa, pajak, atau kartu. Ia juga tidak mengambil kartu dan tidak masuk penjara walau berhenti di Masuk Penjara.
- Gaji START tetap dibayar.
- Pemain baru boleh membangun lagi setelah lemparan berikutnya tidak kembar, atau di giliran berikutnya.
- Aturan ini berlaku juga untuk angka kembar yang mengeluarkan pemain dari penjara.
- Kembar 3 kali berturut-turut tetap berarti masuk penjara.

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
| **Lelang** | Petak kota dilelang kepada pemain lain. Tombol ini tidak ada di petak utilitas dan transport. |
| **Lewati** | Tidak terjadi apa-apa. Petak tetap tanpa pemilik dan tidak ada yang boleh menawar. |

Aturan lelang:

- Hanya petak kota yang bisa dilelang. Utilitas (perusahaan) dan transport hanya bisa dibeli atau dilewati.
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

- **Tanah:** 50% dari nilai aset petak. Jika pemilik menguasai seluruh grup, sewanya 2 kali lipat di semua tingkat bangunan. Contoh: Kupang dengan Rumah bernilai 330, jadi sewanya 165, atau 330 jika grupnya lengkap.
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

- Kuota dipakai bersama oleh semua pemain: 40 balok dan 15 mahkota.
- Kecuali saat berhenti tepat di START, pemain harus memiliki seluruh grup, dan petak yang dinaikkan harus yang tingkatnya paling rendah di grup itu.
- **Bangun +2** menaikkan satu petak dua tingkat sekaligus, paling tinggi sampai Hotel. Selisih tingkat dalam grup boleh menjadi 2. Ini disengaja supaya balok cepat habis dan permainan cepat selesai.
- Pemain yang berhenti di petaknya sendiri boleh membangun di sana. Setelah itu gilirannya selesai.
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

Ada 20 kartu Dana dan 20 kartu Peluang, dan isinya tetap. Enam belas kartu di tiap tumpukan mengikuti daftar kartu Monopoly klasik yang diberikan Haamid. Empat sisanya khusus untuk game ini: di Dana nomor 17 sampai 20, di Peluang nomor 17 sampai 20.

Nominal kartu klasik dikalikan 2,5, karena harga kota di game ini juga sekitar 2,5 kali harga aslinya, lalu dibulatkan ke kelipatan 50. Satu kartu sengaja lebih rendah: bayaran Ketua Dewan, supaya tidak terlalu berat dengan 8 pemain.

**Kartu Dana**

| No | Isi kartu |
|---|---|
| 1 | Maju ke START |
| 2 | Bank salah hitung. Terima 500 |
| 3 | Biaya dokter. Bayar 150 |
| 4 | Hasil jual saham. Terima 150 |
| 5 | Kartu Bebas dari Penjara |
| 6 | Masuk Penjara |
| 7 | Tabungan liburan cair. Terima 250 |
| 8 | Pengembalian pajak. Terima 50 |
| 9 | Kamu ulang tahun. Terima 50 dari tiap pemain |
| 10 | Asuransi jiwa cair. Terima 250 |
| 11 | Biaya rumah sakit. Bayar 250 |
| 12 | Biaya sekolah. Bayar 150 |
| 13 | Honor konsultan. Terima 50 |
| 14 | Perbaikan jalan. Bayar 100 tiap balok dan 300 tiap mahkota |
| 15 | Juara dua kontes kecantikan. Terima 50 |
| 16 | Kamu mendapat warisan. Terima 250 |
| 17 | Kamu menang arisan. Terima 100 dari tiap pemain |
| 18 | Juara lomba 17 Agustus. Terima 100 |
| 19 | Servis kendaraan. Bayar 100 |
| 20 | Iuran kebersihan. Bayar 50 |

**Kartu Peluang**

| No | Isi kartu |
|---|---|
| 1 | Maju ke START |
| 2 | Maju ke Bandung |
| 3 | Maju ke Bengkulu |
| 4 | Maju ke perusahaan terdekat. Jika milik lawan, bayar sewa 2x |
| 5 | Maju ke transportasi terdekat. Jika milik lawan, bayar sewa 2x |
| 6 | Maju ke transportasi terdekat. Jika milik lawan, bayar sewa 2x |
| 7 | Bank membagi dividen. Terima 150 |
| 8 | Kartu Bebas dari Penjara |
| 9 | Mundur 3 petak |
| 10 | Masuk Penjara |
| 11 | Renovasi semua bangunan. Bayar 50 tiap balok dan 250 tiap mahkota |
| 12 | Denda mengebut. Bayar 50 |
| 13 | Maju ke Stasiun |
| 14 | Maju ke Jakarta |
| 15 | Kamu terpilih jadi Ketua Dewan. Bayar 100 ke tiap pemain |
| 16 | Pinjaman bangunanmu cair. Terima 400 |
| 17 | Maju ke Kasino |
| 18 | Maju ke Kursus |
| 19 | Maju ke Keliling Kota |
| 20 | Menang teka-teki silang. Terima 250 |

Cara membaca kartu:

- "Maju ke" selalu berjalan maju. Jika melewati atau berhenti di START, pemain mendapat gaji. Aksi di petak tujuan tetap berlaku.
- "Tiap pemain" berarti semua pemain lain yang belum bangkrut dan sudah melewati putaran pertama. Pemain lain yang uangnya kurang membayar semampunya.
- Kartu perusahaan terdekat dan transportasi terdekat: jika petaknya milik lawan, sewanya 2 kali sewa biasa. Event dan kenaikan sewa Bertahan Terakhir ikut berlaku. Jika petaknya tanpa pemilik, pemain boleh membelinya.
- Biaya perbaikan dihitung dari bangunan milik pemain: Rumah 1 balok, Apartemen 2 balok, Hotel 3 balok, dan Resort 1 mahkota.

### Petak khusus

- **Pajak:** bayar 12% dari nilai aset semua petak yang dimiliki.
- **Kasino:** taruhan 200 dengan satu dadu. Angka 5 sampai 8 menang 200, selain itu kalah 200.
- **Kursus:** bayar 150, lalu gaji START pemain itu naik 200 secara permanen. Boleh diambil berkali-kali.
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
- Mulai putaran 11, semua sewa naik 100% dari sewa normal setiap putaran: 2 kali lipat di putaran 11, 3 kali lipat di putaran 12, dan seterusnya. Gaji START tetap dibayar seperti biasa.
- Aturan ini sama untuk 2 sampai 8 pemain.
- Pemain yang bangkrut harus menunggu sampai permainan selesai.

### Bot

- Mode permainan: semua manusia, Pemain 1 melawan bot, atau semua bot.
- Bot mengikuti semua aturan yang sama dengan pemain manusia.
- Bot yang tidak membeli petak kota kosong selalu memulai lelang. Utilitas dan transport ia lewati.
- Bot menawar di lelang paling tinggi sebesar harga petak, dan hanya jika uangnya masih tersisa minimal 150.
- Bot memakai Keliling Kota untuk mengejar petak kosong di grup yang sudah ia mulai. Ia melewati START hanya jika petak itu melengkapi grupnya.
- Bot menawar petak lawan hanya jika sudah punya petak lain di grup itu dan uangnya masih tersisa minimal 500 setelah membayar.

## 5. Fitur pendukung

- Pengaturan nama pemain, angka aturan, dan nama petak.
- Ukuran peta 50% sampai 300% dengan penggeser di kiri papan. Ukuran awalnya 100%, dan menekan angka persen mengembalikannya ke 100%.
- Tiga kecepatan (Santai, Normal, Cepat) dengan satu tekan di kanan papan. Kecepatan berlaku untuk langkah pion, dadu, dan jeda bot.
- Tema gelap dan terang, suara, dan pilihan Ikuti Pion ada di tombol menu. Dua gaya papan ada di Pengaturan.
- Pengaturan dibagi menjadi lima tab: Uang, Kota, Aturan, Nama, dan Tampilan. Tombol Simpan menyimpan semua tab sekaligus. Setelah itu Pengaturan tetap terbuka di tab yang sama, dan pemberitahuan "Pengaturan tersimpan" muncul selama 4 detik.
- Di Pengaturan, harga kota diatur dengan dua angka: harga kota pertama dan kenaikannya. Nama 30 kota bisa diubah satu per satu, dan harga tiap kota tampil di atas namanya.
- Sebelum permainan yang sedang berjalan dihapus oleh Mulai Baru, game bertanya dulu.
- Simpan otomatis. Lemparan dadu tidak bisa diulang dengan menutup game.
- Riwayat kejadian di tombol menu, serta grafik dan statistik di akhir permainan. Riwayat tidak tampil di layar utama.

### Tampilan

Gaya yang dipilih Haamid adalah **Tegel**, seperti lantai tegel kunci. Gambar contohnya ada di folder `desain`.

- Papan memenuhi layar, dan motif bunga merah hijau mengisi bagian tengahnya.
- Pemain duduk di empat sudut layar, paling banyak dua orang per sudut. Sudut pemain yang sedang giliran menyala dengan warnanya.
- Panel di tengah hanya menampilkan satu keputusan, alasannya, dan tombolnya.
- Petak memakai nama lengkap, tanpa kode. Nama yang terlalu panjang dipotong dengan tanda titik tiga.
- Setiap petak sudut punya warna sendiri. Setiap ikon petak sudut dan petak khusus punya warna gradasi sendiri.
- Bangunan memakai warna pemiliknya. Petak yang dimiliki juga menampilkan nomor pemainnya, supaya pemilik tidak hanya dikenali dari warna.
- Jendela (Menu, Pengaturan, Permainan Baru, Aturan Main, Pemenang) berwarna hijau tua dengan bunga samar, supaya berbeda dari layar utama yang merah marun. Ukurannya sekitar 90% dari versi 1 Januari 2027. Tinggi Pengaturan dan Aturan Main paling besar 80% layar, dan Pengaturan lebih sempit dari jendela lain.
- Permainan Baru, Pengaturan, dan Aturan Main punya tombol Kembali di kiri atas untuk kembali ke Menu. Tombol Esc dan klik di luar jendela bekerja sama seperti Kembali. Tombol X di kanan atas ketiga jendela itu dan Menu langsung kembali ke papan. Jika ada perubahan di Pengaturan yang belum disimpan, game bertanya dulu sebelum membuangnya.
- Saat sebuah jendela terbuka, tombol di belakangnya tidak bisa dipakai, termasuk dengan keyboard.
- Motif bunga di latar dan jendela sangat samar (opacity sekitar 15%) dan lebih besar dari bunga lantai, supaya peta tetap menonjol.
- Kartu pemain transparan dan tanpa motif, sehingga peta di belakangnya terlihat samar. Di tema terang, kartu pemain yang sedang giliran tidak transparan supaya tulisannya terbaca.
- Saat peta diperbesar, semua petak bisa digeser sampai keluar dari bawah kartu pemain. Panel tengah mengecil, dan peta mengikuti pion ke tempat yang tidak tertutup.
- Di mode Bertahan Terakhir, tempat angka target menampilkan putaran mulai naiknya sewa, lalu kenaikan sewa yang sedang berlaku.
- Motif merah hijau hanya dipakai di lantai peta. Panel tengah papan, Lelang, Tawaran, dan Uang kurang berwarna hijau tua polos.
- Kartu pemain berurutan: nama, uang, kekayaan, bilah target, lalu grup yang dimiliki. Di mode Bertahan Terakhir, bilah itu membandingkan kekayaan pemain dengan pemain terkaya. Label Bot berada di samping nama. Label Penjara, Bebas, dan Bangkrut berada di samping uang. Jika satu sudut diisi dua pemain (5 sampai 8 pemain), bilah dan grup pindah ke samping uang, dan label itu pindah ke samping nama. Di tablet tegak, bilah dan grup tetap di bawah uang karena kartunya sempit tetapi tinggi. Di tablet mendatar, label Bot disembunyikan selama label lain tampil.
- Huruf, tombol, dan lebar semua jendela mengikuti ukuran layar. Di layar mendatar, Menu dan Aturan Main memakai dua kolom. Di tablet tegak, keduanya memakai satu kolom.
- Menyentuh petak membuka sertifikatnya di tengah, termasuk tombol **Bangun**.
- Lelang, tawaran, dan jual petak muncul di tengah papan tanpa menggelapkan layar. Sudut pemain yang harus menjawab menyala.
- Saat uang kurang, petak yang bisa dijual tampil sebagai gambar petaknya beserta harganya.
- Dadu berbentuk segi delapan tiga dimensi. Dadu berputar saat dilempar, lalu berhenti dengan angka hasilnya menghadap pemain. Jika perangkat diatur untuk mengurangi gerakan, hasilnya langsung tampil.
- Layar utama memadukan gambar datar dan benda tiga dimensi:
  - Papan miring 25 derajat, seperti dilihat dari depan meja. Petak di sisi jauh lebih kecil daripada petak di sisi dekat. Kedua gaya papan dan semua ukuran peta memakai kemiringan yang sama.
  - Nama, harga, ikon, bangunan, dan pion berdiri tegak menghadap pemain, supaya tetap mudah dibaca. Di gaya klasik, nama dan harga mengikuti arah petaknya.
  - Pion yang lebih dekat menutupi pion di belakangnya.
  - Petak, panel tengah, dan tombol punya sisi samping, sehingga terlihat tebal. Tombol turun saat ditekan.
  - Pion berbentuk pion kayu bulat dan melompat dari petak ke petak.
  - Bangunan punya dinding samping dan atap. Bangunan baru jatuh dari atas ke petaknya.
  - Kartu Dana dan Peluang terbang dari petaknya dengan sisi belakang di depan, lalu berbalik.
  - Setiap perubahan uang mengirim koin berputar dari pembayar ke penerima, termasuk dari dan ke kas bank.
- Jika perangkat diatur untuk mengurangi gerakan, koin, bangunan jatuh, dan kartu berbalik tidak dimainkan.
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
| F16 | Kuota bangunan menjadi 12 balok dan 4 mahkota | Diganti oleh F24 |
| F17 | Keliling Kota tidak memberi gaji START | Selesai |
| F18 | Lelang mulai dari 80% harga, dengan komisi 25% untuk pemain yang memulainya | Selesai |
| F19 | Tambahan uang awal 50 untuk tiap urutan main | Dihapus oleh F25 |
| F20 | Kas bank 5.000 per pemain | Selesai |
| F21 | Bertahan Terakhir tanpa target: gaji berhenti dan sewa naik setelah putaran 10 | Selesai, bagian gaji diganti oleh F43 |
| F22 | Ajari bot aturan F15 sampai F21 | Selesai |
| F23 | Petak kota memakai ibu kota provinsi dengan harga naik 30 per petak, grup memakai huruf, dan Pengaturan disesuaikan | Selesai |
| F24 | Kuota bangunan menjadi 24 balok dan 8 mahkota | Diganti oleh F40 |
| F25 | Uang awal semua pemain sama | Selesai |
| F26 | Penggeser ukuran peta 50% sampai 300% dan tombol kecepatan di layar utama | Selesai |
| F27 | Kartu pemain transparan tanpa motif, dan semua petak bisa digeser keluar dari bawah kartu | Selesai |
| F28 | Jendela berwarna hijau dan lebih kecil | Selesai |
| F29 | Tombol Kembali ke Menu, dan jendela Pengaturan yang lebih kecil | Selesai |
| F30 | Giliran selalu mulai dari Pemain 1, tanpa undian | Selesai |
| F31 | Pertanyaan sebelum permainan dihapus, dan sebelum perubahan Pengaturan dibuang | Selesai |
| F32 | Nomor pemilik di petak, dan lima warna pemain digeser supaya lebih berbeda dari warna grup | Selesai |
| F33 | Nama kartu menjadi Dana dan Peluang, dan tulisan petak lebih besar | Selesai |
| F34 | Pengaturan dibagi menjadi beberapa tab | Selesai |
| F35 | Tombol Batal, Tutup, dan Mengerti dihapus dari Pengaturan, Permainan Baru, dan Aturan Main | Selesai |
| F36 | Kartu pemain yang sedang giliran lebih jelas di tema terang | Selesai |
| F37 | Tombol di belakang jendela tidak bisa dipakai, dan semua isian Pengaturan punya nama untuk pembaca layar | Selesai |
| F38 | Bilah target dan grup yang dimiliki tampil juga saat 5 sampai 8 pemain, di samping uang | Selesai |
| F39 | Pengaturan tetap terbuka setelah disimpan, dengan pemberitahuan, dan tombol X untuk langsung kembali ke papan | Selesai |
| F40 | Uang awal 2.000, kuota 40 balok dan 15 mahkota | Selesai |
| F41 | Utilitas dan transport tidak bisa dilelang | Selesai |
| F42 | 20 kartu Dana dan 20 kartu Peluang yang tetap, tanpa pengaturan kartu | Selesai |
| F43 | Gaji START tidak lagi dipengaruhi putaran | Selesai |
| F44 | Dadu tetap bersisi 8, dengan bentuk dan animasi tiga dimensi | Selesai |
| F45 | Isi kartu mengikuti daftar Monopoly klasik, dengan nominal yang disesuaikan | Selesai |
| F46 | Petak tujuan tidak berpengaruh jika angka dadu kembar | Selesai |
| F47 | Berhenti tepat di START: boleh menaikkan satu kota tanpa bayar | Selesai |
| F48 | Riwayat tidak tampil di layar utama | Selesai |
| F49 | Petak, pion, bangunan, kartu, koin, dan tombol berbentuk tiga dimensi | Selesai |
| F50 | Papan miring seperti dilihat dari depan meja | Selesai |

Diperbaiki juga saat pengerjaan: dalam mode Pemain 1 melawan bot, lelang yang dimulai manusia dulu menampilkan tombol tawar untuk bot. Sekarang bot menawar sendiri.

## 7. Kriteria selesai

Diuji pada 1 dan 2 Januari 2027 di browser komputer. K1 sampai K5, K7, K11, K14, dan K15 diuji ulang setelah F15 sampai F28. K6, K8, dan K9 juga diuji ulang, tetapi dengan pemeriksaan yang memakai sewa 20%.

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
| K18 | Pada ukuran peta 125% sampai 300%, setiap petak bisa digeser ke tempat yang tidak tertutup. Pada 50% sampai 90%, panel tengah tidak menutupi petak | Lulus dalam simulasi layar, belum di tablet asli |
| K19 | Permainan yang sedang berjalan dan perubahan Pengaturan tidak pernah hilang tanpa pertanyaan saat memakai Mulai Baru, Kembali, X, Esc, atau klik di luar jendela | Lulus |
| K20 | Setiap kartu melakukan tepat apa yang tertulis, jumlah uang tetap sama, dan tulisannya muat di layar | Lulus |
| K21 | Angka di sisi depan dadu selalu sama dengan hasil lemparan | Lulus |
| K22 | Dengan angka kembar, uang, pemilik petak, dan kartu tidak berubah di semua 48 petak, selain gaji START | Lulus |
| K23 | Di START hanya satu kota sendiri yang bisa naik satu tingkat, tanpa bayar dan dengan kuota yang benar | Lulus |

### Rincian uji

Uji pada 2 Januari 2027, setelah F48 sampai F50:

- Semua pemeriksaan aturan diulang, ditambah 4.200 pertandingan antarbot. Tidak ada yang gagal atau macet.
- Di papan miring, sentuhan di tengah setiap petak mengenai petak yang benar di kedua gaya papan, dan pion mendarat di tempatnya.
- Tata letak papan dan kartu diperiksa di 7 ukuran layar, jendela di 7 ukuran, dan ukuran peta di 3 ukuran. Tidak ada yang terpotong.
- Gerakan kartu, koin, dan bangunan diperiksa lewat gambar di beberapa saat. Kelancarannya di tablet asli belum diuji.

Uji pada 2 Januari 2027, setelah F40 sampai F47:

- 28.000 pertandingan antarbot, 2.000 untuk tiap jumlah pemain di tiap mode. Semuanya punya pemenang, dan jumlah uang serta kuota tidak pernah salah.
- 222 pemeriksaan baru untuk 40 kartu, lelang, dadu, angka kembar, START, dan pengaturan lama, serta semua pemeriksaan aturan sebelumnya yang disesuaikan dengan aturan baru.
- Tata letak papan, jendela, kartu, dan ukuran peta diperiksa ulang di 3 sampai 7 ukuran layar. Tidak ada yang terpotong atau menutupi petak.

Uji pada 2 Januari 2027, dengan aturan F15 sampai F28:

- 28.000 pertandingan antarbot, 2.000 untuk tiap jumlah pemain di tiap mode. Semuanya punya pemenang. Jumlah uang dan kuota bangunan diperiksa di setiap langkah, dan tidak pernah salah.
- 47 pemeriksaan aturan baru dan 30 pemeriksaan aturan lama, satu per satu di browser.
- Setelah F31 sampai F37: 39 pemeriksaan untuk perubahan itu dan F39, semua pemeriksaan aturan di atas, dan 6.000 pertandingan antarbot. Tidak ada yang gagal atau macet.
- Setiap petak dicoba oleh pemain di putaran pertama. Tidak ada yang berubah.
- Tombol asli diklik secara acak di kedua mode. Permainan tidak macet.
- Tata letak papan diperiksa pada 70 keadaan di tiap mode, dan jendela pada 62 keadaan, di layar 1366x650, 768x1024, 1024x768, dan 820x1180. Jendela diperiksa juga di layar 1847x1041.
- Ukuran peta diperiksa pada 264 keadaan di layar 1366x650, 1024x768, 768x1024, dan 1847x1043.
- Kenaikan harga 25, 30, dan 50 dibandingkan lewat simulasi. Kenaikan 50 membuat bangunan yang berdiri jauh lebih sedikit, sedangkan 25 dan 30 hampir sama.
- Petak tidak pernah sampai diserahkan ke penagih dalam uji ini. Aturan itu hanya terpakai saat kas bank sangat kecil.

Uji pada 1 Januari 2027, dengan aturan lama: 3.300 pertandingan antarbot, game tanpa internet, dan halaman yang dimuat ulang saat lelang, tawaran, dan penjualan petak.

Lama pertandingan antarbot dengan angka bawaan. "90%" berarti 9 dari 10 pertandingan selesai paling lambat di putaran itu:

| Pemain | Target Kekayaan: nilai tengah / 90% / terlama | Bertahan Terakhir: nilai tengah / 90% / terlama |
|---|---|---|
| 2 | 14 / 17 / 25 putaran | 24 / 33 / 54 putaran |
| 3 | 15 / 19 / 25 putaran | 27 / 37 / 64 putaran |
| 4 | 17 / 21 / 29 putaran | 29 / 38 / 55 putaran |
| 5 | 18 / 22 / 29 putaran | 31 / 40 / 61 putaran |
| 6 | 20 / 24 / 34 putaran | 32 / 42 / 64 putaran |
| 7 | 21 / 26 / 33 putaran | 34 / 44 / 70 putaran |
| 8 | 21 / 26 / 35 putaran | 35 / 47 / 76 putaran |

Angka ini berasal dari bot. Lamanya dalam menit dan keseruannya bagi pemain manusia belum diuji.

## 8. Keputusan Haamid

| Topik | Keputusan |
|---|---|
| Kas bank | 5.000 per pemain, dan bisa habis |
| Uang awal | 2.000, sama untuk semua pemain |
| Petak kota | Ibu kota provinsi, dari biaya hidup termurah sampai Jakarta. Grup memakai huruf |
| Harga kota | Mulai 150. Haamid menyebut kenaikan 30, dengan 25 dan 50 sebagai pilihan lain |
| Sewa tanah | 50% nilai aset, dan 2 kali lipat untuk grup lengkap di semua tingkat |
| Kuota bangunan | 40 balok dan 15 mahkota |
| Syarat gaji START | Kas cukup untuk gaji semua pemain yang belum bangkrut |
| Bank tidak mampu membeli petak | Petak diserahkan ke penagih |
| Nilai tawaran | Tepat 2 kali nilai aset petak |
| Mulai boleh beraktivitas | Setelah mengelilingi papan satu kali |
| Sewa saat menawar | Dibayar dulu |
| Jual bangunan bebas | Dihapus |
| Lelang utilitas dan transport | Tidak boleh |
| Pemain yang memulai lelang | Tidak ikut menawar, tetapi mendapat komisi 25% |
| Tawaran awal lelang | 80% harga |
| Harga utilitas dan transport, dan biaya bangunan | Memakai yang sudah ada |
| Kartu | 20 Dana dan 20 Peluang dari daftar Monopoly klasik, tidak bisa diatur |
| Angka kembar | Tidak boleh membeli atau menawar, dan tidak kena denda |
| Berhenti tepat di START | Boleh memilih satu kota untuk dinaikkan tanpa bayar |
| Dadu | Selalu bersisi 8, berbentuk tiga dimensi |
| Bangun +2 | Boleh melewati bangun merata |
| Bertahan Terakhir | Tanpa target. Sewa naik setelah putaran 10 |
| Pengaruh putaran pada gaji | Diubah karena membingungkan pemain. Cara barunya ada di A12 |
| Keliling Kota | Tanpa gaji START |
| Penjara | Seperti yang sudah ada |
| Bot | Tetap ada |
| Desain | Tegel, dengan motif lantai merah hijau dan huruf pilihan B |

## 9. Asumsi yang dipakai

Haamid menyetujui pengerjaan dengan asumsi A1 sampai A5. A6 sampai A16 ditambahkan pada 2 Januari 2027 dan belum dikonfirmasi Haamid. Semuanya sudah dipakai di game dan masih bisa diubah.

| ID | Asumsi |
|---|---|
| A1 | Jika gaji seorang pemain lebih besar dari 1.000 karena kursus atau event, kas bank juga harus cukup untuk gajinya |
| A2 | Jika kas bank kurang, kartu uang dan kemenangan kasino dibayar sebesar sisa kas |
| A3 | Jika nilai petak yang diserahkan lebih besar dari sisa tagihan, kelebihannya tidak dikembalikan |
| A4 | Bot menerima tawaran, kecuali jika tawaran itu membuat penawar menguasai satu grup penuh |
| A5 | Bot yang uangnya kurang menjual petak termurah yang cukup untuk menutup tagihan |
| A6 | Permainan yang tersimpan dari versi sebelum 2 Januari 2027 bisa dilanjutkan dengan aturan baru, tetapi uang, kas bank, dan kuota bangunannya tetap seperti saat disimpan |
| A7 | Komisi lelang diambil dari uang yang dibayar pemenang, jadi bank menerima 75% |
| A8 | Jika permainan yang sudah lewat putaran 10 diubah menjadi Bertahan Terakhir, sewa langsung naik sesuai putarannya |
| A9 | Kenaikan harga kota adalah 30 |
| A10 | Biaya hidup sebuah kota diwakili oleh KHL provinsinya |
| A11 | Ibu kota Kalimantan Selatan adalah Banjarbaru |
| A12 | Gaji tetap dibayar di semua putaran, dan hanya sewa yang naik. Syarat kas bank tetap berlaku |
| A13 | Nominal kartu dan empat kartu tambahan di tiap tumpukan disusun oleh pengembang |
| A14 | Naik tingkat di START tidak perlu grup lengkap |
| A15 | Angka kembar juga meniadakan kartu dan sewa, tetapi kembar 3 kali tetap masuk penjara |
| A16 | Kartu Bebas Penjara tidak bisa dijual ke pemain lain, karena tukar-menukar sudah dihapus |
