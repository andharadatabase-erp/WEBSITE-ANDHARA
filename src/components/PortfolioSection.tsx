import Image from 'next/image';
import ScrollReveal from '@/components/ScrollReveal';
import { Star, Award } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: 'Rian Pratama',
    role: 'Ketua BEM Fakultas Teknik',
    org: 'Universitas Wilayah Jawa Barat',
    content: 'Puas banget order 180 pcs kemeja PDH di CV Andhara Konveksi. Bordir komputernya rapi banget, jahitan ketiak dan bahu kuat. Pengiriman ke kampus aman dan tepat waktu sebelum hari H pelantikan!',
    stars: 5,
    tag: '180 Pcs Kemeja PDH',
  },
  {
    name: 'Dewi Anggraini',
    role: 'Panitia Wisuda & Dies Natalis',
    org: 'Institut & Sekolah Tinggi Cirebon',
    content: 'Jubah toga wisuda dan samir bordir hasilnya mewah dan adem dipakai para wisudawan. Ownernya komunikatif dan enak diajak diskusi revisi mockup. Sangat direkomendasikan untuk vendor kampus.',
    stars: 5,
    tag: '350 Set Toga Wisuda',
  },
  {
    name: 'Kapten Aris Munandar',
    role: 'Manager Tim Esports & Futsal',
    org: 'Komunitas Futsal Cirebon',
    content: 'Jersey printing sublimasinya top markotop! Warna gradasinya hidup banget, pori kain dryfit milano adem nggak bikin gerah saat lari, dan dicuci berkali-kali warnanya sama sekali nggak luntur.',
    stars: 5,
    tag: '45 Pcs Jersey Full Sublime',
  },
  {
    name: 'Hendra Setiawan',
    role: 'Staff GA & Pengadaan Seragam',
    org: 'Perusahaan Logistik & Niaga',
    content: 'Sebagai perusahaan, kami butuh vendor yang punya legalitas CV resmi dan bisa terbitkan invoice faktur pajak. CV Andhara memenuhi semua kriteria: workshop riil di Cirebon, hasil rapi, dan admin sangat kooperatif.',
    stars: 5,
    tag: '120 Pcs Jaket & Polo Bordir',
  },
];

const PORTFOLIO_SAMPLES = [
  { title: 'Kemeja PDH Korsa BEM', img: '/images/catalog/kemeja-pdh-pdl.jpg?v=andhara', category: 'PDH & Kemeja' },
  { title: 'Jas Almamater Kampus', img: '/images/catalog/jas-almamater.jpg?v=andhara', category: 'Almamater' },
  { title: 'Jersey Futsal Full Print', img: '/images/catalog/jersey-futsal.jpg?v=andhara', category: 'Jersey Sublime' },
  { title: 'Jaket Varsity Fleece', img: '/images/catalog/jaket.jpg?v=andhara', category: 'Jaket Komunitas' },
  { title: 'Setelan Olahraga Sekolah', img: '/images/catalog/stelan-olahraga-sma.jpg?v=andhara', category: 'Seragam Training' },
  { title: 'Rompi Lapangan Tactical', img: '/images/catalog/rompi.jpg?v=andhara', category: 'Rompi & Wearpack' },
];

export default function PortfolioSection() {
  return (
    <section id="portofolio" className="py-20 bg-white text-slate-900 relative border-b border-slate-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <ScrollReveal animation="fade-up" className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-semibold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5 text-blue-700" />
            <span>Kredibilitas Nyata</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900">
            Portofolio & Apa Kata Klien Kami
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Dokumentasi hasil pengerjaan nyata seragam kampus, perusahaan, sekolah, dan organisasi yang telah mempercayakan produksinya kepada kami.
          </p>
        </ScrollReveal>

        {/* Portfolio Gallery Grid with Zoom-in Reveal */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {PORTFOLIO_SAMPLES.map((item, idx) => (
            <ScrollReveal
              key={idx}
              animation="zoom-in"
              delay={idx * 75}
              className="relative h-44 sm:h-52 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 group shadow-sm"
            >
              <Image
                src={item.img}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent flex flex-col justify-end p-2.5 sm:p-3">
                <span className="text-[10px] text-white font-bold uppercase tracking-wider">
                  {item.category}
                </span>
                <h4 className="text-xs sm:text-sm font-bold text-white line-clamp-1">
                  {item.title}
                </h4>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Testimonials with Staggered Fade-up */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((t, idx) => (
            <ScrollReveal
              key={idx}
              animation="fade-up"
              delay={idx * 120}
              className="rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-between hover:border-blue-400 transition shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex gap-1 text-blue-700">
                    {[...Array(t.stars)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-blue-700 text-blue-700" />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                    {t.tag}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic">
                  &ldquo;{t.content}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <h4 className="text-sm font-bold text-slate-900">{t.name}</h4>
                <p className="text-[11px] text-slate-500">{t.role}</p>
                <p className="text-[10px] text-blue-700 font-semibold">{t.org}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
}
