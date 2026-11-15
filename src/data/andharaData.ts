export interface ProductItem {
  id: string;
  name: string;
  category: 'kemeja' | 'kampus' | 'jaket' | 'kaos' | 'jersey' | 'seragam';
  description: string;
  recommendedFabrics: string[];
  minOrder: string;
  image: string;
  features: string[];
  tag?: string;
}

export interface FacilityItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  specs: string[];
  image: string;
  iconName: string;
}

export interface FacilityVideoItem {
  id: string;
  title: string;
  tag: string;
  duration: string;
  facilityId: string;
  videoUrl: string;
  poster: string;
  description: string;
}

export interface FabricItem {
  name: string;
  category: string;
  characteristics: string;
  bestFor: string;
  durability: number; // 1-5
  breathability: number; // 1-5
}

export const COMPANY_INFO = {
  name: "CV ANDHARA KONVEKSI",
  tagline: "Spesialis Seragam, Jas Almamater, Kaos & Jersey Tangan Pertama",
  city: "Cirebon, Jawa Barat",
  address: "Griya Caraka Jalan Bugenvil 2 Kec. Kedawung, Kabupaten Cirebon, Jawa Barat 45153",
  whatsapp: "628122468198",
  whatsappFormatted: "+62 812-2468-198",
  email: "marketing@andharakonveksi.com",
  instagram: "@andharakonveksi",
  businessHours: "Senin - Sabtu: 08.00 - 17.00 WIB",
  legalitas: "CV Resmi & Berizin Usaha (Bisa Terbit Faktur Pajak / Invoice Instansi)",
  stats: [
    { label: "Pcs Seragam Terproduksi", value: "250.000+" },
    { label: "Kampus & Instansi Mitra", value: "180+" },
    { label: "Fasilitas Mesin In-House", value: "100% Milik Sendiri" },
    { label: "Jaminan On-Time Delivery", value: "99.2%" },
  ]
};

export const FACILITIES: FacilityItem[] = [
  {
    id: "bordir",
    title: "Mesin Bordir Komputer Otomatis",
    subtitle: "Multi-Head High Speed Computerized Embroidery",
    description: "Menggunakan mesin bordir komputer modern dengan kerapatan benang tinggi dan presisi pixel-perfect. Mampu mengerjakan ribuan logo badge kampus, kemeja PDH, dan jas almamater dalam hitungan hari.",
    badge: "Presisi & Rapi",
    specs: ["Kerapatan benang rapat & tidak berkerut", "Mendukung detail logo rumit & gradasi", "Kapasitas hingga 1.500 pcs/minggu"],
    image: "/images/workshop/mesin-bordir-tajima.jpg",
    iconName: "Cpu"
  },
  {
    id: "sublime",
    title: "Mesin Sublime Full Printing",
    subtitle: "High Definition Digital Fabric Printing",
    description: "Teknologi cetak sublimasi langsung ke serat kain poliester / dry-fit dengan tinta bersertifikasi OEKO-TEX. Menghasilkan warna tajam, gradasi hidup, anti-luntur, dan pori kain tetap adem bernapas.",
    badge: "Warna Abadi Anti-Luntur",
    specs: ["Cetak 300+ DPI resolusi tinggi", "Warna meresap ke serat kain (bukan timbul)", "Khusus Jersey Olahraga & Jaket Printing"],
    image: "/images/workshop/mesin-printing-sublim.jpg",
    iconName: "Printer"
  },
  {
    id: "dtf",
    title: "Mesin Sablon Digital DTF (Direct to Film)",
    subtitle: "Cetak Sablon Full Color Tanpa Batasan Desain",
    description: "Solusi sablon modern untuk kaos, polo, dan hoodie dengan hasil cetak gradasi multi-warna, teks kecil presisi, dan elastisitas tinggi tanpa perlu film manual.",
    badge: "Full Color & Detail Tajam",
    specs: ["Tekstur lembut & fleksibel", "Bisa satuan maupun partai ribuan pcs", "Tahan cuci mesin berulang kali"],
    image: "/images/workshop/workshop-embroidery.jpg",
    iconName: "Layers"
  },
  {
    id: "plastisol",
    title: "Meja Sablon Manual Plastisol & Rubber",
    subtitle: "Standar Sablon Distro & Kaos Komunitas Awet",
    description: "Sablon manual meja presisi dengan tinta plastisol curing panas dan rubber elastis. Memberikan handfeel tebal, solid, dan daya rekat permanen untuk kaos event dan merchandise.",
    badge: "Standar Distro Premium",
    specs: ["Tinta import daya tahan 3+ tahun", "Hasil sablon tebal & timbul elegan", "Cocok untuk order kuantitas masal"],
    image: "/images/workshop/workshop-cutting.jpg",
    iconName: "Palette"
  },
  {
    id: "jahit",
    title: "Line Mesin Jahit High-Speed & Overdeck",
    subtitle: "Konstruksi Jahitan Rantai Garment Ekspor",
    description: "Didukung puluhan operator jahit berpengalaman dengan mesin jahit lockstitch otomatis, obras benang 4/5, overdeck rantai, dan mesin pasang kancing industri.",
    badge: "Jahitan Rantai Standar Garment",
    specs: ["Jahitan stik balik & obras rapi luar dalam", "Quality Control 3 tahap sebelum packing", "Pola pas di badan (Asian sizing fit)"],
    image: "/images/workshop/workshop-sewing.webp",
    iconName: "Scissors"
  }
];

export const FACILITY_VIDEOS: FacilityVideoItem[] = [
  {
    id: "sublime-printing",
    title: "Mesin Sublime Printing & DTF",
    tag: "Printing Full Color",
    duration: "00:30",
    facilityId: "sublime",
    videoUrl: "/videos/fasilitas-sublime-printing.mp4",
    poster: "/images/workshop/mesin-printing-sublim.jpg",
    description: "Proses cetak desain full color di ruang digital printing CV. Andhara menggunakan mesin sublime industri Mimaki JV150-160 berkecepatan tinggi."
  },
  {
    id: "dtf-studio",
    title: "Area Sablon Digital DTF & Curing",
    tag: "Teknologi DTF",
    duration: "00:27",
    facilityId: "dtf",
    videoUrl: "/videos/fasilitas-dtf-studio.mp4",
    poster: "/images/workshop/workshop-cutting.jpg",
    description: "Tur line sablon digital DTF lengkap dengan mesin cetak format lebar, mesin shaker oven curing otomatis, hingga meja kontrol warna."
  },
  {
    id: "sablon-meja",
    title: "Meja Sablon Manual & Mesin Bordir",
    tag: "Plastisol & Rubber",
    duration: "00:28",
    facilityId: "plastisol",
    videoUrl: "/videos/fasilitas-sablon-meja.mp4",
    poster: "/images/workshop/workshop-embroidery.jpg",
    description: "Pengerjaan sablon manual presisi di meja panjang untuk pesanan partai besar, berdampingan langsung dengan barisan mesin bordir komputer multi-head."
  },
  {
    id: "sablon-rotary",
    title: "Sablon Rotary Press & Bordir Multi-Head",
    tag: "Kapasitas Massal",
    duration: "01:03",
    facilityId: "bordir",
    videoUrl: "/videos/fasilitas-sablon-rotary.mp4",
    poster: "/images/workshop/mesin-bordir-tajima.jpg",
    description: "Aksi operator mengoperasikan mesin sablon rotary multi-screen untuk mengejar target produksi seragam sekaligus melihat deretan mesin bordir komputer otomatis."
  }
];

export const PRODUCTS: ProductItem[] = [
  {
    id: "pdh-pdl",
    name: "Kemeja PDH / PDL / Korsa Organisasi",
    category: "kemeja",
    description: "Kemeja dinas harian kampus, BEM, kantor perusahaan, dan komunitas dengan bordir komputer presisi, ventilasi punggung, dan saku fungsional.",
    recommendedFabrics: ["American Drill 1919", "Nagata Drill", "Japan Drill", "Tropical"],
    minOrder: "24 Pcs",
    image: "/images/catalog/kemeja-pdh-pdl.jpg?v=andhara",
    features: ["Bordir Komputer Presisi 3-4 Posisi", "Kancing Berlogo Custom (Opsional)", "Skoder Pundak & Pengait Lengan"],
    tag: "Paling Populer"
  },
  {
    id: "jas-almamater",
    name: "Jas Almamater Kampus & Sekolah",
    category: "kampus",
    description: "Produksi jas almamater untuk universitas, institut, dan OSIS SMA/SMK dengan potongan semi-formal rapi, furing adem, dan logo kampus bordir komputer.",
    recommendedFabrics: ["High Twist Premium", "American Drill", "Kain Belini / Oxford"],
    minOrder: "50 Pcs",
    image: "/images/catalog/jas-almamater.jpg?v=andhara",
    features: ["Lapisan Furing Asahi Adem", "Busa Pundak Tegak Proporsional", "Bordir Emblem Kampus Rapi"],
    tag: "Spesialis Kampus"
  },
  {
    id: "wearpack-safety",
    name: "Wearpack Safety K3 & Coverall Proyek",
    category: "seragam",
    description: "Wearpack safety terusan (coverall) & stelan safety lapangan untuk tambang, pabrik, bengkel, dan teknisi proyek dengan pita reflektor scotlite menyala.",
    recommendedFabrics: ["American Drill 1919", "Japan Drill", "Ripstop Tornado", "Twill Cotton"],
    minOrder: "24 Pcs",
    image: "/images/catalog/knv-005.jpg?v=andhara",
    features: ["Pita Reflektor Scotlite 3M Menyala", "Resleting Besi Double Slider & Bar-Tack", "Bordir Komputer Logo K3 & Bendera RI"],
    tag: "Standar K3 Safety"
  },
  {
    id: "jaket-varsity",
    name: "Jaket Varsity & Jaket Bomber",
    category: "jaket",
    description: "Jaket ikonik varsity kombinasi fleece tebal dengan lengan kulit sintetis / oscar, dilengkapi bordir handuk (chenille embroidery) atau bordir komputer.",
    recommendedFabrics: ["Cotton Fleece 280-330 gsm", "Kulit Sintetis Oscar / PU", "Taslan JN / Parasut Milky"],
    minOrder: "24 Pcs",
    image: "/images/catalog/jaket.jpg?v=andhara",
    features: ["Bordir Chenille (Bordir Handuk)", "Rib Leher & Manset Salur Tebal", "Furing Hangat Quilted / Dakron"],
    tag: "Tren Komunitas"
  },
  {
    id: "jersey-sublime",
    name: "Jersey Olahraga Full Sublime Printing",
    category: "jersey",
    description: "Jersey futsal, sepakbola, basket, badminton, running, dan e-sport dengan cetak full printing sublime. Desain bebas tanpa batasan corak dan warna.",
    recommendedFabrics: ["Dry-Fit Milano", "Dry-Fit Brazil", "Dry-Fit Benzema", "Dry-Fit Nike"],
    minOrder: "12 Pcs",
    image: "/images/catalog/jersey-futsal.jpg?v=andhara",
    features: ["Full Printing Depan-Belakang-Lengan", "Gratis Custom Nama & Nomor Punggung", "Bahan Cepat Kering (Quick Dry)"],
    tag: "Anti Luntur"
  },
  {
    id: "kaos-sablon",
    name: "Kaos Sablon Distro & Event",
    category: "kaos",
    description: "Kaos oblong, oversize fit, maupun polo shirt untuk seragam panitia, gathering keluarga, merchandise, dan brand clothing.",
    recommendedFabrics: ["Cotton Combed 24s & 30s Reaktif", "Lacoste Pique CVC"],
    minOrder: "24 Pcs",
    image: "/images/catalog/kaos-oblong.jpg?v=andhara",
    features: ["Sablon DTF High-Res atau Plastisol", "Jahitan Rantai Pundak Standar Distro", "Bahan 100% Katun Adem Menyerap Keringat"],
  },
  {
    id: "seragam-olahraga",
    name: "Setelan Training & Olahraga Sekolah",
    category: "seragam",
    description: "Setelan training olahraga kaos plus celana lotto/diadora untuk instansi pemerintah, BUMN, SD, SMP, SMA, dan universitas.",
    recommendedFabrics: ["Kaos PE / TC Tebal", "Celana Lotto Super / Diadora", "Dry-Fit"],
    minOrder: "30 Pcs",
    image: "/images/catalog/stelan-olahraga-sma.jpg?v=andhara",
    features: ["Setelan Training Tahan Robek", "Warna Cerah Awet Dicuci", "Bordir & Sablon Identitas Sekolah / Instansi"],
  },
  {
    id: "rompi-tactical",
    name: "Rompi Lapangan Tactical & Komunitas",
    category: "seragam",
    description: "Rompi lapangan organisasi dengan banyak saku (tactical vest), rompi dinas, dan rompi relawan dengan furing jaring adem dan bahan tahan gesekan.",
    recommendedFabrics: ["Ripstop Tornado", "American Drill", "Taslan Milky"],
    minOrder: "24 Pcs",
    image: "/images/catalog/rompi.jpg?v=andhara",
    features: ["Multi-Pocket Fungsional Serbaguna", "Furing Jaring Adem Anti Gerah", "Bordir Komputer & Velcro Custom"],
  }
];

export const FABRICS: FabricItem[] = [
  {
    name: "American Drill (1919)",
    category: "Kemeja PDH / PDL / Wearpack",
    characteristics: "Serat sedang miring, permukaan halus, tidak mudah kusut, warna awet tahan lama.",
    bestFor: "Pilihan utama kemeja PDH kampus, seragam kantor, dan organisasi formal.",
    durability: 5,
    breathability: 4
  },
  {
    name: "Nagata Drill",
    category: "Kemeja PDH / Korsa Premium",
    characteristics: "Kandungan katun lebih banyak, lebih lembut di kulit, serat tebal namun adem dipakai seharian.",
    bestFor: "Kemeja PDH BEM, instansi pemerintahan, dan jaket semi-formal.",
    durability: 5,
    breathability: 5
  },
  {
    name: "High Twist Premium",
    category: "Jas Almamater / Blazer",
    characteristics: "Kain semi-wol dengan kilau elegan, permukaan licin rapi, tidak mudah lecek saat disimpan.",
    bestFor: "Jas almamater universitas, jas lab, dan seragam blazer formal.",
    durability: 5,
    breathability: 4
  },
  {
    name: "Cotton Combed 24s / 30s",
    category: "Kaos Sablon & Event",
    characteristics: "100% serat kapas murni reaktif, sangat menyerap keringat, halus, dan tidak berbulu.",
    bestFor: "Kaos gathering, kaos panitia kampus, merchandise clothing distro.",
    durability: 4,
    breathability: 5
  },
  {
    name: "Dry-Fit Milano / Brazil",
    category: "Jersey Printing Olahraga",
    characteristics: "Pori-pori mikro sirkulasi udara (breathable), super lentur, cepat kering dari keringat.",
    bestFor: "Jersey futsal, sepakbola, basket, gowes, e-sport, dan running.",
    durability: 5,
    breathability: 5
  },
  {
    name: "Cotton Fleece Tebal (280-330)",
    category: "Jaket Varsity / Hoodie",
    characteristics: "Bagian dalam berbulu lembut penghangat, luar halus padat, tidak melar saat dicuci.",
    bestFor: "Jaket varsity angkatan, hoodie kelas, dan jaket komunitas motor.",
    durability: 5,
    breathability: 4
  }
];

export const ORDER_STEPS = [
  {
    step: "01",
    title: "Konsultasi & Penawaran",
    description: "Kirim konsep desain atau diskusikan kebutuhan seragam Anda melalui WhatsApp. Tim CS kami akan menghitungkan estimasi harga terbaik sesuai budget."
  },
  {
    step: "02",
    title: "Mockup Desain & Uang Muka (DP)",
    description: "Kami buatkan visual mockup 3D seragam Anda untuk disetujui. Setelah desain fix dan DP masuk, pesanan langsung masuk jadwal antrean produksi."
  },
  {
    step: "03",
    title: "Produksi In-House & QC Ketat",
    description: "Pola cutting, bordir komputer, sablon, jahit rantai hingga finishing diselesaikan di workshop kami sendiri dengan pemeriksaan kualitas 3 tahap."
  },
  {
    step: "04",
    title: "Pelunasan & Pengiriman Aman",
    description: "Barang difoto/divideo sebelum dikirim. Setelah pelunasan, paket dipacking rapi dan dikirim via ekspedisi kargo cepat ke alamat Anda."
  }
];

export const FAQS = [
  {
    q: "Apakah CV Andhara Konveksi benar-benar memiliki mesin dan workshop sendiri di Cirebon?",
    a: "Benar sekali! Kami adalah produsen konveksi tangan pertama berbadan hukum CV resmi. Semua pengerjaan mulai dari bordir komputer, sablon DTF & plastisol, sublime printing hingga penjahitan dikerjakan langsung di workshop kami di Cirebon. Klien juga diperbolehkan datang langsung untuk cek workshop & sampel bahan."
  },
  {
    q: "Berapa minimal pemesanan (MOQ) di CV Andhara Konveksi?",
    a: "Minimal pemesanan umum adalah 24 pcs (2 lusin) untuk kemeja PDH, jaket, dan kaos. Untuk jersey sublime custom mulai 12 pcs, sedangkan untuk jas almamater dan seragam batik mulai dari 50 pcs."
  },
  {
    q: "Bagaimana jika kami belum memiliki file desain pakaian?",
    a: "Jangan khawatir! Tim desainer profesional kami siap membantu membuatkan mockup visual seragam secara GRATIS sampai Anda setuju sebelum proses produksi massal dimulai."
  },
  {
    q: "Berapa lama estimasi waktu pengerjaan seragam?",
    a: "Waktu pengerjaan standar berkisar antara 10 hingga 21 hari kerja tergantung jumlah kuantitas dan kerumitan desain. Untuk kebutuhan acara mendesak (deadline cepat/kilat), kami memiliki layanan express khusus."
  },
  {
    q: "Apakah melayani pengiriman ke luar kota Cirebon?",
    a: "Ya, kami melayani pemesanan dari seluruh Indonesia (Jawa, Sumatera, Kalimantan, Sulawesi, hingga Papua). Kami bekerjasama dengan berbagai kargo darat, laut, dan udara terpercaya (Indah Cargo, J&T Cargo, KALOG, Baraka, Dakota) dengan ongkos kirim bersahabat."
  }
];

export interface ClientItem {
  id: string;
  name: string;
  category: 'instansi' | 'perusahaan' | 'kampus' | 'sekolah';
  categoryLabel: string;
  logo: string;
  description: string;
}

export const CLIENTS: ClientItem[] = [
  // 1. Instansi & BUMN (25 Klien)
  {
    id: 'pln',
    name: 'PT PLN (Persero)',
    category: 'instansi',
    categoryLabel: 'BUMN Energi',
    logo: '/images/clients/logo-pln.svg',
    description: 'Seragam Dinas Lapangan & Kemeja Proyek',
  },
  {
    id: 'pertamina',
    name: 'PT Pertamina (Persero)',
    category: 'instansi',
    categoryLabel: 'BUMN Migas',
    logo: '/images/clients/logo-pertamina.svg',
    description: 'Wearpack & Kemeja PDH Safety',
  },
  {
    id: 'mandiri',
    name: 'PT Bank Mandiri (Persero) Tbk',
    category: 'instansi',
    categoryLabel: 'BUMN Perbankan',
    logo: '/images/clients/logo-mandiri.svg',
    description: 'Polo Shirt & Jaket Event Mandiri',
  },
  {
    id: 'bri',
    name: 'PT Bank Rakyat Indonesia (Persero) Tbk',
    category: 'instansi',
    categoryLabel: 'BUMN Perbankan',
    logo: '/images/clients/logo-bri.svg',
    description: 'Seragam Frontliner & Kemeja Kerja BRI',
  },
  {
    id: 'bni',
    name: 'PT Bank Negara Indonesia (Persero) Tbk',
    category: 'instansi',
    categoryLabel: 'BUMN Perbankan',
    logo: '/images/clients/logo-bni.svg',
    description: 'Kemeja PDH & Rompi Operasional BNI',
  },
  {
    id: 'bsi',
    name: 'PT Bank Syariah Indonesia Tbk (BSI)',
    category: 'instansi',
    categoryLabel: 'BUMN Syariah',
    logo: '/images/clients/logo-bsi.svg',
    description: 'Kemeja Batik Korporat & PDH Cabang',
  },
  {
    id: 'telkom',
    name: 'PT Telkom Indonesia Tbk',
    category: 'instansi',
    categoryLabel: 'BUMN Telco',
    logo: '/images/clients/logo-telkom.png',
    description: 'Kemeja Kerja & Rompi Lapangan Telkom',
  },
  {
    id: 'kai',
    name: 'PT Kereta Api Indonesia (Persero)',
    category: 'instansi',
    categoryLabel: 'BUMN Transportasi',
    logo: '/images/clients/logo-kai.svg',
    description: 'Kemeja Operasional & Polo Bordir Masinis',
  },
  {
    id: 'bjb',
    name: 'PT Bank BJB Tbk',
    category: 'instansi',
    categoryLabel: 'Perbankan Daerah',
    logo: '/images/clients/logo-bjb.svg',
    description: 'Seragam Gathering & Kemeja PDH BJB',
  },
  {
    id: 'kemenkeu',
    name: 'Kementerian Keuangan RI',
    category: 'instansi',
    categoryLabel: 'Kementerian RI',
    logo: '/images/clients/logo-kemenkeu.svg',
    description: 'Kemeja Resmi & Jaket Delegasi Kemenkeu',
  },
  {
    id: 'pemkab-cirebon',
    name: 'Pemerintah Kabupaten Cirebon',
    category: 'instansi',
    categoryLabel: 'Pemerintah Daerah',
    logo: '/images/clients/logo-pemkab-cirebon.png',
    description: 'Seragam Dinas Pemda, Kemeja PDH & Rompi Kegiatan Lapangan',
  },
  {
    id: 'pemkab-kuningan',
    name: 'Pemerintah Kabupaten Kuningan',
    category: 'instansi',
    categoryLabel: 'Pemerintah Daerah',
    logo: '/images/clients/logo-pemkab-kuningan.png',
    description: 'Seragam Batik Daerah, Kemeja Dinas & Polo Event Pemda',
  },
  {
    id: 'pupr',
    name: 'Kementerian PUPR RI',
    category: 'instansi',
    categoryLabel: 'Kementerian RI',
    logo: '/images/clients/logo-pupr.svg',
    description: 'Kemeja Dinas PUPR & Rompi Bina Marga',
  },
  {
    id: 'bpjskesehatan',
    name: 'BPJS Kesehatan',
    category: 'instansi',
    categoryLabel: 'Badan Publik RI',
    logo: '/images/clients/logo-bpjskesehatan.svg',
    description: 'Polo Shirt Sosialisasi & Kemeja Pelayanan',
  },
  {
    id: 'posindonesia',
    name: 'PT Pos Indonesia (Persero)',
    category: 'instansi',
    categoryLabel: 'BUMN Logistik',
    logo: '/images/clients/logo-posindonesia.svg',
    description: 'Polo Shirt Pos & Jaket Kurir PosPay',
  },
  {
    id: 'jasamarga',
    name: 'PT Jasa Marga (Persero) Tbk',
    category: 'instansi',
    categoryLabel: 'BUMN Tol & Infra',
    logo: '/images/clients/logo-jasamarga.svg',
    description: 'Wearpack Rompi Safety Petugas Tol',
  },
  {
    id: 'biofarma',
    name: 'PT Bio Farma (Persero)',
    category: 'instansi',
    categoryLabel: 'BUMN Farmasi',
    logo: '/images/clients/logo-biofarma.svg',
    description: 'Jas Laboratorium & Polo Event Vaksin',
  },
  {
    id: 'kimiafarma',
    name: 'PT Kimia Farma Tbk',
    category: 'instansi',
    categoryLabel: 'BUMN Kesehatan',
    logo: '/images/clients/logo-kimiafarma.svg',
    description: 'Seragam Apoteker & Kemeja PDH Kimia Farma',
  },
  {
    id: 'pegadaian',
    name: 'PT Pegadaian',
    category: 'instansi',
    categoryLabel: 'BUMN Keuangan',
    logo: '/images/clients/logo-pegadaian.png',
    description: 'Kemeja Kerja Resmi & Kaos Event Cabang',
  },
  {
    id: 'garuda',
    name: 'PT Garuda Indonesia (Persero) Tbk',
    category: 'instansi',
    categoryLabel: 'BUMN Maskapai',
    logo: '/images/clients/logo-garuda.svg',
    description: 'Kemeja Ground Handling & Rompi Teknisi Aviasi',
  },
  {
    id: 'sig',
    name: 'PT Semen Indonesia (Persero) Tbk (SIG)',
    category: 'instansi',
    categoryLabel: 'BUMN Manufaktur',
    logo: '/images/clients/logo-sig.png',
    description: 'Wearpack Pabrik Semen & Jaket Lapangan',
  },
  {
    id: 'pelindo',
    name: 'PT Pelabuhan Indonesia (Persero)',
    category: 'instansi',
    categoryLabel: 'BUMN Maritim',
    logo: '/images/clients/logo-pelindo.png',
    description: 'Seragam Operasional Pelabuhan & Polo Maritim',
  },
  {
    id: 'wika',
    name: 'PT Wijaya Karya (Persero) Tbk',
    category: 'instansi',
    categoryLabel: 'BUMN Konstruksi',
    logo: '/images/clients/logo-wika.png',
    description: 'Wearpack Safety K3 & Kemeja Engineer Proyek',
  },
  {
    id: 'waskita',
    name: 'PT Waskita Karya (Persero) Tbk',
    category: 'instansi',
    categoryLabel: 'BUMN Karya',
    logo: '/images/clients/logo-waskita.svg',
    description: 'Rompi Pengawas Proyek & Wearpack Kontraktor',
  },
  {
    id: 'adhikarya',
    name: 'PT Adhi Karya (Persero) Tbk',
    category: 'instansi',
    categoryLabel: 'BUMN Konstruksi',
    logo: '/images/clients/logo-adhikarya.svg',
    description: 'Kemeja Lapangan PDL & Rompi Konstruksi',
  },
  {
    id: 'jasaraharja',
    name: 'PT Jasa Raharja',
    category: 'instansi',
    categoryLabel: 'BUMN Asuransi',
    logo: '/images/clients/logo-jasaraharja.png',
    description: 'Kemeja Resmi Pelayanan & Polo Kegiatan Bakti',
  },
  {
    id: 'damri',
    name: 'Perum DAMRI',
    category: 'instansi',
    categoryLabel: 'BUMN Angkutan Darat',
    logo: '/images/clients/logo-damri.png',
    description: 'Kemeja Pengemudi Armada & Rompi Logistik',
  },

  // 2. Perusahaan & Korporasi Swasta (19 Klien)
  {
    id: 'bca',
    name: 'PT Bank Central Asia Tbk (BCA)',
    category: 'perusahaan',
    categoryLabel: 'Perbankan Swasta',
    logo: '/images/clients/logo-bca.svg',
    description: 'Polo Shirt Event & Kemeja Divisi Operasional',
  },
  {
    id: 'astra',
    name: 'PT Astra International Tbk',
    category: 'perusahaan',
    categoryLabel: 'Korporasi Otomotif',
    logo: '/images/clients/logo-astra.svg',
    description: 'Kemeja PDH & Rompi Divisi Astra Group',
  },
  {
    id: 'gojek',
    name: 'Gojek Indonesia',
    category: 'perusahaan',
    categoryLabel: 'Tech Decacorn',
    logo: '/images/clients/logo-gojek.svg',
    description: 'Jaket Bomber Komunitas & Jersey Event',
  },
  {
    id: 'tokopedia',
    name: 'Tokopedia Indonesia',
    category: 'perusahaan',
    categoryLabel: 'Tech E-Commerce',
    logo: '/images/clients/logo-tokopedia.svg',
    description: 'Hoodie Developer & Kaos Merchandise Tokopedia',
  },
  {
    id: 'shopee',
    name: 'Shopee Indonesia',
    category: 'perusahaan',
    categoryLabel: 'E-Commerce Global',
    logo: '/images/clients/logo-shopee.svg',
    description: 'Rompi Gudang Warehouse & Jaket Operasional',
  },
  {
    id: 'bukalapak',
    name: 'PT Bukalapak.com Tbk',
    category: 'perusahaan',
    categoryLabel: 'Marketplace Publik',
    logo: '/images/clients/logo-bukalapak.svg',
    description: 'T-Shirt Cotton Combed & Jaket Komunitas',
  },
  {
    id: 'traveloka',
    name: 'Traveloka Indonesia',
    category: 'perusahaan',
    categoryLabel: 'Online Travel Agent',
    logo: '/images/clients/logo-traveloka.png',
    description: 'Polo Dryfit & Kemeja Casual Kantor',
  },
  {
    id: 'indofood',
    name: 'PT Indofood CBP Tbk',
    category: 'perusahaan',
    categoryLabel: 'F&B FMCG',
    logo: '/images/clients/logo-indofood.svg',
    description: 'Seragam Pabrik & Kaos Gathering Karyawan',
  },
  {
    id: 'unilever',
    name: 'PT Unilever Indonesia Tbk',
    category: 'perusahaan',
    categoryLabel: 'FMCG Multinasional',
    logo: '/images/clients/logo-unilever.png',
    description: 'Kaos Kampanye Brand & Seragam Field Sales',
  },
  {
    id: 'indomaret',
    name: 'PT Indomarco Prismatama (Indomaret)',
    category: 'perusahaan',
    categoryLabel: 'Retail Modern',
    logo: '/images/clients/logo-indomaret.png',
    description: 'Seragam Pramuniaga & Kaos Event Cabang',
  },
  {
    id: 'alfamart',
    name: 'PT Sumber Alfaria Trijaya Tbk (Alfamart)',
    category: 'perusahaan',
    categoryLabel: 'Retail Waralaba',
    logo: '/images/clients/logo-alfamart.svg',
    description: 'Polo Merah Alfamart & Rompi Logistik DC',
  },
  {
    id: 'djarum',
    name: 'PT Djarum',
    category: 'perusahaan',
    categoryLabel: 'Konglomerasi Swasta',
    logo: '/images/clients/logo-djarum.png',
    description: 'Jersey Olahraga Badminton & Rompi Event',
  },
  {
    id: 'wings',
    name: 'Wings Group Indonesia',
    category: 'perusahaan',
    categoryLabel: 'FMCG Manufaktur',
    logo: '/images/clients/logo-wings.png',
    description: 'Kemeja Sales Executive & Wearpack Produksi',
  },
  {
    id: 'bajamulti',
    name: 'PT Baja Multi Mandiri',
    category: 'perusahaan',
    categoryLabel: 'Industri Manufaktur',
    logo: '/images/clients/logo-bajamulti.svg',
    description: 'Wearpack Coverall Safety Proyek Konstruksi',
  },
  {
    id: 'lifesport',
    name: 'Lifesport Gear',
    category: 'perusahaan',
    categoryLabel: 'Apparel Olahraga',
    logo: '/images/clients/logo-lifesport.svg',
    description: 'Jersey Full Sublime Dryfit Milano',
  },
  {
    id: 'jne',
    name: 'JNE Express',
    category: 'perusahaan',
    categoryLabel: 'Ekspedisi Nasional',
    logo: '/images/clients/logo-jne.png',
    description: 'Jaket Kurir JNE & Kaos Gathering Cabang',
  },
  {
    id: 'jnt',
    name: 'J&T Express Indonesia',
    category: 'perusahaan',
    categoryLabel: 'Ekspedisi Logistik',
    logo: '/images/clients/logo-jnt.svg',
    description: 'Polo Shirt Drop Point & Kemeja Supervisor',
  },
  {
    id: 'xl',
    name: 'PT XL Axiata Tbk',
    category: 'perusahaan',
    categoryLabel: 'Telekomunikasi Seluler',
    logo: '/images/clients/logo-xl.svg',
    description: 'Kemeja Front Office & T-Shirt Promosi Produk',
  },
  {
    id: 'indosat',
    name: 'Indosat Ooredoo Hutchison',
    category: 'perusahaan',
    categoryLabel: 'Provider Telekomunikasi',
    logo: '/images/clients/logo-indosat.png',
    description: 'Polo Shirt Booth Sales & Rompi Teknisi BTS',
  },

  // 3. Kampus & Perguruan Tinggi (20 Klien)
  {
    id: 'ui',
    name: 'Universitas Indonesia (UI)',
    category: 'kampus',
    categoryLabel: 'Perguruan Tinggi',
    logo: '/images/clients/logo-ui.svg',
    description: 'Jas Almamater Kuning & Kemeja BEM UI',
  },
  {
    id: 'ugm',
    name: 'Universitas Gadjah Mada (UGM)',
    category: 'kampus',
    categoryLabel: 'Perguruan Tinggi',
    logo: '/images/clients/logo-ugm.svg',
    description: 'Kemeja PDH Himpunan & Rompi BEM UGM',
  },
  {
    id: 'itb',
    name: 'Institut Teknologi Bandung (ITB)',
    category: 'kampus',
    categoryLabel: 'Institut Negeri',
    logo: '/images/clients/logo-itb.svg',
    description: 'Jaket Himpunan & Kemeja Angkatan ITB',
  },
  {
    id: 'ipb',
    name: 'IPB University',
    category: 'kampus',
    categoryLabel: 'Perguruan Tinggi',
    logo: '/images/clients/logo-ipb.svg',
    description: 'Jas Almamater Kampus & PDH Himpunan Agribisnis',
  },
  {
    id: 'unpad',
    name: 'Universitas Padjadjaran (UNPAD)',
    category: 'kampus',
    categoryLabel: 'Perguruan Tinggi',
    logo: '/images/clients/logo-unpad.svg',
    description: 'Kemeja BEM Kema & Jas Almamater UNPAD',
  },
  {
    id: 'upi',
    name: 'Universitas Pendidikan Indonesia (UPI)',
    category: 'kampus',
    categoryLabel: 'Universitas Negeri',
    logo: '/images/clients/logo-upi.svg',
    description: 'Toga Wisuda Lengkap & Seragam UKM Kampus',
  },
  {
    id: 'unair',
    name: 'Universitas Airlangga (UNAIR)',
    category: 'kampus',
    categoryLabel: 'Universitas Negeri',
    logo: '/images/clients/logo-unair.png',
    description: 'Jas Almamater Kuning & Kemeja BEM UNAIR',
  },
  {
    id: 'ub',
    name: 'Universitas Brawijaya (UB)',
    category: 'kampus',
    categoryLabel: 'Universitas Negeri',
    logo: '/images/clients/logo-ub.png',
    description: 'Jas Almamater Biru Donker & Rompi Eksekutif',
  },
  {
    id: 'undip',
    name: 'Universitas Diponegoro (UNDIP)',
    category: 'kampus',
    categoryLabel: 'Universitas Negeri',
    logo: '/images/clients/logo-undip.svg',
    description: 'Kemeja PDH Himpunan Mahasiswa & Toga Wisuda',
  },
  {
    id: 'uns',
    name: 'Universitas Sebelas Maret (UNS)',
    category: 'kampus',
    categoryLabel: 'Universitas Negeri',
    logo: '/images/clients/logo-uns.png',
    description: 'Jas Almamater Hijau & Jaket Angkatan UNS',
  },
  {
    id: 'usu',
    name: 'Universitas Sumatera Utara (USU)',
    category: 'kampus',
    categoryLabel: 'Universitas Negeri',
    logo: '/images/clients/logo-usu.svg',
    description: 'Jas Almamater & Seragam Dies Natalis USU',
  },
  {
    id: 'unhas',
    name: 'Universitas Hasanuddin (UNHAS)',
    category: 'kampus',
    categoryLabel: 'Universitas Negeri',
    logo: '/images/clients/logo-unhas.png',
    description: 'Jas Almamater Merah & Kemeja BEM UNHAS',
  },
  {
    id: 'unand',
    name: 'Universitas Andalas (UNAND)',
    category: 'kampus',
    categoryLabel: 'Universitas Negeri',
    logo: '/images/clients/logo-unand.svg',
    description: 'Jas Almamater & Kemeja Fakultas Teknik',
  },
  {
    id: 'untirta',
    name: 'Universitas Sultan Ageng Tirtayasa',
    category: 'kampus',
    categoryLabel: 'Universitas Negeri',
    logo: '/images/clients/logo-untirta.png',
    description: 'Jas Almamater Marun & Kemeja Ormawa UNTIRTA',
  },
  {
    id: 'binus',
    name: 'BINUS University',
    category: 'kampus',
    categoryLabel: 'Universitas Swasta',
    logo: '/images/clients/logo-binus.png',
    description: 'Kemeja PDH Mahasiswa & Jaket Komunitas IT',
  },
  {
    id: 'telkomuniv',
    name: 'Telkom University',
    category: 'kampus',
    categoryLabel: 'Universitas Telco',
    logo: '/images/clients/logo-telkomuniv.png',
    description: 'Jas Almamater Merah & PDH Himpunan Teknik',
  },
  {
    id: 'uii',
    name: 'Universitas Islam Indonesia (UII)',
    category: 'kampus',
    categoryLabel: 'Perguruan Tinggi Islam',
    logo: '/images/clients/logo-uii.png',
    description: 'Jas Almamater Biru & Kemeja BEM Universitas',
  },
  {
    id: 'uin',
    name: 'Universitas Islam Negeri (UIN)',
    category: 'kampus',
    categoryLabel: 'Perguruan Tinggi Islam',
    logo: '/images/clients/logo-uin.png',
    description: 'Jas Almamater Kampus & Kemeja BEM Ormawa',
  },
  {
    id: 'unjani',
    name: 'Universitas Jenderal Achmad Yani',
    category: 'kampus',
    categoryLabel: 'Perguruan Tinggi',
    logo: '/images/clients/logo-unjani.png',
    description: 'Jas Dokter Muda & Seragam FK UNJANI',
  },
  {
    id: 'ulbi',
    name: 'Universitas Logistik & Bisnis (ULBI)',
    category: 'kampus',
    categoryLabel: 'Perguruan Tinggi',
    logo: '/images/clients/logo-ulbi.png',
    description: 'PDH Taruna Logistik & Rompi Kampus',
  },

  // 4. Sekolah & Madrasah Unggulan (7 Klien)
  {
    id: 'labschool',
    name: 'SMA Labschool Jakarta',
    category: 'sekolah',
    categoryLabel: 'Sekolah Unggulan',
    logo: '/images/clients/logo-labschool.png',
    description: 'Batik Seragam Siswa & Kemeja OSIS Labschool',
  },
  {
    id: 'bpkpenabur',
    name: 'SMA BPK Penabur',
    category: 'sekolah',
    categoryLabel: 'Sekolah Nasional Plus',
    logo: '/images/clients/logo-bpkpenabur.png',
    description: 'Seragam Kemeja Siswa & Polo Kegiatan Sekolah',
  },
  {
    id: 'alazhar',
    name: 'SMA Islam Al-Azhar',
    category: 'sekolah',
    categoryLabel: 'Sekolah Islam Terpadu',
    logo: '/images/clients/logo-alazhar.png',
    description: 'Baju Koko Seragam Muslim & Jas OSIS Al-Azhar',
  },
  {
    id: 'sman10',
    name: 'SMAN 10 Cirebon & Bandung',
    category: 'sekolah',
    categoryLabel: 'Sekolah Menengah Atas',
    logo: '/images/clients/logo-sman10.svg',
    description: 'Seragam Batik Sekolah & Kaos Olahraga Sablon',
  },
  {
    id: 'sman27',
    name: 'SMAN 27 Jawa Barat',
    category: 'sekolah',
    categoryLabel: 'Sekolah Menengah Atas',
    logo: '/images/clients/logo-sman27.svg',
    description: 'Jaket Angkatan Varsity & Jas Almamater Siswa',
  },
  {
    id: 'sman1cililin',
    name: 'SMAN 1 Cililin Jabar',
    category: 'sekolah',
    categoryLabel: 'Sekolah Menengah Atas',
    logo: '/images/clients/logo-sman1cililin.svg',
    description: 'Kemeja Kejuruan & Seragam Pramuka Lengkap',
  },
  {
    id: 'smpn4',
    name: 'SMPN 4 Wilayah 3 Cirebon',
    category: 'sekolah',
    categoryLabel: 'Sekolah Menengah Pertama',
    logo: '/images/clients/logo-smpn4.svg',
    description: 'Kaos Olahraga Dryfit & Seragam Batik Siswa',
  },
];
