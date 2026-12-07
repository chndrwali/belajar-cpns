import type { SkbQuestion } from "./skb";

/**
 * Bank soal latihan SKB Pranata Komputer Ahli Pertama: 100 soal, format
 * SKB CAT (90 menit). Soal ditulis sendiri untuk belajar, bukan salinan
 * soal resmi BKN atau bimbel mana pun.
 *
 * Susunan per materi pokok Surat MenPANRB B/5457/M.SM.01.00/2024:
 * IT Enterprise 17, Manajemen Layanan TI 17, Pengelolaan Data 17,
 * Manajemen Risiko TI 16, Infrastruktur TI 17, Sistem Informasi dan
 * Multimedia 16. Urutan soal mengikuti urutan materi itu.
 */
export const PRANATA_KOMPUTER_QUESTIONS: SkbQuestion[] = [
  {
    "id": "skb-prakom-001",
    "material": "it-enterprise",
    "topic": "Arsitektur Enterprise",
    "question": "Sebuah instansi memetakan proses bisnis, entitas data, aplikasi, dan infrastruktur dalam satu kerangka arsitektur enterprise. Tujuan utama pemetaan tersebut adalah ...",
    "options": [
      "Mengganti seluruh aplikasi lama dengan satu aplikasi baru dalam waktu singkat",
      "Memisahkan keputusan bisnis dari keputusan teknologi secara sepenuhnya",
      "Menyelaraskan proses bisnis, data, aplikasi, dan teknologi dengan tujuan organisasi",
      "Memusatkan seluruh data organisasi pada satu server fisik",
      "Menghapus kebutuhan tata kelola teknologi informasi"
    ],
    "answer": 2,
    "explanation": "Arsitektur enterprise menghubungkan domain bisnis, data, aplikasi, dan teknologi agar investasi dan perubahan TI selaras dengan tujuan organisasi. Pemetaan itu bukan sekadar penggantian aplikasi atau pemusatan server."
  },
  {
    "id": "skb-prakom-002",
    "material": "it-enterprise",
    "topic": "SPBE",
    "question": "Menurut Peraturan Presiden Nomor 95 Tahun 2018, Sistem Pemerintahan Berbasis Elektronik (SPBE) pada intinya adalah penyelenggaraan pemerintahan yang ...",
    "options": [
      "Memanfaatkan teknologi informasi dan komunikasi untuk memberikan layanan kepada pengguna SPBE",
      "Mengharuskan seluruh layanan publik dilakukan tanpa tatap muka dalam segala keadaan",
      "Menyerahkan pengelolaan layanan pemerintahan kepada penyedia swasta",
      "Berfokus hanya pada pengadaan perangkat keras di instansi pemerintah",
      "Menggantikan seluruh proses administrasi dengan media sosial"
    ],
    "answer": 0,
    "explanation": "SPBE adalah penyelenggaraan pemerintahan yang memanfaatkan teknologi informasi dan komunikasi untuk memberikan layanan kepada pengguna SPBE. Fokusnya pada layanan pemerintahan, bukan hanya perangkat keras atau media sosial."
  },
  {
    "id": "skb-prakom-003",
    "material": "it-enterprise",
    "topic": "Arsitektur SPBE",
    "question": "Berikut ini yang bukan merupakan domain Arsitektur SPBE adalah ...",
    "options": [
      "Proses bisnis",
      "Data dan informasi",
      "Keamanan SPBE",
      "Pemasaran produk komersial",
      "Layanan SPBE"
    ],
    "answer": 3,
    "explanation": "Domain Arsitektur SPBE meliputi proses bisnis, data dan informasi, aplikasi SPBE, infrastruktur SPBE, keamanan SPBE, dan layanan SPBE. Pemasaran produk komersial bukan domain Arsitektur SPBE."
  },
  {
    "id": "skb-prakom-004",
    "material": "it-enterprise",
    "topic": "SPLP",
    "question": "Sebuah kementerian ingin agar aplikasi perizinannya dapat memanfaatkan data kependudukan dan data perizinan instansi lain tanpa membangun koneksi terpisah ke setiap instansi. Peran Sistem Penghubung Layanan Pemerintah (SPLP) dalam kebutuhan tersebut adalah ...",
    "options": [
      "Menyimpan seluruh basis data instansi pemerintah dalam satu gudang data tunggal",
      "Menghubungkan layanan elektronik antarinstansi agar dapat berbagi data dan layanan",
      "Menggantikan aplikasi perizinan yang dimiliki setiap instansi",
      "Menjadi satu-satunya pusat data fisik bagi pemerintah",
      "Mengatur struktur organisasi unit teknologi informasi di instansi"
    ],
    "answer": 1,
    "explanation": "SPLP berfungsi sebagai penghubung layanan elektronik antarinstansi sehingga pertukaran data dan pemanfaatan layanan dapat dilakukan secara terpadu. SPLP tidak menggantikan aplikasi instansi maupun memusatkan semua basis data secara fisik."
  },
  {
    "id": "skb-prakom-005",
    "material": "it-enterprise",
    "topic": "Satu Data Indonesia",
    "question": "Prinsip Satu Data Indonesia berdasarkan Peraturan Presiden Nomor 39 Tahun 2019 menghendaki data pemerintah yang ...",
    "options": [
      "Dikelola masing-masing unit tanpa standar yang sama",
      "Hanya dapat diakses oleh produsen data",
      "Selalu dirahasiakan dari pengguna data",
      "Dihasilkan tanpa metadata agar lebih cepat diterbitkan",
      "Akurat, mutakhir, terpadu, dapat dipertanggungjawabkan, serta mudah diakses dan dibagipakaikan"
    ],
    "answer": 4,
    "explanation": "Satu Data Indonesia bertujuan mewujudkan data yang akurat, mutakhir, terpadu, dapat dipertanggungjawabkan, serta mudah diakses dan dibagipakaikan. Prinsip tersebut didukung standar data, metadata, interoperabilitas data, dan kode referensi atau data induk."
  },
  {
    "id": "skb-prakom-006",
    "material": "it-enterprise",
    "topic": "Walidata",
    "question": "Dalam penyelenggaraan Satu Data Indonesia, tugas walidata antara lain adalah ...",
    "options": [
      "Menetapkan kebijakan umum Satu Data Indonesia di tingkat nasional",
      "Menghasilkan seluruh data statistik dan geospasial pemerintah",
      "Memeriksa kesesuaian data dari produsen data, mengelola, dan menyebarluaskan data",
      "Menjadi pengguna akhir yang hanya memanfaatkan data untuk laporan",
      "Memberikan rekomendasi standar data sebagai pembina data"
    ],
    "answer": 2,
    "explanation": "Walidata memeriksa kesesuaian data yang disampaikan produsen data dengan prinsip Satu Data Indonesia, kemudian mengelola dan menyebarluaskan data. Menghasilkan data adalah tugas produsen data, sedangkan rekomendasi standar merupakan peran pembina data."
  },
  {
    "id": "skb-prakom-007",
    "material": "it-enterprise",
    "topic": "Produsen Data",
    "question": "Unit kerja yang menghasilkan data jumlah layanan perizinan sesuai kewenangannya dan menyampaikan data tersebut kepada walidata berperan sebagai ...",
    "options": [
      "Produsen data",
      "Pembina data",
      "Forum Satu Data Indonesia",
      "Pengguna data",
      "Walidata pendukung"
    ],
    "answer": 0,
    "explanation": "Produsen data adalah unit yang menghasilkan data sesuai kewenangan dan menyampaikannya kepada walidata. Walidata mengelola dan menyebarluaskan data, sedangkan pembina data memberi rekomendasi terkait standar dan proses pengumpulan data."
  },
  {
    "id": "skb-prakom-008",
    "material": "it-enterprise",
    "topic": "Pembina Data",
    "question": "Peran pembina data dalam Satu Data Indonesia yang paling tepat adalah ...",
    "options": [
      "Mengumpulkan semua data operasional dari setiap unit kerja",
      "Menyebarluaskan data kepada masyarakat melalui portal data",
      "Menggunakan data untuk menyusun laporan kinerja instansi",
      "Memberikan rekomendasi perencanaan pengumpulan data serta memeriksa standar data, metadata, dan interoperabilitas data",
      "Menetapkan seluruh anggaran teknologi informasi instansi"
    ],
    "answer": 3,
    "explanation": "Pembina data memberikan rekomendasi dalam perencanaan pengumpulan data dan melakukan pemeriksaan terhadap standar data, metadata, serta interoperabilitas data. Penyebarluasan data merupakan tugas walidata."
  },
  {
    "id": "skb-prakom-009",
    "material": "it-enterprise",
    "topic": "COBIT",
    "question": "Sebuah organisasi ingin memastikan keputusan investasi TI, pengelolaan risiko TI, dan pengukuran kinerja TI berjalan selaras dengan tujuan organisasi. Kerangka COBIT paling tepat digunakan sebagai ...",
    "options": [
      "Metode pemrograman untuk membangun aplikasi enterprise",
      "Kerangka tata kelola dan manajemen informasi serta teknologi perusahaan",
      "Standar format pertukaran dokumen elektronik antarinstansi",
      "Perangkat lunak untuk memantau jaringan secara real time",
      "Metode pengujian keamanan aplikasi berbasis web"
    ],
    "answer": 1,
    "explanation": "COBIT adalah kerangka tata kelola dan manajemen informasi serta teknologi perusahaan. Kerangka ini membantu organisasi mengarahkan, mengelola risiko, dan menilai kinerja TI agar selaras dengan tujuan organisasi."
  },
  {
    "id": "skb-prakom-010",
    "material": "it-enterprise",
    "topic": "Strategi TI",
    "question": "Unit TI hanya dapat membiayai dua dari lima usulan proyek pada tahun anggaran berjalan. Kriteria pemilihan proyek yang paling tepat dalam strategi TI adalah ...",
    "options": [
      "Memilih proyek dengan teknologi paling baru tanpa mempertimbangkan kebutuhan bisnis",
      "Memilih proyek yang diajukan oleh unit dengan jumlah pegawai terbanyak",
      "Memilih proyek dengan biaya awal paling murah meskipun manfaatnya tidak jelas",
      "Memilih proyek yang paling mudah dikerjakan agar cepat selesai",
      "Memprioritaskan proyek berdasarkan keselarasan tujuan, manfaat, risiko, dan kesiapan organisasi"
    ],
    "answer": 4,
    "explanation": "Strategi TI memprioritaskan inisiatif berdasarkan keselarasan dengan tujuan organisasi, manfaat yang diharapkan, risiko, dan kesiapan pelaksanaan. Teknologi terbaru atau biaya termurah saja tidak menjamin nilai bagi organisasi."
  },
  {
    "id": "skb-prakom-011",
    "material": "it-enterprise",
    "topic": "ERP",
    "question": "Karakteristik utama Enterprise Resource Planning (ERP) yang membedakannya dari aplikasi yang berdiri sendiri per fungsi adalah ...",
    "options": [
      "Setiap modul menyimpan data sendiri tanpa hubungan dengan modul lain",
      "ERP hanya digunakan untuk mencatat transaksi keuangan",
      "Modul-modul proses bisnis terintegrasi dan berbagi data bersama lintas fungsi",
      "ERP tidak memerlukan perubahan proses bisnis sama sekali",
      "ERP hanya dapat digunakan oleh perusahaan manufaktur"
    ],
    "answer": 2,
    "explanation": "ERP mengintegrasikan modul seperti keuangan, sumber daya manusia, pengadaan, dan persediaan dengan data bersama lintas fungsi. Integrasi tersebut mengurangi duplikasi dan inkonsistensi data antarunit."
  },
  {
    "id": "skb-prakom-012",
    "material": "it-enterprise",
    "topic": "Interoperabilitas",
    "question": "Dua sistem berhasil bertukar berkas data wilayah, tetapi kode wilayah yang sama diartikan berbeda oleh kedua sistem sehingga laporan menjadi tidak konsisten. Masalah utama pada kasus tersebut adalah interoperabilitas ...",
    "options": [
      "Teknis",
      "Semantik",
      "Fisik",
      "Jaringan",
      "Perangkat keras"
    ],
    "answer": 1,
    "explanation": "Interoperabilitas semantik berkaitan dengan kesamaan makna data yang dipertukarkan. Pertukaran berkas sudah berjalan secara teknis, tetapi perbedaan arti kode wilayah menunjukkan makna data belum selaras."
  },
  {
    "id": "skb-prakom-013",
    "material": "it-enterprise",
    "topic": "JF Pranata Komputer",
    "question": "Berdasarkan Peraturan Menteri PANRB Nomor 32 Tahun 2020 tentang Jabatan Fungsional Pranata Komputer, instansi pembina jabatan fungsional tersebut adalah ...",
    "options": [
      "Badan Pusat Statistik",
      "Badan Kepegawaian Negara",
      "Badan Riset dan Inovasi Nasional",
      "Lembaga Administrasi Negara",
      "Kementerian Komunikasi dan Digital"
    ],
    "answer": 0,
    "explanation": "Instansi pembina Jabatan Fungsional Pranata Komputer adalah Badan Pusat Statistik. Ketentuan tersebut diatur dalam Peraturan Menteri PANRB Nomor 32 Tahun 2020."
  },
  {
    "id": "skb-prakom-014",
    "material": "it-enterprise",
    "topic": "Jenjang Pranata Komputer",
    "question": "Jenjang Jabatan Fungsional Pranata Komputer kategori keahlian dari yang terendah sampai tertinggi adalah ...",
    "options": [
      "Terampil, Mahir, Penyelia, Ahli Utama",
      "Ahli Pertama, Ahli Madya, Ahli Muda, Ahli Utama",
      "Ahli Muda, Ahli Pertama, Ahli Madya, Ahli Utama",
      "Ahli Pertama, Ahli Muda, Ahli Madya, Ahli Utama",
      "Pemula, Terampil, Mahir, Penyelia"
    ],
    "answer": 3,
    "explanation": "Kategori keahlian Pranata Komputer terdiri atas Ahli Pertama, Ahli Muda, Ahli Madya, dan Ahli Utama. Terampil, Mahir, dan Penyelia adalah jenjang kategori keterampilan."
  },
  {
    "id": "skb-prakom-015",
    "material": "it-enterprise",
    "topic": "Manajemen Proyek TI",
    "question": "Di tengah proyek pembangunan aplikasi, pengguna berulang kali meminta fitur baru tanpa melalui penilaian dampak terhadap jadwal, biaya, dan mutu. Kondisi tersebut dikenal sebagai ...",
    "options": [
      "Manajemen konfigurasi",
      "Pengendalian mutu",
      "Analisis kebutuhan",
      "Serah terima proyek",
      "Perubahan lingkup yang tidak terkendali atau scope creep"
    ],
    "answer": 4,
    "explanation": "Scope creep terjadi ketika lingkup proyek bertambah tanpa pengendalian formal terhadap dampaknya pada jadwal, biaya, dan mutu. Permintaan perubahan seharusnya dinilai dan disetujui melalui proses pengendalian perubahan."
  },
  {
    "id": "skb-prakom-016",
    "material": "it-enterprise",
    "topic": "Arsitektur Data",
    "question": "Data pelanggan yang sama tercatat berbeda di aplikasi penjualan, penagihan, dan layanan pelanggan sehingga laporan sering tidak cocok. Langkah arsitektur data yang paling tepat adalah ...",
    "options": [
      "Menambah aplikasi baru untuk setiap unit yang membutuhkan data pelanggan",
      "Membiarkan setiap aplikasi menjadi sumber data utama bagi unitnya",
      "Menetapkan data master dan sumber kebenaran tunggal beserta aturan kepemilikan data",
      "Menghapus data pelanggan dari aplikasi penagihan dan layanan",
      "Menyimpan data pelanggan hanya dalam berkas spreadsheet pribadi"
    ],
    "answer": 2,
    "explanation": "Penetapan data master, sumber kebenaran tunggal, dan kepemilikan data membantu menjaga konsistensi data pelanggan lintas aplikasi. Tanpa aturan tersebut, duplikasi dan perbedaan data akan terus terjadi."
  },
  {
    "id": "skb-prakom-017",
    "material": "it-enterprise",
    "topic": "Implementasi ERP",
    "question": "Sebuah instansi akan menerapkan sistem informasi terpadu menggantikan proses manual. Untuk mengurangi risiko kegagalan saat sistem mulai digunakan, langkah yang paling tepat adalah ...",
    "options": [
      "Langsung menghentikan proses lama sebelum pengguna dilatih",
      "Melakukan pengujian penerimaan pengguna, migrasi data bertahap, pelatihan, dan menyiapkan rencana pemulihan jika terjadi kegagalan",
      "Menunda pengujian sampai seluruh pengguna mengeluh",
      "Memindahkan semua data lama tanpa pembersihan dan verifikasi",
      "Mengumumkan penggunaan sistem tanpa pendampingan pada masa awal"
    ],
    "answer": 1,
    "explanation": "Pengujian penerimaan pengguna, migrasi bertahap, pelatihan, dan rencana pemulihan mengurangi risiko gangguan saat sistem baru digunakan. Menghentikan proses lama tanpa kesiapan pengguna dan data dapat mengganggu layanan."
  },
  {
    "id": "skb-prakom-018",
    "material": "manajemen-layanan-ti",
    "topic": "Incident Management",
    "question": "Dalam ITIL, insiden (incident) adalah ...",
    "options": [
      "Gangguan tidak terencana terhadap layanan atau penurunan kualitas layanan",
      "Permintaan standar pengguna untuk memperoleh akses layanan",
      "Penyebab mendasar dari satu atau lebih gangguan layanan",
      "Perubahan terencana pada komponen layanan",
      "Daftar layanan yang ditawarkan kepada pengguna"
    ],
    "answer": 0,
    "explanation": "Insiden adalah gangguan tidak terencana atau penurunan kualitas layanan yang perlu dipulihkan secepat mungkin. Penyebab mendasar gangguan ditangani melalui manajemen masalah."
  },
  {
    "id": "skb-prakom-019",
    "material": "manajemen-layanan-ti",
    "topic": "Problem Management",
    "question": "Setelah layanan pulih dari gangguan berulang pada server aplikasi, tim melakukan analisis untuk menemukan penyebab mendasar dan mencegah gangguan yang sama terulang. Kegiatan tersebut merupakan ...",
    "options": [
      "Manajemen permintaan layanan",
      "Manajemen katalog layanan",
      "Manajemen kapasitas",
      "Manajemen masalah atau problem management",
      "Manajemen rilis"
    ],
    "answer": 3,
    "explanation": "Problem management berfokus pada pencarian penyebab mendasar dan pencegahan terulangnya insiden. Incident management berfokus pada pemulihan layanan secepat mungkin."
  },
  {
    "id": "skb-prakom-020",
    "material": "manajemen-layanan-ti",
    "topic": "Change Management",
    "question": "Tujuan utama pengendalian perubahan (change management) dalam layanan TI adalah ...",
    "options": [
      "Menolak seluruh perubahan pada sistem produksi",
      "Mencatat keluhan pengguna tanpa tindak lanjut",
      "Menyediakan titik kontak tunggal bagi pengguna",
      "Menghitung tingkat ketersediaan layanan setiap bulan",
      "Menilai risiko dan dampak perubahan serta memastikan perubahan disetujui dan dilaksanakan secara terkendali"
    ],
    "answer": 4,
    "explanation": "Change management memastikan perubahan dinilai risiko dan dampaknya, disetujui, dijadwalkan, dan dilaksanakan secara terkendali. Tujuannya mengurangi gangguan akibat perubahan, bukan menolak semua perubahan."
  },
  {
    "id": "skb-prakom-021",
    "material": "manajemen-layanan-ti",
    "topic": "Service Request",
    "question": "Pegawai baru meminta pembuatan akun dan pemberian akses standar ke aplikasi persuratan sesuai prosedur yang sudah ditetapkan. Permintaan tersebut paling tepat dikategorikan sebagai ...",
    "options": [
      "Insiden kritis",
      "Permintaan layanan atau service request",
      "Masalah",
      "Perubahan darurat",
      "Gangguan kapasitas"
    ],
    "answer": 1,
    "explanation": "Service request adalah permintaan standar pengguna yang prosedurnya telah ditetapkan, seperti pembuatan akun atau pemberian akses standar. Permintaan tersebut bukan gangguan layanan sehingga bukan insiden."
  },
  {
    "id": "skb-prakom-022",
    "material": "manajemen-layanan-ti",
    "topic": "SLA",
    "question": "Dokumen yang memuat target waktu respons, waktu pemulihan, dan tingkat ketersediaan layanan yang disepakati antara penyedia layanan dan pengguna disebut ...",
    "options": [
      "Basis data konfigurasi",
      "Katalog perangkat keras",
      "Perjanjian tingkat layanan atau Service Level Agreement (SLA)",
      "Rencana pemulihan bencana",
      "Laporan akar penyebab"
    ],
    "answer": 2,
    "explanation": "SLA memuat target tingkat layanan yang disepakati, misalnya waktu respons, waktu pemulihan, dan ketersediaan. Target tersebut menjadi dasar pengukuran pencapaian layanan."
  },
  {
    "id": "skb-prakom-023",
    "material": "manajemen-layanan-ti",
    "topic": "Service Desk",
    "question": "Peran utama service desk dalam manajemen layanan TI adalah ...",
    "options": [
      "Menjadi titik kontak tunggal bagi pengguna untuk melaporkan gangguan dan permintaan layanan",
      "Menentukan seluruh strategi bisnis organisasi",
      "Mengembangkan semua aplikasi yang digunakan organisasi",
      "Menyetujui anggaran pengadaan perangkat keras",
      "Mengaudit laporan keuangan penyedia layanan"
    ],
    "answer": 0,
    "explanation": "Service desk menjadi titik kontak tunggal pengguna untuk insiden dan permintaan layanan. Fungsi ini mencatat, mengategorikan, memprioritaskan, dan mengoordinasikan tindak lanjut layanan."
  },
  {
    "id": "skb-prakom-024",
    "material": "manajemen-layanan-ti",
    "topic": "Katalog Layanan",
    "question": "Pengguna ingin mengetahui layanan TI apa saja yang tersedia, syarat pengajuan, dan target penyelesaiannya. Informasi tersebut paling tepat disediakan melalui ...",
    "options": [
      "Basis data konfigurasi",
      "Catatan insiden",
      "Jadwal pemeliharaan server",
      "Katalog layanan",
      "Dokumen arsitektur jaringan"
    ],
    "answer": 3,
    "explanation": "Katalog layanan memuat daftar layanan yang ditawarkan beserta deskripsi, syarat, dan target layanannya. Informasi ini membantu pengguna memilih dan mengajukan layanan yang tepat."
  },
  {
    "id": "skb-prakom-025",
    "material": "manajemen-layanan-ti",
    "topic": "CMDB",
    "question": "Dalam configuration management, Configuration Management Database (CMDB) digunakan untuk menyimpan ...",
    "options": [
      "Seluruh kata sandi pengguna layanan",
      "Item konfigurasi beserta atribut dan hubungan antaritem konfigurasi",
      "Hanya daftar keluhan pengguna yang belum selesai",
      "Dokumen keuangan proyek pengembangan aplikasi",
      "Cadangan berkas pengguna pada server"
    ],
    "answer": 1,
    "explanation": "CMDB menyimpan item konfigurasi, atributnya, dan hubungan antaritem konfigurasi. Informasi tersebut membantu analisis dampak insiden dan perubahan."
  },
  {
    "id": "skb-prakom-026",
    "material": "manajemen-layanan-ti",
    "topic": "Release Management",
    "question": "Tim akan menerapkan versi baru aplikasi ke lingkungan produksi setelah pengujian selesai. Kegiatan perencanaan, penjadwalan, dan pengendalian penerapan versi tersebut merupakan ...",
    "options": [
      "Manajemen pengetahuan",
      "Manajemen ketersediaan",
      "Manajemen permintaan",
      "Manajemen katalog",
      "Manajemen rilis atau release management"
    ],
    "answer": 4,
    "explanation": "Release management merencanakan, menjadwalkan, dan mengendalikan penerapan rilis ke lingkungan produksi. Kegiatan ini memastikan versi yang diterapkan telah siap dan dampaknya terkendali."
  },
  {
    "id": "skb-prakom-027",
    "material": "manajemen-layanan-ti",
    "topic": "Availability Management",
    "question": "Suatu layanan direncanakan tersedia selama 720 jam dalam sebulan. Layanan tersebut mengalami waktu henti tidak terencana selama 7,2 jam. Tingkat ketersediaan layanan tersebut adalah ...",
    "options": [
      "90,0 persen",
      "98,0 persen",
      "99,0 persen",
      "99,9 persen",
      "100,0 persen"
    ],
    "answer": 2,
    "explanation": "Ketersediaan dihitung dari waktu layanan berfungsi dibagi waktu yang direncanakan, yaitu 712,8 dibagi 720 dikali 100 persen. Hasilnya adalah 99,0 persen."
  },
  {
    "id": "skb-prakom-028",
    "material": "manajemen-layanan-ti",
    "topic": "Capacity Management",
    "question": "Tujuan utama manajemen kapasitas (capacity management) adalah ...",
    "options": [
      "Memastikan kapasitas sumber daya memenuhi kebutuhan layanan saat ini dan mendatang dengan biaya yang wajar",
      "Menambah server setiap kali terjadi insiden tanpa analisis kebutuhan",
      "Menghapus layanan yang jarang digunakan tanpa persetujuan pemilik layanan",
      "Mencatat seluruh perubahan konfigurasi perangkat",
      "Menentukan prioritas insiden berdasarkan jumlah pelapor"
    ],
    "answer": 0,
    "explanation": "Capacity management memastikan sumber daya cukup untuk memenuhi kebutuhan layanan saat ini dan mendatang secara efektif dan hemat biaya. Penambahan kapasitas perlu didasarkan pada analisis permintaan dan kinerja."
  },
  {
    "id": "skb-prakom-029",
    "material": "manajemen-layanan-ti",
    "topic": "Knowledge Management",
    "question": "Solusi gangguan yang sering berulang didokumentasikan dalam basis pengetahuan agar petugas lain dapat menggunakannya. Manfaat utama praktik tersebut adalah ...",
    "options": [
      "Menghilangkan kebutuhan service desk",
      "Menambah jumlah insiden yang dilaporkan pengguna",
      "Menggantikan seluruh pengujian sistem",
      "Mempercepat dan menyeragamkan penyelesaian gangguan yang serupa",
      "Menghapus kebutuhan perjanjian tingkat layanan"
    ],
    "answer": 3,
    "explanation": "Manajemen pengetahuan mendokumentasikan pengalaman dan solusi agar dapat digunakan kembali secara cepat dan konsisten. Praktik ini membantu petugas menyelesaikan gangguan serupa tanpa memulai analisis dari awal."
  },
  {
    "id": "skb-prakom-030",
    "material": "manajemen-layanan-ti",
    "topic": "ISO/IEC 20000",
    "question": "ISO/IEC 20000 adalah standar internasional yang berkaitan dengan ...",
    "options": [
      "Format dokumen elektronik untuk pertukaran data",
      "Sistem manajemen layanan teknologi informasi",
      "Pengujian perangkat lunak berbasis risiko",
      "Manajemen proyek konstruksi",
      "Keamanan fisik pusat data saja"
    ],
    "answer": 1,
    "explanation": "ISO/IEC 20000 menetapkan persyaratan sistem manajemen layanan teknologi informasi. Standar ini membantu organisasi merencanakan, menerapkan, memantau, dan meningkatkan layanan TI."
  },
  {
    "id": "skb-prakom-031",
    "material": "manajemen-layanan-ti",
    "topic": "Eskalasi",
    "question": "Petugas service desk tidak mampu menyelesaikan gangguan jaringan yang kompleks sehingga kasus diteruskan kepada spesialis jaringan tingkat lanjut. Tindakan tersebut disebut eskalasi ...",
    "options": [
      "Hierarkis",
      "Administratif",
      "Fungsional",
      "Komersial",
      "Eksternal"
    ],
    "answer": 2,
    "explanation": "Eskalasi fungsional terjadi ketika kasus diteruskan kepada pihak dengan keahlian teknis yang lebih tinggi. Eskalasi hierarkis melibatkan pimpinan untuk keputusan atau perhatian manajerial."
  },
  {
    "id": "skb-prakom-032",
    "material": "manajemen-layanan-ti",
    "topic": "Root Cause Analysis",
    "question": "Teknik analisis akar penyebab yang dilakukan dengan bertanya mengapa secara berulang sampai ditemukan penyebab mendasar suatu gangguan disebut ...",
    "options": [
      "Analisis dampak bisnis",
      "Pengujian penerimaan pengguna",
      "Manajemen konfigurasi",
      "Penilaian risiko perubahan",
      "Lima Mengapa atau 5 Whys"
    ],
    "answer": 4,
    "explanation": "Teknik 5 Whys menelusuri penyebab gangguan dengan mengajukan pertanyaan mengapa secara berulang. Tujuannya menemukan penyebab mendasar, bukan hanya gejala yang tampak."
  },
  {
    "id": "skb-prakom-033",
    "material": "manajemen-layanan-ti",
    "topic": "Prioritas Insiden",
    "question": "Sistem pembayaran berhenti total dan seluruh cabang tidak dapat melayani transaksi pada jam layanan. Berdasarkan dampak dan urgensinya, insiden tersebut harus diberi prioritas ...",
    "options": [
      "Kritis atau tertinggi",
      "Rendah karena masih dapat dicatat manual",
      "Sedang karena belum ada keluhan tertulis",
      "Ditunda sampai pemeliharaan terjadwal",
      "Tidak perlu diprioritaskan"
    ],
    "answer": 0,
    "explanation": "Prioritas insiden ditentukan oleh dampak dan urgensi. Gangguan total pada layanan inti selama jam layanan berdampak luas dan mendesak sehingga berprioritas kritis atau tertinggi."
  },
  {
    "id": "skb-prakom-034",
    "material": "manajemen-layanan-ti",
    "topic": "Metrik Layanan",
    "question": "Metrik yang menunjukkan rata-rata waktu yang dibutuhkan untuk memulihkan layanan setelah terjadi insiden adalah ...",
    "options": [
      "Mean Time Between Failures (MTBF)",
      "First Contact Resolution",
      "Tingkat kepuasan pengguna",
      "Mean Time to Restore Service (MTTR)",
      "Persentase perubahan berhasil"
    ],
    "answer": 3,
    "explanation": "MTTR mengukur rata-rata waktu pemulihan layanan setelah insiden terjadi. MTBF mengukur rata-rata jarak waktu antar kegagalan, sedangkan First Contact Resolution mengukur penyelesaian pada kontak pertama."
  },
  {
    "id": "skb-prakom-035",
    "material": "pengelolaan-data",
    "topic": "Normalisasi 2NF",
    "question": "Tabel DetailPesanan memiliki kunci primer gabungan (id_pesanan, id_produk) dan kolom nama_produk serta jumlah. Nilai nama_produk hanya ditentukan oleh id_produk, sedangkan jumlah ditentukan oleh gabungan id_pesanan dan id_produk. Bentuk normal tertinggi yang dilanggar oleh rancangan ini adalah...",
    "options": [
      "1NF, karena kunci primer gabungan tidak diperbolehkan",
      "3NF, karena nama_produk bergantung secara transitif pada id_pesanan",
      "2NF, karena nama_produk bergantung parsial pada sebagian kunci primer",
      "BCNF, karena jumlah merupakan atribut nonkunci",
      "Tidak ada pelanggaran karena semua kolom bernilai atomik"
    ],
    "answer": 2,
    "explanation": "Ketergantungan parsial terjadi bila atribut nonkunci hanya bergantung pada sebagian kunci primer gabungan. Karena nama_produk hanya bergantung pada id_produk, rancangan tersebut melanggar 2NF."
  },
  {
    "id": "skb-prakom-036",
    "material": "pengelolaan-data",
    "topic": "Kunci asing",
    "question": "Kolom id_departemen pada tabel Pegawai merupakan kunci asing yang merujuk ke kunci primer tabel Departemen. Pernyataan yang paling tepat mengenai integritas referensial adalah...",
    "options": [
      "Setiap nilai id_departemen yang tidak kosong harus ada sebagai kunci primer di tabel Departemen",
      "Nilai id_departemen boleh menunjuk baris yang sudah dihapus selama tipe datanya sama",
      "Kunci asing selalu harus menjadi bagian dari kunci primer tabel Pegawai",
      "Kunci asing menjamin tidak ada dua pegawai dengan nama yang sama",
      "Nilai kunci asing harus selalu unik pada setiap baris tabel Pegawai"
    ],
    "answer": 0,
    "explanation": "Integritas referensial memastikan rujukan kunci asing menunjuk baris induk yang benar-benar ada. Nilai kosong dapat diperbolehkan bila aturan kolom mengizinkannya, tetapi nilai yang terisi harus valid."
  },
  {
    "id": "skb-prakom-037",
    "material": "pengelolaan-data",
    "topic": "SQL LEFT JOIN",
    "question": "Tabel Pegawai berisi pasangan (id, id_departemen) yaitu (1, 10), (2, 10), (3, 20), dan (4, NULL). Tabel Departemen berisi id 10, 20, dan 30. Berapa hasil COUNT(*) dari query SELECT COUNT(*) FROM Pegawai p LEFT JOIN Departemen d ON p.id_departemen = d.id?",
    "options": [
      "3",
      "5",
      "6",
      "2",
      "4"
    ],
    "answer": 4,
    "explanation": "LEFT JOIN mempertahankan seluruh empat baris Pegawai, termasuk pegawai dengan id_departemen NULL. Karena tidak ada pegawai yang cocok dengan lebih dari satu departemen, hasilnya empat baris."
  },
  {
    "id": "skb-prakom-038",
    "material": "pengelolaan-data",
    "topic": "SQL GROUP BY dan HAVING",
    "question": "Seorang analis ingin menampilkan departemen yang rata-rata gajinya lebih dari Rp8.000.000, hanya dari pegawai berstatus aktif. Susunan klausa yang benar adalah...",
    "options": [
      "WHERE AVG(gaji) > 8000000 dan HAVING status = 'aktif'",
      "WHERE status = 'aktif', GROUP BY id_departemen, lalu HAVING AVG(gaji) > 8000000",
      "HAVING status = 'aktif' tanpa GROUP BY dan tanpa WHERE",
      "GROUP BY gaji, lalu WHERE AVG(gaji) > 8000000",
      "WHERE AVG(gaji) > 8000000 setelah GROUP BY id_departemen"
    ],
    "answer": 1,
    "explanation": "WHERE menyaring baris sebelum pengelompokan, sehingga cocok untuk status aktif. HAVING menyaring hasil kelompok berdasarkan fungsi agregat seperti AVG."
  },
  {
    "id": "skb-prakom-039",
    "material": "pengelolaan-data",
    "topic": "Indeks B-tree gabungan",
    "question": "Sebuah tabel memiliki indeks B-tree gabungan pada kolom (kota, umur). Query yang umumnya paling tidak dapat memanfaatkan urutan indeks tersebut secara efektif adalah...",
    "options": [
      "WHERE kota = 'Bandung' AND umur > 30",
      "WHERE kota = 'Bandung'",
      "WHERE kota = 'Bandung' ORDER BY umur",
      "WHERE umur > 30 tanpa syarat pada kota",
      "WHERE kota IN ('Bandung', 'Jakarta') AND umur = 30"
    ],
    "answer": 3,
    "explanation": "Indeks gabungan terurut pertama menurut kota, kemudian umur di dalam kota yang sama. Tanpa syarat pada kolom pertama, pencarian berdasarkan umur saja biasanya tidak dapat memakai urutan indeks seefektif query yang menyertakan kota."
  },
  {
    "id": "skb-prakom-040",
    "material": "pengelolaan-data",
    "topic": "Transaksi dan isolasi",
    "question": "Transaksi A mengubah saldo sebuah rekening tetapi belum melakukan commit. Transaksi B kemudian membaca saldo baru tersebut, lalu Transaksi A dibatalkan. Fenomena yang dialami Transaksi B disebut...",
    "options": [
      "Lost update",
      "Phantom read",
      "Dirty read",
      "Deadlock",
      "Write skew"
    ],
    "answer": 2,
    "explanation": "Dirty read adalah pembacaan data hasil perubahan transaksi lain yang belum commit. Data itu menjadi tidak sah ketika transaksi penulis akhirnya dibatalkan."
  },
  {
    "id": "skb-prakom-041",
    "material": "pengelolaan-data",
    "topic": "OLTP dan OLAP",
    "question": "Perbedaan penggunaan yang paling tepat antara sistem OLTP dan OLAP adalah...",
    "options": [
      "OLTP melayani transaksi operasional harian, sedangkan OLAP mendukung analisis agregat data historis",
      "OLTP hanya dipakai untuk laporan tahunan, sedangkan OLAP mencatat transaksi kasir",
      "OLTP tidak membutuhkan basis data, sedangkan OLAP selalu memakai berkas teks",
      "OLTP dirancang untuk query agregat besar, sedangkan OLAP untuk update satu baris",
      "OLTP dan OLAP berbeda hanya pada bahasa pemrograman yang digunakan"
    ],
    "answer": 0,
    "explanation": "OLTP dioptimalkan untuk banyak transaksi operasional yang singkat dan terkini. OLAP dioptimalkan untuk analisis, agregasi, dan penelusuran data historis dalam volume besar."
  },
  {
    "id": "skb-prakom-042",
    "material": "pengelolaan-data",
    "topic": "ETL",
    "question": "Dalam proses ETL, kegiatan mengubah format tanggal dari berbagai sumber menjadi satu format baku, membersihkan nilai kosong, dan menyelaraskan kode wilayah termasuk tahap...",
    "options": [
      "Extract, karena data sedang diambil dari sumber",
      "Load, karena data sedang dimuat ke gudang data",
      "Indexing, karena urutan data sedang dibuat",
      "Archiving, karena data lama sedang dipindahkan",
      "Transform, karena data sedang dibersihkan dan distandardisasi"
    ],
    "answer": 4,
    "explanation": "Tahap transform mencakup pembersihan, standardisasi format, pemetaan kode, dan penyesuaian struktur sebelum data dimuat. Extract mengambil data dan load memasukkan hasil transformasi ke target."
  },
  {
    "id": "skb-prakom-043",
    "material": "pengelolaan-data",
    "topic": "Metadata",
    "question": "Contoh metadata yang paling berguna bagi pengguna gudang data adalah...",
    "options": [
      "Isi seluruh baris transaksi pelanggan pada bulan berjalan",
      "Definisi kolom, pemilik data, sumber data, dan jadwal pembaruan terakhir",
      "Kata sandi akun administrator basis data produksi",
      "Salinan cadangan penuh dari tabel transaksi terbesar",
      "Daftar alamat IP komputer pengguna pada hari ini"
    ],
    "answer": 1,
    "explanation": "Metadata adalah data tentang data, misalnya definisi, asal, pemilik, dan waktu pembaruan. Informasi itu membantu pengguna menilai arti dan kelayakan data sebelum memakainya."
  },
  {
    "id": "skb-prakom-044",
    "material": "pengelolaan-data",
    "topic": "Kualitas data",
    "question": "Sebuah kolom nomor identitas dirancang berisi tepat 16 digit angka, tetapi ditemukan banyak nilai berisi 15 digit atau mengandung huruf. Dimensi kualitas data yang paling langsung bermasalah adalah...",
    "options": [
      "Kelengkapan, karena sebagian nilai belum terisi",
      "Ketepatan waktu, karena data terlambat diperbarui",
      "Konsistensi, karena nilai berbeda antar dua sistem",
      "Validitas, karena nilai tidak memenuhi format dan aturan domain",
      "Keunikan, karena nilai yang sama muncul lebih dari sekali"
    ],
    "answer": 3,
    "explanation": "Validitas menilai kesesuaian nilai dengan format, rentang, dan aturan domain yang ditetapkan. Panjang yang salah dan huruf pada kolom digit menunjukkan pelanggaran validitas."
  },
  {
    "id": "skb-prakom-045",
    "material": "pengelolaan-data",
    "topic": "Backup dan restore",
    "question": "Sebuah organisasi melakukan full backup setiap Minggu. Pada Senin sampai Kamis dilakukan differential backup. Jika terjadi kerusakan pada Kamis malam, berkas yang diperlukan untuk pemulihan adalah...",
    "options": [
      "Hanya differential backup Kamis karena sudah berisi seluruh data",
      "Full backup Minggu dan seluruh differential backup Senin sampai Kamis secara berurutan",
      "Full backup Minggu dan differential backup Kamis saja",
      "Hanya full backup Minggu karena differential backup tidak dapat dipulihkan",
      "Differential backup Senin dan Kamis tanpa full backup"
    ],
    "answer": 2,
    "explanation": "Differential backup berisi perubahan sejak full backup terakhir. Karena itu pemulihan cukup memakai full backup Minggu dan differential backup Kamis yang paling baru."
  },
  {
    "id": "skb-prakom-046",
    "material": "pengelolaan-data",
    "topic": "NoSQL dokumen",
    "question": "Katalog produk memiliki atribut yang sangat bervariasi antar kategori dan aplikasi paling sering mengambil seluruh atribut satu produk berdasarkan id produk. Pilihan penyimpanan yang paling sesuai adalah...",
    "options": [
      "Basis data dokumen dengan satu dokumen per produk",
      "Tabel relasional tunggal dengan ratusan kolom yang sebagian besar kosong untuk semua kategori",
      "Berkas log transaksi tanpa indeks pencarian",
      "Basis data graf yang hanya menyimpan hubungan antar pengguna",
      "Spreadsheet bersama tanpa pengendalian konkurensi"
    ],
    "answer": 0,
    "explanation": "Model dokumen cocok untuk entitas yang atributnya bervariasi dan biasanya dibaca sebagai satu kesatuan. Pengambilan berdasarkan id produk juga selaras dengan pola akses tersebut."
  },
  {
    "id": "skb-prakom-047",
    "material": "pengelolaan-data",
    "topic": "Skema bintang",
    "question": "Pada skema bintang gudang data penjualan, tabel fakta umumnya berisi...",
    "options": [
      "Nama dan alamat lengkap setiap pelanggan tanpa kunci rujukan",
      "Definisi seluruh istilah bisnis yang dipakai organisasi",
      "Riwayat perubahan kata sandi pengguna aplikasi",
      "Daftar kode wilayah beserta nama provinsinya saja",
      "Ukuran numerik seperti jumlah dan nilai penjualan beserta kunci ke tabel dimensi"
    ],
    "answer": 4,
    "explanation": "Tabel fakta menyimpan ukuran proses bisnis yang dapat diagregasi, misalnya jumlah dan nilai penjualan. Kunci asing pada tabel fakta menghubungkannya dengan dimensi seperti waktu, produk, dan wilayah."
  },
  {
    "id": "skb-prakom-048",
    "material": "pengelolaan-data",
    "topic": "SQL subquery dan NULL",
    "question": "Tabel Departemen berisi id 10, 20, dan 30. Tabel Pegawai berisi id_departemen 10 dan NULL. Query SELECT COUNT(*) FROM Departemen WHERE id NOT IN (SELECT id_departemen FROM Pegawai) menghasilkan...",
    "options": [
      "2",
      "0",
      "3",
      "1",
      "Galat sintaks karena subquery tidak boleh berisi NULL"
    ],
    "answer": 1,
    "explanation": "Perbandingan NOT IN terhadap daftar yang mengandung NULL menghasilkan nilai tidak diketahui untuk id yang tidak cocok. Akibatnya tidak ada baris yang lolos, sehingga hasilnya nol."
  },
  {
    "id": "skb-prakom-049",
    "material": "pengelolaan-data",
    "topic": "Normalisasi 3NF",
    "question": "Tabel Pegawai(id_pegawai, nama, id_departemen, nama_departemen) memakai id_pegawai sebagai kunci primer. Nilai nama_departemen ditentukan oleh id_departemen. Pelanggaran bentuk normal yang terjadi adalah...",
    "options": [
      "1NF, karena nama pegawai bukan nilai atomik",
      "2NF, karena kunci primer terdiri dari dua kolom",
      "Tidak ada pelanggaran karena id_departemen adalah kunci asing",
      "3NF, karena nama_departemen bergantung transitif melalui id_departemen",
      "BCNF saja, sedangkan 3NF pasti terpenuhi"
    ],
    "answer": 3,
    "explanation": "Nama departemen bergantung pada id_departemen, yang bukan kunci primer tabel Pegawai. Ketergantungan transitif atribut nonkunci melalui atribut nonkunci lain melanggar 3NF."
  },
  {
    "id": "skb-prakom-050",
    "material": "pengelolaan-data",
    "topic": "Kunci kandidat",
    "question": "Dalam sebuah relasi, himpunan atribut yang dapat mengidentifikasi setiap baris secara unik dan tidak memiliki subset yang juga dapat mengidentifikasi baris secara unik disebut...",
    "options": [
      "Superkey yang belum tentu minimal",
      "Kunci asing",
      "Kunci kandidat",
      "Atribut turunan",
      "Indeks sekunder"
    ],
    "answer": 2,
    "explanation": "Kunci kandidat adalah superkey minimal, artinya unik dan tidak ada subset sejatinya yang juga unik. Salah satu kunci kandidat kemudian dapat dipilih sebagai kunci primer."
  },
  {
    "id": "skb-prakom-051",
    "material": "pengelolaan-data",
    "topic": "Data governance",
    "question": "Praktik data governance yang paling tepat dalam sebuah instansi adalah...",
    "options": [
      "Menetapkan pemilik dan penanggung jawab data, kebijakan akses, standar kualitas, serta pemantauan kepatuhannya",
      "Menyerahkan seluruh keputusan arti dan akses data kepada satu administrator basis data tanpa dokumentasi",
      "Memberi semua pegawai akses baca ke seluruh data agar tidak ada hambatan kerja",
      "Menghapus metadata agar struktur data tidak diketahui pihak lain",
      "Menilai keberhasilan hanya dari jumlah tabel yang berhasil dibuat"
    ],
    "answer": 0,
    "explanation": "Data governance mengatur peran, kebijakan, standar kualitas, dan akuntabilitas atas data. Tujuannya memastikan data dikelola konsisten, aman, dan dapat dipercaya untuk pengambilan keputusan."
  },
  {
    "id": "skb-prakom-052",
    "material": "manajemen-risiko-ti",
    "topic": "Matriks risiko",
    "question": "Sebuah matriks risiko memakai skala kemungkinan dan dampak 1 sampai 5. Kategori skor ditetapkan sebagai berikut: 1 sampai 4 rendah, 5 sampai 9 sedang, 10 sampai 16 tinggi, dan 17 sampai 25 sangat tinggi. Risiko dengan kemungkinan 4 dan dampak 5 termasuk kategori...",
    "options": [
      "Rendah dengan skor 9",
      "Sedang dengan skor 9",
      "Tinggi dengan skor 16",
      "Sedang dengan skor 20",
      "Sangat tinggi dengan skor 20"
    ],
    "answer": 4,
    "explanation": "Skor risiko dihitung dari kemungkinan dikali dampak, yaitu 4 dikali 5 sama dengan 20. Skor 20 berada pada rentang sangat tinggi menurut kategori yang diberikan."
  },
  {
    "id": "skb-prakom-053",
    "material": "manajemen-risiko-ti",
    "topic": "Perlakuan risiko",
    "question": "Sebuah instansi membeli asuransi untuk menanggung kerugian finansial apabila pusat datanya terbakar, tanpa mengubah kemungkinan terjadinya kebakaran. Strategi perlakuan risiko tersebut adalah...",
    "options": [
      "Menghindari risiko",
      "Mengalihkan risiko",
      "Mengurangi kemungkinan risiko",
      "Menerima risiko tanpa tindakan",
      "Menghilangkan seluruh dampak risiko"
    ],
    "answer": 1,
    "explanation": "Asuransi mengalihkan sebagian konsekuensi finansial risiko kepada pihak lain. Kemungkinan kejadian dan dampak operasionalnya tetap ada, sehingga strategi ini bukan penghindaran."
  },
  {
    "id": "skb-prakom-054",
    "material": "manajemen-risiko-ti",
    "topic": "CIA triad",
    "question": "Serangan ransomware mengenkripsi berkas pada server layanan sehingga pegawai tidak dapat membuka dokumen yang dibutuhkan untuk bekerja. Aspek keamanan informasi yang paling langsung terganggu adalah...",
    "options": [
      "Kerahasiaan, karena berkas pasti telah dibaca penyerang",
      "Integritas, karena nama berkas berubah seluruhnya",
      "Akuntabilitas, karena tidak ada catatan aktivitas pengguna",
      "Ketersediaan, karena data dan layanan tidak dapat digunakan pihak berwenang",
      "Nonrepudiasi, karena pengirim pesan tidak dapat dibuktikan"
    ],
    "answer": 3,
    "explanation": "Ketersediaan berarti informasi dan layanan dapat diakses pihak berwenang saat dibutuhkan. Enkripsi oleh ransomware terutama mengganggu aspek tersebut, walaupun serangan yang sama dapat juga melibatkan pencurian data."
  },
  {
    "id": "skb-prakom-055",
    "material": "manajemen-risiko-ti",
    "topic": "Kontrol akses",
    "question": "Seorang petugas entri hanya diberi hak menambah dan mengubah data pada modul yang menjadi tugasnya, tanpa hak menghapus data atau mengelola akun pengguna. Prinsip yang diterapkan adalah...",
    "options": [
      "Akses terbuka berdasarkan jabatan tertinggi",
      "Keamanan melalui kerahasiaan rancangan sistem",
      "Hak akses minimum sesuai kebutuhan tugas",
      "Pemisahan jaringan berdasarkan lokasi kantor",
      "Autentikasi satu faktor untuk semua layanan"
    ],
    "answer": 2,
    "explanation": "Prinsip hak akses minimum membatasi izin hanya pada yang diperlukan untuk pekerjaan. Pembatasan ini mengurangi peluang kesalahan dan penyalahgunaan apabila akun disusupi."
  },
  {
    "id": "skb-prakom-056",
    "material": "manajemen-risiko-ti",
    "topic": "Enkripsi asimetris",
    "question": "Pengirim ingin mengirim pesan rahasia kepada penerima dengan kriptografi kunci publik. Cara yang benar adalah...",
    "options": [
      "Mengenkripsi pesan dengan kunci publik penerima, lalu penerima mendekripsinya dengan kunci privatnya",
      "Mengenkripsi pesan dengan kunci privat penerima, lalu penerima mendekripsinya dengan kunci publiknya",
      "Mengirim kunci privat pengirim bersama pesan agar penerima dapat membukanya",
      "Mengenkripsi pesan dengan kunci publik pengirim dan mendekripsinya dengan kunci publik penerima",
      "Membagikan kunci privat penerima kepada semua pengirim yang tepercaya"
    ],
    "answer": 0,
    "explanation": "Untuk kerahasiaan, pesan dienkripsi memakai kunci publik penerima. Hanya penerima yang memiliki kunci privat pasangan untuk mendekripsi pesan tersebut."
  },
  {
    "id": "skb-prakom-057",
    "material": "manajemen-risiko-ti",
    "topic": "Hashing kata sandi",
    "question": "Penyimpanan kata sandi yang paling aman pada basis data aplikasi adalah...",
    "options": [
      "Teks asli yang disembunyikan pada kolom bertipe khusus",
      "Hasil enkripsi simetris dengan kunci yang disimpan pada tabel yang sama",
      "Hash cepat yang sama untuk semua pengguna tanpa nilai acak tambahan",
      "Kata sandi yang dibalik urutan hurufnya lalu dikodekan Base64",
      "Hash adaptif yang lambat dengan salt unik untuk setiap pengguna"
    ],
    "answer": 4,
    "explanation": "Salt unik mencegah penggunaan tabel hash yang telah dihitung sebelumnya dan membuat kata sandi yang sama menghasilkan hash berbeda. Fungsi hash adaptif yang lambat memperlambat tebakan massal."
  },
  {
    "id": "skb-prakom-058",
    "material": "manajemen-risiko-ti",
    "topic": "Autentikasi multifaktor",
    "question": "Kombinasi berikut yang benar-benar merupakan autentikasi dua faktor adalah...",
    "options": [
      "Kata sandi dan pertanyaan keamanan tentang nama sekolah",
      "Kata sandi dan kode sekali pakai dari aplikasi autentikator di ponsel pengguna",
      "Kata sandi lama dan kata sandi baru yang diketik dua kali",
      "Nama pengguna dan alamat surat elektronik kantor",
      "PIN dan kata sandi yang keduanya hanya dihafal pengguna"
    ],
    "answer": 1,
    "explanation": "Kata sandi adalah faktor pengetahuan, sedangkan aplikasi autentikator pada perangkat pengguna adalah faktor kepemilikan. Dua rahasia yang sama-sama dihafal tetap termasuk kategori faktor yang sama."
  },
  {
    "id": "skb-prakom-059",
    "material": "manajemen-risiko-ti",
    "topic": "Rekayasa sosial",
    "question": "Seseorang menelepon bagian layanan TI, mengaku sebagai pejabat yang sedang terburu-buru, lalu meminta kata sandi sementara akun pegawai lain. Teknik serangan ini paling tepat disebut...",
    "options": [
      "SQL injection",
      "Denial of service",
      "Man in the middle",
      "Pretexting sebagai bentuk rekayasa sosial",
      "Brute force"
    ],
    "answer": 3,
    "explanation": "Pretexting memakai skenario atau identitas palsu untuk memanipulasi korban agar memberikan akses atau informasi. Serangan ini memanfaatkan kepercayaan manusia, bukan celah teknis secara langsung."
  },
  {
    "id": "skb-prakom-060",
    "material": "manajemen-risiko-ti",
    "topic": "RPO dan RTO",
    "question": "Target RPO sebuah layanan adalah 2 jam. Cadangan data terakhir yang berhasil dibuat pukul 02.00, sedangkan insiden yang merusak data terjadi pukul 06.30. Penilaian yang benar adalah...",
    "options": [
      "Target tercapai karena jeda cadangan hanya 30 menit",
      "Target tercapai karena RPO mengukur lama perbaikan layanan",
      "Target tidak tercapai karena data yang berpotensi hilang mencakup 4,5 jam",
      "Target tidak dapat dinilai tanpa mengetahui jumlah pengguna",
      "Target tercapai apabila layanan dapat pulih dalam 2 jam setelah insiden"
    ],
    "answer": 2,
    "explanation": "RPO adalah batas maksimum kehilangan data yang dapat diterima, diukur mundur dari waktu insiden. Jeda dari pukul 02.00 sampai 06.30 adalah 4,5 jam sehingga melebihi target 2 jam."
  },
  {
    "id": "skb-prakom-061",
    "material": "manajemen-risiko-ti",
    "topic": "Disaster recovery",
    "question": "Fasilitas pemulihan bencana yang sudah memiliki perangkat, data yang terus disinkronkan, dan dapat mengambil alih layanan dalam waktu sangat singkat disebut...",
    "options": [
      "Hot site",
      "Cold site",
      "Ruang arsip dokumen kertas",
      "Lokasi pelatihan pengguna",
      "Gudang perangkat cadangan tanpa jaringan"
    ],
    "answer": 0,
    "explanation": "Hot site disiapkan dalam keadaan siap operasi dengan sistem dan data yang mutakhir. Fasilitas ini memberi waktu pemulihan tercepat, tetapi biayanya paling tinggi."
  },
  {
    "id": "skb-prakom-062",
    "material": "manajemen-risiko-ti",
    "topic": "Business continuity",
    "question": "Perbedaan utama rencana keberlangsungan bisnis dibandingkan rencana pemulihan bencana TI adalah...",
    "options": [
      "Rencana keberlangsungan bisnis hanya mengatur penggantian perangkat keras",
      "Rencana pemulihan bencana TI selalu mencakup komunikasi kepada seluruh pemangku kepentingan",
      "Rencana keberlangsungan bisnis tidak memerlukan prioritas proses kritis",
      "Rencana pemulihan bencana TI hanya dibuat setelah bencana terjadi",
      "Rencana keberlangsungan bisnis menjaga proses bisnis kritis tetap berjalan, termasuk orang, prosedur, dan komunikasi"
    ],
    "answer": 4,
    "explanation": "Pemulihan bencana TI berfokus pada pemulihan sistem dan data. Keberlangsungan bisnis lebih luas karena memastikan fungsi kritis organisasi tetap berjalan melalui pengaturan orang, proses, lokasi, dan komunikasi."
  },
  {
    "id": "skb-prakom-063",
    "material": "manajemen-risiko-ti",
    "topic": "Audit TI",
    "question": "Seorang auditor TI diminta mengaudit aplikasi yang sebelumnya ia rancang dan bangun sendiri. Tindakan yang paling sesuai dengan prinsip independensi adalah...",
    "options": [
      "Tetap mengaudit karena ia paling memahami aplikasi tersebut",
      "Mengalihkan penugasan kepada auditor lain yang tidak terlibat dalam pembangunan aplikasi",
      "Menghapus temuan yang berkaitan dengan rancangannya",
      "Meminta pengguna menandatangani persetujuan atas seluruh temuan",
      "Mengubah ruang lingkup agar bagian rancangannya tidak diperiksa"
    ],
    "answer": 1,
    "explanation": "Auditor tidak boleh menilai pekerjaan yang ia buat sendiri karena menimbulkan konflik kepentingan. Penugasan perlu dialihkan agar penilaian tetap objektif dan dapat dipercaya."
  },
  {
    "id": "skb-prakom-064",
    "material": "manajemen-risiko-ti",
    "topic": "UU PDP",
    "question": "Berdasarkan prinsip umum Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi, pernyataan yang paling tepat adalah...",
    "options": [
      "Data pribadi boleh diproses untuk tujuan apa pun setelah data terkumpul",
      "Subjek data tidak berhak mengetahui tujuan pemrosesan datanya",
      "Pengendali data tidak perlu menjaga keamanan data pribadi yang dikelolanya",
      "Pemrosesan data pribadi harus memiliki dasar yang sah dan subjek data memiliki hak atas datanya sesuai ketentuan",
      "Persetujuan subjek data membuat pengendali bebas membagikan data tanpa batas"
    ],
    "answer": 3,
    "explanation": "Pemrosesan data pribadi memerlukan dasar yang sah dan harus dilakukan secara terbatas sesuai tujuan. Subjek data juga memiliki hak-hak yang dilindungi, sedangkan pengendali wajib menjaga keamanan data."
  },
  {
    "id": "skb-prakom-065",
    "material": "manajemen-risiko-ti",
    "topic": "Analisis risiko kuantitatif",
    "question": "Kerugian tunggal yang diperkirakan dari satu insiden adalah Rp200.000.000 dan frekuensi kejadian diperkirakan 0,5 kali per tahun. Nilai kerugian tahunan yang diharapkan adalah...",
    "options": [
      "Rp400.000.000",
      "Rp200.000.500",
      "Rp100.000.000",
      "Rp50.000.000",
      "Rp20.000.000"
    ],
    "answer": 2,
    "explanation": "Kerugian tahunan yang diharapkan dihitung dari kerugian per kejadian dikali frekuensi tahunan. Hasilnya Rp200.000.000 dikali 0,5 sama dengan Rp100.000.000."
  },
  {
    "id": "skb-prakom-066",
    "material": "manajemen-risiko-ti",
    "topic": "Evaluasi risiko",
    "question": "Setelah mitigasi diterapkan, risiko residual sebuah sistem masih berada di atas selera risiko yang ditetapkan pimpinan. Langkah yang paling tepat adalah...",
    "options": [
      "Menambah perlakuan risiko atau mengeskalasi keputusan penerimaan risiko kepada pihak yang berwenang",
      "Menghapus risiko dari register agar laporan terlihat aman",
      "Menurunkan nilai dampak pada dokumen tanpa mengubah pengendalian",
      "Menganggap risiko selesai karena mitigasi sudah pernah dilakukan",
      "Memindahkan seluruh tanggung jawab kepada pengguna akhir"
    ],
    "answer": 0,
    "explanation": "Risiko residual yang melampaui selera risiko belum dapat diterima begitu saja. Organisasi perlu memperkuat perlakuan atau memperoleh keputusan penerimaan dari pihak yang memiliki kewenangan."
  },
  {
    "id": "skb-prakom-067",
    "material": "manajemen-risiko-ti",
    "topic": "Pemisahan tugas",
    "question": "Dalam aplikasi pembayaran, pegawai yang membuat pengajuan tidak dapat menyetujui pengajuannya sendiri dan persetujuan harus dilakukan pejabat lain. Pengendalian ini disebut...",
    "options": [
      "Enkripsi ujung ke ujung",
      "Pencadangan berkala",
      "Pemantauan ketersediaan layanan",
      "Klasifikasi data",
      "Pemisahan tugas"
    ],
    "answer": 4,
    "explanation": "Pemisahan tugas membagi tahapan kritis kepada orang yang berbeda agar satu orang tidak mengendalikan seluruh proses. Pengendalian ini mengurangi peluang kecurangan dan kesalahan yang tidak terdeteksi."
  },
  {
    "id": "skb-prakom-068",
    "material": "infrastruktur-ti",
    "topic": "Model OSI",
    "question": "Sebuah aplikasi mengirim data melalui TCP. Pada lapisan transport model OSI, data yang diteruskan ke lapisan network disebut apa dan informasi utama apa yang ditambahkan?",
    "options": [
      "Paket, dengan alamat IP sumber dan tujuan",
      "Segmen, dengan nomor port sumber dan tujuan",
      "Bit, dengan pola sinkronisasi fisik",
      "Data, dengan header HTTP",
      "Frame, dengan alamat MAC tujuan"
    ],
    "answer": 1,
    "explanation": "Lapisan transport membentuk segmen dan menambahkan nomor port untuk membedakan layanan aplikasi. Alamat IP ditambahkan di lapisan network, sedangkan alamat MAC ditambahkan di lapisan data link."
  },
  {
    "id": "skb-prakom-069",
    "material": "infrastruktur-ti",
    "topic": "TCP/IP",
    "question": "Perbedaan paling tepat antara TCP dan UDP untuk layanan video konferensi real time adalah...",
    "options": [
      "TCP memakai alamat MAC, UDP memakai alamat IP",
      "UDP menjamin semua paket sampai berurutan, TCP tidak",
      "TCP hanya bekerja di jaringan lokal, UDP hanya di internet",
      "TCP memakai handshake dan retransmisi sehingga lebih andal tetapi dapat menambah latensi, UDP lebih ringan tanpa jaminan pengiriman",
      "UDP selalu terenkripsi, TCP selalu tidak terenkripsi"
    ],
    "answer": 3,
    "explanation": "TCP bersifat connection oriented dengan acknowledgment dan retransmisi. UDP bersifat connectionless sehingga overhead kecil dan cocok untuk aplikasi real time yang lebih toleran terhadap kehilangan paket daripada keterlambatan."
  },
  {
    "id": "skb-prakom-070",
    "material": "infrastruktur-ti",
    "topic": "Subnetting CIDR",
    "question": "Jaringan 192.168.10.0/26 digunakan untuk satu unit kerja. Berapa jumlah host yang dapat dipakai dan berapa subnet mask-nya?",
    "options": [
      "62 host, mask 255.255.255.192",
      "30 host, mask 255.255.255.224",
      "64 host, mask 255.255.255.192",
      "126 host, mask 255.255.255.128",
      "62 host, mask 255.255.255.224"
    ],
    "answer": 0,
    "explanation": "Prefix /26 menyisakan 6 bit host sehingga total alamat 64, dikurangi alamat network dan broadcast menjadi 62 host. Mask /26 adalah 255.255.255.192."
  },
  {
    "id": "skb-prakom-071",
    "material": "infrastruktur-ti",
    "topic": "Subnetting CIDR",
    "question": "Sebuah host memiliki alamat 172.16.35.200/20. Alamat network dari host tersebut adalah...",
    "options": [
      "172.16.35.0",
      "172.16.48.0",
      "172.16.32.0",
      "172.16.0.0",
      "172.16.16.0"
    ],
    "answer": 2,
    "explanation": "Prefix /20 memiliki mask 255.255.240.0 sehingga blok oktet ketiga berukuran 16. Nilai 35 berada pada blok 32 sampai 47, jadi alamat networknya 172.16.32.0."
  },
  {
    "id": "skb-prakom-072",
    "material": "infrastruktur-ti",
    "topic": "DNS",
    "question": "Administrator ingin nama www.instansi.go.id menjadi alias dari server web utama bernama web01.instansi.go.id. Jenis record DNS yang paling tepat adalah...",
    "options": [
      "A",
      "AAAA",
      "MX",
      "TXT",
      "CNAME"
    ],
    "answer": 4,
    "explanation": "Record CNAME memetakan satu nama domain sebagai alias ke nama domain lain. Record A dan AAAA memetakan nama ke alamat IP, sedangkan MX dipakai untuk server email."
  },
  {
    "id": "skb-prakom-073",
    "material": "infrastruktur-ti",
    "topic": "DHCP",
    "question": "Urutan proses klien memperoleh alamat IP dari server DHCP yang benar adalah...",
    "options": [
      "Discover, Request, Offer, Ack",
      "Ack, Offer, Discover, Request",
      "Discover, Offer, Request, Ack",
      "Request, Offer, Discover, Ack",
      "Offer, Discover, Ack, Request"
    ],
    "answer": 2,
    "explanation": "Proses DHCP dikenal sebagai DORA, yaitu Discover, Offer, Request, lalu Acknowledgment. Klien menyiarkan Discover, server menawarkan alamat, klien meminta alamat tersebut, lalu server mengonfirmasinya."
  },
  {
    "id": "skb-prakom-074",
    "material": "infrastruktur-ti",
    "topic": "VLAN",
    "question": "Dua switch dihubungkan satu kabel dan harus membawa trafik VLAN 10, 20, dan 30 sekaligus. Konfigurasi port penghubung yang tepat adalah...",
    "options": [
      "Access port untuk VLAN 10 saja",
      "Port mirroring untuk semua VLAN",
      "Port dengan DHCP snooping saja",
      "Port agregasi tanpa konfigurasi VLAN",
      "Trunk port dengan penandaan IEEE 802.1Q"
    ],
    "answer": 4,
    "explanation": "Trunk port membawa banyak VLAN dalam satu tautan dengan tag IEEE 802.1Q. Access port umumnya hanya membawa satu VLAN untuk perangkat akhir."
  },
  {
    "id": "skb-prakom-075",
    "material": "infrastruktur-ti",
    "topic": "Routing dan Switching",
    "question": "Pernyataan yang paling tepat membedakan switch Layer 2 dan router adalah...",
    "options": [
      "Switch meneruskan frame berdasarkan alamat MAC dalam satu domain broadcast, router meneruskan paket berdasarkan alamat IP antarjaringan",
      "Switch selalu memberi alamat IP, router selalu memberi alamat MAC",
      "Switch bekerja di lapisan transport, router di lapisan aplikasi",
      "Router tidak dapat menghubungkan jaringan berbeda",
      "Switch dan router sama-sama hanya memakai nomor port TCP"
    ],
    "answer": 0,
    "explanation": "Switch Layer 2 memakai tabel MAC untuk meneruskan frame di jaringan lokal. Router memakai tabel routing berbasis alamat IP untuk menghubungkan jaringan yang berbeda."
  },
  {
    "id": "skb-prakom-076",
    "material": "infrastruktur-ti",
    "topic": "NAT",
    "question": "Banyak komputer dengan alamat privat 192.168.1.0/24 mengakses internet melalui satu alamat IP publik dengan membedakan nomor port sumber. Mekanisme ini disebut...",
    "options": [
      "Anycast routing",
      "Static NAT satu lawan satu",
      "Port forwarding masuk",
      "PAT atau NAT overload",
      "Proxy ARP"
    ],
    "answer": 3,
    "explanation": "PAT atau NAT overload memetakan banyak alamat privat ke satu alamat publik dengan membedakan port sumber. Cara ini umum dipakai router kantor dan rumah."
  },
  {
    "id": "skb-prakom-077",
    "material": "infrastruktur-ti",
    "topic": "Firewall",
    "question": "Firewall yang mengingat status koneksi sehingga paket balasan dari koneksi yang sah dapat diizinkan tanpa aturan masuk yang longgar disebut...",
    "options": [
      "Hub pasif",
      "Stateful inspection firewall",
      "Repeater",
      "Load balancer Layer 4",
      "Packet filtering stateless"
    ],
    "answer": 1,
    "explanation": "Stateful inspection firewall melacak status koneksi, misalnya sesi TCP yang sudah terbentuk. Dengan begitu trafik balasan yang terkait dapat diizinkan secara lebih aman dan spesifik."
  },
  {
    "id": "skb-prakom-078",
    "material": "infrastruktur-ti",
    "topic": "VPN",
    "question": "Kantor pusat dan kantor cabang perlu menghubungkan dua jaringan lokal secara aman melalui internet seolah satu jaringan privat. Solusi yang paling sesuai adalah...",
    "options": [
      "VLAN trunk antar kota tanpa enkripsi",
      "DHCP relay melalui internet",
      "NAT statis tanpa tunnel",
      "DNS tunneling untuk semua trafik",
      "VPN site to site dengan IPsec"
    ],
    "answer": 4,
    "explanation": "VPN site to site menghubungkan dua jaringan melalui tunnel terenkripsi, misalnya IPsec. Solusi ini cocok untuk komunikasi antar kantor yang bersifat tetap."
  },
  {
    "id": "skb-prakom-079",
    "material": "infrastruktur-ti",
    "topic": "Load Balancer",
    "question": "Aplikasi web memiliki server dengan kapasitas berbeda dan sebagian server sedang sibuk. Algoritma load balancing yang membagi permintaan ke server dengan koneksi aktif paling sedikit adalah...",
    "options": [
      "Least connections",
      "Round robin",
      "IP hash",
      "Random tanpa bobot",
      "First come first served"
    ],
    "answer": 0,
    "explanation": "Least connections mengarahkan permintaan baru ke server dengan jumlah koneksi aktif paling sedikit. Algoritma ini lebih adaptif daripada round robin ketika lama sesi antar server tidak sama."
  },
  {
    "id": "skb-prakom-080",
    "material": "infrastruktur-ti",
    "topic": "Virtualisasi",
    "question": "Hypervisor tipe 1 berbeda dari tipe 2 karena hypervisor tipe 1...",
    "options": [
      "Tidak membutuhkan CPU dan memori fisik",
      "Selalu lebih lambat karena dua lapis sistem operasi",
      "Berjalan langsung di atas perangkat keras dan umum dipakai di data center",
      "Berjalan di atas sistem operasi host seperti aplikasi biasa",
      "Hanya dapat menjalankan satu mesin virtual"
    ],
    "answer": 2,
    "explanation": "Hypervisor tipe 1 atau bare metal berjalan langsung di atas perangkat keras sehingga efisien untuk server. Hypervisor tipe 2 berjalan di atas sistem operasi host."
  },
  {
    "id": "skb-prakom-081",
    "material": "infrastruktur-ti",
    "topic": "Cloud Computing",
    "question": "Instansi memakai layanan email dan dokumen perkantoran yang seluruhnya dikelola penyedia melalui browser tanpa mengelola server maupun aplikasi. Model layanan tersebut adalah...",
    "options": [
      "Colocation",
      "IaaS",
      "PaaS",
      "SaaS",
      "On premise"
    ],
    "answer": 3,
    "explanation": "SaaS menyediakan aplikasi siap pakai yang dikelola penyedia. Pada IaaS pengguna mengelola sistem operasi dan aplikasi di atas infrastruktur virtual, sedangkan PaaS menyediakan platform untuk mengembangkan aplikasi."
  },
  {
    "id": "skb-prakom-082",
    "material": "infrastruktur-ti",
    "topic": "Data Center",
    "question": "Konfigurasi daya dan pendinginan N+1 di data center berarti...",
    "options": [
      "Semua perangkat memakai satu UPS yang sama tanpa redundansi",
      "Ada satu unit cadangan ekstra di luar kebutuhan minimum sehingga kegagalan satu unit masih dapat ditoleransi",
      "Setiap rak hanya boleh berisi satu server",
      "Pendinginan dimatikan saat beban rendah",
      "Tidak ada cadangan sama sekali"
    ],
    "answer": 1,
    "explanation": "N+1 berarti kebutuhan minimum N unit ditambah satu unit cadangan. Jika satu unit gagal atau dirawat, unit cadangan menjaga layanan tetap berjalan."
  },
  {
    "id": "skb-prakom-083",
    "material": "infrastruktur-ti",
    "topic": "Sistem Operasi Server",
    "question": "Di server Linux, perintah chmod 640 berkas.txt memberikan izin...",
    "options": [
      "Semua pengguna baca tulis eksekusi",
      "Pemilik eksekusi saja, grup tulis, pihak lain baca",
      "Pemilik baca saja, grup baca tulis, pihak lain eksekusi",
      "Tidak ada izin untuk siapa pun",
      "Pemilik baca tulis, grup baca, pihak lain tanpa izin"
    ],
    "answer": 4,
    "explanation": "Angka 6 berarti baca dan tulis untuk pemilik, 4 berarti baca untuk grup, dan 0 berarti tanpa izin untuk pihak lain. Skema ini membatasi akses berkas secara lebih aman."
  },
  {
    "id": "skb-prakom-084",
    "material": "infrastruktur-ti",
    "topic": "Monitoring Jaringan",
    "question": "Pengguna mengeluh aplikasi lambat padahal bandwidth tautan besar. Hasil ukur menunjukkan latensi 280 ms, jitter tinggi, dan packet loss 4 persen. Kesimpulan paling tepat adalah...",
    "options": [
      "Jitter hanya terjadi pada jaringan kabel",
      "Latensi diukur dalam satuan Mbps",
      "Masalah utama bukan kapasitas saja, melainkan kualitas jalur berupa latensi, jitter, dan kehilangan paket",
      "Bandwidth besar selalu menjamin aplikasi real time lancar",
      "Packet loss tidak berpengaruh pada TCP maupun UDP"
    ],
    "answer": 2,
    "explanation": "Bandwidth menunjukkan kapasitas, sedangkan latensi, jitter, dan packet loss menunjukkan kualitas pengiriman yang dapat dipantau antara lain lewat SNMP. Aplikasi interaktif dan real time sangat sensitif terhadap ketiga parameter kualitas tersebut."
  },
  {
    "id": "skb-prakom-085",
    "material": "sistem-informasi-multimedia",
    "topic": "SDLC dan Agile",
    "question": "Kebutuhan pengguna belum stabil dan prioritas fitur sering berubah setelah umpan balik. Pendekatan pengembangan yang paling sesuai adalah...",
    "options": [
      "Agile iteratif dengan rilis bertahap dan evaluasi berkala, misalnya Scrum",
      "Waterfall kaku dengan seluruh kebutuhan dibekukan di awal",
      "Langsung coding tanpa analisis dan pengujian",
      "Big bang deployment tanpa uji pengguna",
      "Model sekali jadi tanpa dokumentasi perubahan"
    ],
    "answer": 0,
    "explanation": "Agile cocok untuk kebutuhan yang berubah karena pekerjaan dibagi iterasi pendek dan dievaluasi bersama pengguna. Waterfall lebih cocok bila kebutuhan sudah jelas dan stabil sejak awal."
  },
  {
    "id": "skb-prakom-086",
    "material": "sistem-informasi-multimedia",
    "topic": "Analisis Kebutuhan",
    "question": "Manakah yang termasuk kebutuhan nonfungsional pada sistem layanan perizinan?",
    "options": [
      "Sistem mengirim notifikasi status permohonan",
      "Sistem dapat mencetak tanda terima permohonan",
      "Petugas dapat memverifikasi berkas pemohon",
      "Halaman utama harus termuat kurang dari 3 detik pada beban normal",
      "Pemohon dapat mengunggah dokumen PDF"
    ],
    "answer": 3,
    "explanation": "Kebutuhan nonfungsional menjelaskan kualitas atau batasan sistem, seperti kinerja, keamanan, dan ketersediaan. Opsi lain menjelaskan fungsi yang dilakukan sistem."
  },
  {
    "id": "skb-prakom-087",
    "material": "sistem-informasi-multimedia",
    "topic": "UML Use Case",
    "question": "Dalam diagram use case, relasi include dipakai ketika...",
    "options": [
      "Aktor mewarisi aktor lain",
      "Use case hanya kadang memperluas perilaku pada kondisi tertentu",
      "Dua kelas memiliki hubungan kepemilikan",
      "Objek mengirim pesan secara berurutan",
      "Satu use case selalu menjalankan use case lain sebagai bagian wajib dari perilakunya"
    ],
    "answer": 4,
    "explanation": "Relasi include menunjukkan perilaku bersama yang selalu dijalankan sebagai bagian dari use case utama, misalnya login sebelum transaksi. Relasi extend bersifat opsional dan bergantung kondisi."
  },
  {
    "id": "skb-prakom-088",
    "material": "sistem-informasi-multimedia",
    "topic": "UML Sequence Diagram",
    "question": "Pada sequence diagram, garis putus-putus vertikal di bawah objek dan panah horizontal antarobjek berturut-turut menunjukkan...",
    "options": [
      "Entitas dan relasi basis data",
      "Lifeline dan pesan yang dikirim menurut urutan waktu",
      "Aktor dan batas sistem",
      "Node dan artefak deployment",
      "Kelas dan atribut"
    ],
    "answer": 1,
    "explanation": "Sequence diagram menekankan urutan pesan antarobjek dari waktu ke waktu. Lifeline menunjukkan keberadaan objek, sedangkan panah horizontal menunjukkan pesan."
  },
  {
    "id": "skb-prakom-089",
    "material": "sistem-informasi-multimedia",
    "topic": "UML Class Diagram",
    "question": "Satu kelas Dosen dapat mengampu banyak kelas MataKuliah, dan satu MataKuliah dapat diampu banyak Dosen. Multiplisitas yang tepat pada kedua ujung asosiasi adalah...",
    "options": [
      "* dan *",
      "1 dan 1",
      "1 dan 0..1",
      "0..1 dan 1",
      "1..* dan 0"
    ],
    "answer": 0,
    "explanation": "Hubungan banyak ke banyak ditandai multiplisitas bintang pada kedua ujung asosiasi. Dalam basis data relasional hubungan ini biasanya diwujudkan dengan tabel penghubung."
  },
  {
    "id": "skb-prakom-090",
    "material": "sistem-informasi-multimedia",
    "topic": "ERD",
    "question": "Relasi banyak ke banyak antara Mahasiswa dan MataKuliah pada perancangan basis data relasional sebaiknya diwujudkan menjadi...",
    "options": [
      "Satu kolom berisi daftar kode mata kuliah dipisah koma",
      "Menghapus salah satu entitas",
      "Menambah atribut yang sama di kedua tabel tanpa kunci",
      "Satu tabel besar tanpa normalisasi",
      "Tabel penghubung, misalnya KRS, dengan kunci asing ke kedua tabel"
    ],
    "answer": 4,
    "explanation": "Tabel penghubung menyimpan pasangan kunci dari kedua entitas dan dapat menampung atribut relasi seperti semester dan nilai. Cara ini menjaga integritas dan menghindari data berulang dalam satu kolom."
  },
  {
    "id": "skb-prakom-091",
    "material": "sistem-informasi-multimedia",
    "topic": "Pengujian Perangkat Lunak",
    "question": "Urutan tingkat pengujian yang paling tepat dari yang terkecil ke penerimaan pengguna adalah...",
    "options": [
      "Integration testing, UAT, unit testing, system testing",
      "UAT saja sudah mencakup semua tingkat",
      "Unit testing, integration testing, system testing, UAT",
      "UAT, integration testing, unit testing",
      "System testing, unit testing, UAT, integration testing"
    ],
    "answer": 2,
    "explanation": "Unit testing menguji komponen kecil, integration testing menguji gabungan modul, system testing menguji sistem utuh, lalu UAT memastikan sistem diterima pengguna. Urutan ini menemukan cacat sedini mungkin."
  },
  {
    "id": "skb-prakom-092",
    "material": "sistem-informasi-multimedia",
    "topic": "Black Box dan White Box",
    "question": "Pengujian yang memeriksa cabang dan jalur logika di dalam kode sumber disebut..., sedangkan pengujian berbasis masukan dan keluaran tanpa melihat kode disebut...",
    "options": [
      "Alpha, beta",
      "Black box, white box",
      "UAT, unit testing",
      "White box, black box",
      "Regression, smoke testing"
    ],
    "answer": 3,
    "explanation": "White box testing memakai struktur internal kode, misalnya cakupan cabang. Black box testing menilai perilaku dari sudut pandang spesifikasi, masukan, dan keluaran."
  },
  {
    "id": "skb-prakom-093",
    "material": "sistem-informasi-multimedia",
    "topic": "Kompleksitas Algoritma",
    "question": "Pencarian biner pada larik terurut berukuran n memiliki kompleksitas waktu rata-rata...",
    "options": [
      "O(1)",
      "O(n)",
      "O(n log n)",
      "O(n kuadrat)",
      "O(log n)"
    ],
    "answer": 4,
    "explanation": "Pencarian biner membagi ruang pencarian menjadi separuh pada setiap langkah. Karena itu jumlah langkah sebanding dengan logaritma basis dua dari n."
  },
  {
    "id": "skb-prakom-094",
    "material": "sistem-informasi-multimedia",
    "topic": "Stack dan Queue",
    "question": "Fitur undo pada editor dan antrean cetak dokumen berturut-turut paling tepat memakai struktur data...",
    "options": [
      "Stack dan queue",
      "Queue dan stack",
      "Keduanya stack",
      "Keduanya queue",
      "Graf dan pohon"
    ],
    "answer": 0,
    "explanation": "Undo memakai prinsip LIFO pada stack karena aksi terakhir yang dibatalkan lebih dulu. Antrean cetak memakai prinsip FIFO pada queue karena dokumen yang masuk lebih dulu dicetak lebih dulu."
  },
  {
    "id": "skb-prakom-095",
    "material": "sistem-informasi-multimedia",
    "topic": "Sorting",
    "question": "Pernyataan yang benar tentang merge sort adalah...",
    "options": [
      "Hanya bekerja pada data yang sudah terurut",
      "Tidak membagi data menjadi bagian yang lebih kecil",
      "Kompleksitasnya O(n log n) pada kasus terbaik, rata-rata, dan terburuk, tetapi butuh memori tambahan",
      "Kompleksitas terburuknya O(n kuadrat) dan tidak stabil",
      "Selalu O(n) untuk semua data"
    ],
    "answer": 2,
    "explanation": "Merge sort membagi data, mengurutkan bagian, lalu menggabungkannya sehingga kompleksitasnya O(n log n). Kelemahannya adalah kebutuhan memori tambahan untuk proses penggabungan."
  },
  {
    "id": "skb-prakom-096",
    "material": "sistem-informasi-multimedia",
    "topic": "API REST",
    "question": "Untuk memperbarui sebagian field sumber daya yang sudah ada, misalnya hanya mengubah nomor telepon pengguna, metode HTTP yang paling tepat adalah...",
    "options": [
      "POST untuk semua perubahan",
      "PATCH",
      "PUT yang selalu mengganti seluruh representasi",
      "DELETE",
      "GET"
    ],
    "answer": 1,
    "explanation": "PATCH dipakai untuk pembaruan sebagian sumber daya. PUT umumnya mengganti seluruh representasi sumber daya, sedangkan GET hanya mengambil data."
  },
  {
    "id": "skb-prakom-097",
    "material": "sistem-informasi-multimedia",
    "topic": "Kode Status HTTP",
    "question": "Pengguna sudah login tetapi tidak memiliki hak mengakses laporan khusus pimpinan. Kode status HTTP yang paling tepat adalah...",
    "options": [
      "200 OK",
      "201 Created",
      "401 Unauthorized",
      "500 Internal Server Error",
      "403 Forbidden"
    ],
    "answer": 4,
    "explanation": "Kode 403 berarti server memahami permintaan tetapi menolak karena hak akses tidak cukup. Kode 401 dipakai bila autentikasi belum ada atau tidak valid."
  },
  {
    "id": "skb-prakom-098",
    "material": "sistem-informasi-multimedia",
    "topic": "Version Control Git",
    "question": "Dua pengembang mengubah baris yang sama pada berkas yang sama di cabang berbeda, lalu penggabungan cabang menimbulkan...",
    "options": [
      "Push otomatis ke cabang utama tanpa pemeriksaan",
      "Penghapusan otomatis seluruh riwayat commit",
      "Perubahan alamat remote menjadi lokal",
      "Merge conflict yang harus diselesaikan manual sebelum commit hasil gabungan",
      "Konversi berkas menjadi biner"
    ],
    "answer": 3,
    "explanation": "Git tidak dapat memutuskan sendiri perubahan yang bertentangan pada baris yang sama sehingga terjadi merge conflict. Pengembang harus memilih atau menggabungkan isi yang benar lalu menandai konflik selesai."
  },
  {
    "id": "skb-prakom-099",
    "material": "sistem-informasi-multimedia",
    "topic": "SIG atau GIS",
    "question": "Dalam Sistem Informasi Geografis, data batas kecamatan yang disimpan sebagai poligon beserta atribut nama dan jumlah penduduk termasuk model data...",
    "options": [
      "Vektor, karena memakai titik, garis, atau poligon dengan atribut",
      "Raster, karena selalu berupa piksel",
      "Audio, karena memiliki gelombang",
      "Teks bebas tanpa koordinat",
      "Video, karena berubah menurut waktu"
    ],
    "answer": 0,
    "explanation": "Model vektor merepresentasikan objek geografis sebagai titik, garis, dan poligon yang terhubung dengan atribut. Model raster memakai grid sel atau piksel, misalnya untuk citra satelit."
  },
  {
    "id": "skb-prakom-100",
    "material": "sistem-informasi-multimedia",
    "topic": "Multimedia dan Kompresi",
    "question": "Arsip foto resmi beresolusi penuh perlu disimpan tanpa kehilangan detail sama sekali, sedangkan foto untuk web perlu ukuran kecil dengan sedikit penurunan kualitas yang masih diterima. Pilihan format citra yang paling tepat berturut-turut adalah...",
    "options": [
      "GIF untuk arsip foto penuh, BMP untuk web",
      "MP4 untuk arsip, AVI untuk web",
      "PNG atau TIFF lossless untuk arsip, JPEG lossy untuk web",
      "JPEG kualitas rendah dan PNG",
      "MP3 untuk arsip, WAV untuk web"
    ],
    "answer": 2,
    "explanation": "Format lossless seperti PNG dan TIFF mempertahankan detail dan resolusi asli sehingga cocok untuk arsip. JPEG memakai kompresi lossy yang membuang sebagian detail demi ukuran berkas lebih kecil untuk web, berbeda dari format audio seperti MP3 atau video seperti MP4."
  }
];
