import Image from 'next/image';
import { Award, Star } from 'lucide-react';

const TESTIMONIALS = [
  {
    initials: 'RP',
    name: 'Rian Pratama',
    role: 'Ketua BEM Fakultas Teknik',
    org: 'Universitas Wilayah Jawa Barat',
    content:
      'Puas banget order 180 pcs kemeja PDH di CV Andhara Konveksi. Bordir komputernya rapi banget, jahitan ketiak dan bahu kuat. Pengiriman ke kampus aman dan tepat waktu sebelum hari H pelantikan!',
    stars: 5,
    tag: '180 Pcs Kemeja PDH',
  },
  {
    initials: 'DA',
    name: 'Dewi Anggraini',
    role: 'Panitia Wisuda & Dies Natalis',
    org: 'Institut & Sekolah Tinggi Cirebon',
    content:
      'Jubah toga wisuda dan samir bordir hasilnya mewah dan adem dipakai para wisudawan. Ownernya komunikatif dan enak diajak diskusi revisi mockup. Sangat direkomendasikan untuk vendor kampus.',
    stars: 5,
    tag: '350 Set Toga Wisuda',
  },
  {
    initials: 'AM',
    name: 'Kapten Aris Munandar',
    role: 'Manager Tim Esports & Futsal',
    org: 'Komunitas Futsal Cirebon',
    content:
      'Jersey printing sublimasinya top markotop! Warna gradasinya hidup banget, pori kain dryfit milano adem nggak bikin gerah saat lari, dan dicuci berkali-kali warnanya sama sekali nggak luntur.',
    stars: 5,
    tag: '45 Pcs Jersey Full Sublime',
  },
  {
    initials: 'HS',
    name: 'Hendra Setiawan',
    role: 'Staff GA & Pengadaan Seragam',
    org: 'Perusahaan Logistik & Niaga',
    content:
      'Sebagai perusahaan, kami butuh vendor yang punya legalitas CV resmi dan bisa terbitkan invoice faktur pajak. CV Andhara memenuhi semua kriteria: workshop riil di Cirebon, hasil rapi, dan admin sangat kooperatif.',
    stars: 5,
    tag: '120 Pcs Jaket & Polo Bordir',
  },
];

const PORTFOLIO_SAMPLES = [
  {
    title: 'Kemeja PDH Korsa BEM',
    img: '/images/catalog/kemeja-pdh-pdl.jpg?v=andhara',
    category: 'PDH & Kemeja',
  },
  {
    title: 'Jas Almamater Kampus',
    img: '/images/catalog/jas-almamater.jpg?v=andhara',
    category: 'Almamater',
  },
  {
    title: 'Jersey Futsal Full Print',
    img: '/images/catalog/jersey-futsal.jpg?v=andhara',
    category: 'Jersey Sublime',
  },
  {
    title: 'Jaket Varsity Fleece',
    img: '/images/catalog/jaket.jpg?v=andhara',
    category: 'Jaket Komunitas',
  },
  {
    title: 'Setelan Olahraga Sekolah',
    img: '/images/catalog/stelan-olahraga-sma.jpg?v=andhara',
    category: 'Seragam Training',
  },
  {
    title: 'Rompi Lapangan Tactical',
    img: '/images/catalog/rompi.jpg?v=andhara',
    category: 'Rompi & Wearpack',
  },
];

export default function PortfolioSection() {
  return (
    <section id="portofolio" className="cd-section">
      <div className="cd-wrap">
        {/* Heading Block */}
        <div className="cd-hb">
          <p className="cd-pill">
            <span className="cd-dot">
              <Award className="w-3 h-3 stroke-[2.2]" />
            </span>
            <span>Portofolio &amp; Ulasan</span>
          </p>

          <h2 className="cd-h">
            Hasil Produksi &amp; <em>Kata Klien</em> Kami
          </h2>

          <p className="cd-intro">
            Dokumentasi hasil pengerjaan nyata seragam kampus, perusahaan, sekolah,
            dan organisasi yang telah mempercayakan produksinya kepada kami.
          </p>
        </div>

        {/* Portfolio Gallery inside a unified Tray */}
        <div className="cd-tray mb-8">
          <div className="cd-face !p-4 sm:!p-5">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              {PORTFOLIO_SAMPLES.map((item, idx) => (
                <div
                  key={idx}
                  className="relative h-48 sm:h-52 rounded-[14px] overflow-hidden bg-[#EEF2F8] group"
                >
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/82 via-[#0B1220]/10 to-transparent flex flex-col justify-end p-3">
                    <span className="text-[10.5px] font-medium text-[#DCEBFD]">
                      {item.category}
                    </span>
                    <h4 className="text-[13px] font-semibold text-white line-clamp-1 mt-0.5">
                      {item.title}
                    </h4>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {TESTIMONIALS.map((t, idx) => (
            <article key={idx} className="cd-tray cd-interactive flex flex-col">
              <div className="cd-face !p-6 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-1 text-[#1257E3]">
                      {[...Array(t.stars)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-[#1257E3] text-[#1257E3]"
                        />
                      ))}
                    </div>
                    <span className="cd-tag cd-tag-tint">{t.tag}</span>
                  </div>

                  <blockquote className="text-[15px] text-[#0B1220] leading-[1.6]">
                    &ldquo;{t.content}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-6 pt-4 border-t border-[#0B1220]/8 flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-[#DCEBFD] text-[#1257E3] font-semibold text-[13px] grid place-items-center shrink-0">
                    {t.initials}
                  </span>
                  <div className="min-w-0">
                    <h4 className="text-[14.5px] font-semibold text-[#0B1220] truncate">
                      {t.name}
                    </h4>
                    <p className="text-[12.5px] text-[#5A6475] truncate">
                      {t.role} · <span className="text-[#1257E3] font-medium">{t.org}</span>
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
