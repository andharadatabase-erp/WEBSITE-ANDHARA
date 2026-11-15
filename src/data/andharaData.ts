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
    id: "toga-wisuda",
    name: "Toga Wisuda Lengkap & Samir",
    category: "kampus",
    description: "Setelan toga wisuda sarjana, magister, doktor, hingga wisuda TK/SD. Lengkap dengan jubah wisuda, topi segi lima/empat, selendang samir, dan medali cor.",
    recommendedFabrics: ["Bestway Halus", "Kain Satin", "Kain Beludru Velvet"],
    minOrder: "30 Pcs",
    image: "/images/catalog/knv-005.jpg?v=andhara",
    features: ["Jubah Adem & Jatuh Rapi", "Topi Toga Kuncir Berkualitas", "Samir & Kalung Medali Logam / Bordir"],
    tag: "Wisuda Lengkap"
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
    id: "seragam-batik-olahraga",
    name: "Seragam Batik & Setelan Olahraga Sekolah",
    category: "seragam",
    description: "Seragam batik identitas khusus instansi / sekolah serta setelan training olahraga kaos plus celana lotto/diadora untuk SD, SMP, SMA, dan instansi.",
    recommendedFabrics: ["Batik Katun Prima / Sanwos", "Kaos TC + Celana Lotto / Diadora"],
    minOrder: "50 Pcs",
    image: "/images/catalog/stelan-olahraga-sma.jpg?v=andhara",
    features: ["Pola Batik Custom Logo Sekolah", "Setelan Training Tahan Robek", "Warna Cerah Sesuai Identitas Sekolah"],
  },
  {
    id: "rompi-wearpack",
    name: "Rompi Komunitas & Wearpack Safety K3",
    category: "seragam",
    description: "Rompi lapangan organisasi dengan banyak saku (tactical vest) serta wearpack safety tambang/bengkel dengan pita reflektor fosfor menyala.",
    recommendedFabrics: ["Ripstop Tornado", "American Drill", "Taslan Milky"],
    minOrder: "24 Pcs",
    image: "/images/catalog/rompi.jpg?v=andhara",
    features: ["Scotlite 3M / Reflektor Cahaya", "Saku Fungsional & Jahitan Bar-Tack", "Bordir K3 & Bendera Merah Putih"],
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
  category: 'instansi' | 'perusahaan' | 'kampus';
  categoryLabel: string;
  logo: string;
  description: string;
}

export const CLIENTS: ClientItem[] = [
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
    id: 'telkom',
    name: 'PT Telkom Indonesia Tbk',
    category: 'instansi',
    categoryLabel: 'BUMN Telco',
    logo: '/images/clients/logo-telkom.png',
    description: 'Kemeja Kerja & Rompi Lapangan Telkom',
  },
  {
    id: 'kai',
    name: 'PT Kereta Api Indonesia (KAI)',
    category: 'instansi',
    categoryLabel: 'BUMN Transportasi',
    logo: '/images/clients/logo-kai.svg',
    description: 'Kemeja Operasional & Polo Bordir',
  },
  {
    id: 'bjb',
    name: 'PT Bank BJB Tbk',
    category: 'instansi',
    categoryLabel: 'Perbankan Daerah',
    logo: '/images/clients/logo-bjb.svg',
    description: 'Seragam Gathering & Kemeja PDH',
  },
  {
    id: 'kemenkeu',
    name: 'Kementerian Keuangan RI',
    category: 'instansi',
    categoryLabel: 'Kementerian RI',
    logo: '/images/clients/logo-kemenkeu.svg',
    description: 'Kemeja Resmi & Jaket Delegasi',
  },
  {
    id: 'astra',
    name: 'PT Astra International Tbk',
    category: 'perusahaan',
    categoryLabel: 'Korporasi Swasta',
    logo: '/images/clients/logo-astra.png',
    description: 'Kemeja PDH & Rompi Divisi Astra',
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
    id: 'indofood',
    name: 'PT Indofood CBP Tbk',
    category: 'perusahaan',
    categoryLabel: 'F&B FMCG',
    logo: '/images/clients/logo-indofood.svg',
    description: 'Seragam Pabrik & Kaos Gathering',
  },
  {
    id: 'bajamulti',
    name: 'PT Baja Multi Mandiri',
    category: 'perusahaan',
    categoryLabel: 'Industri Manufaktur',
    logo: '/images/clients/logo-bajamulti.svg',
    description: 'Wearpack Coverall Safety Proyek',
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
    id: 'ui',
    name: 'Universitas Indonesia (UI)',
    category: 'kampus',
    categoryLabel: 'Perguruan Tinggi',
    logo: '/images/clients/logo-ui.svg',
    description: 'Jas Almamater & Kemeja BEM UI',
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
    logo: '/images/clients/logo-itb.png',
    description: 'Jaket Himpunan & Kemeja Angkatan ITB',
  },
  {
    id: 'unpad',
    name: 'Universitas Padjadjaran (UNPAD)',
    category: 'kampus',
    categoryLabel: 'Perguruan Tinggi',
    logo: '/images/clients/logo-unpad.png',
    description: 'Kemeja BEM Kema & Jas Almamater',
  },
  {
    id: 'upi',
    name: 'Universitas Pendidikan Indonesia (UPI)',
    category: 'kampus',
    categoryLabel: 'Universitas Negeri',
    logo: '/images/clients/logo-upi.svg',
    description: 'Toga Wisuda Lengkap & Seragam UKM',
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
    id: 'uin',
    name: 'Universitas Islam Negeri (UIN)',
    category: 'kampus',
    categoryLabel: 'Perguruan Tinggi Islam',
    logo: '/images/clients/logo-uin.png',
    description: 'Jas Almamater Kampus & Kemeja BEM Ormawa',
  },
  {
    id: 'ulbi',
    name: 'Universitas Logistik & Bisnis (ULBI)',
    category: 'kampus',
    categoryLabel: 'Perguruan Tinggi',
    logo: '/images/clients/logo-ulbi.png',
    description: 'PDH Taruna Logistik & Rompi Kampus',
  },
];
