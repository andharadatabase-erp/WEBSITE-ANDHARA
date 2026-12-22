'use client';

import { useState, useEffect, useMemo, useRef } from 'react';
import Image from 'next/image';
import { CLIENTS, COMPANY_INFO } from '@/data/andharaData';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import {
  Building2,
  GraduationCap,
  Briefcase,
  School,
  ArrowRight,
  ShieldCheck,
  Layers,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from 'lucide-react';

export default function ClientsSection() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const touchStartXRef = useRef<number | null>(null);

  const categories = [
    { id: 'all', label: 'Semua Klien', count: CLIENTS.length, icon: Layers },
    {
      id: 'instansi',
      label: 'Instansi & BUMN',
      count: CLIENTS.filter((c) => c.category === 'instansi').length,
      icon: Building2,
    },
    {
      id: 'perusahaan',
      label: 'Perusahaan & Swasta',
      count: CLIENTS.filter((c) => c.category === 'perusahaan').length,
      icon: Briefcase,
    },
    {
      id: 'kampus',
      label: 'Kampus & Universitas',
      count: CLIENTS.filter((c) => c.category === 'kampus').length,
      icon: GraduationCap,
    },
    {
      id: 'sekolah',
      label: 'Sekolah Unggulan',
      count: CLIENTS.filter((c) => c.category === 'sekolah').length,
      icon: School,
    },
  ];

  const filteredClients = useMemo(() => {
    return activeCategory === 'all'
      ? CLIENTS
      : CLIENTS.filter((c) => c.category === activeCategory);
  }, [activeCategory]);

  const itemsPerPage = 8;
  const slidePages = useMemo(() => {
    const pages = [];
    for (let i = 0; i < filteredClients.length; i += itemsPerPage) {
      pages.push(filteredClients.slice(i, i + itemsPerPage));
    }
    return pages.length > 0 ? pages : [[]];
  }, [filteredClients]);

  const totalSlides = slidePages.length;

  const handleCategoryChange = (catId: string) => {
    setActiveCategory(catId);
    setCurrentSlide(0);
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  useEffect(() => {
    if (!isAutoPlay || totalSlides <= 1) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 4500);
    return () => clearInterval(timer);
  }, [isAutoPlay, totalSlides, currentSlide]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const diff = touchStartXRef.current - e.changedTouches[0].clientX;
    if (diff > 50) handleNextSlide();
    else if (diff < -50) handlePrevSlide();
    touchStartXRef.current = null;
  };

  const marqueeSet1 = CLIENTS.filter(
    (c) => c.category === 'instansi' || c.category === 'perusahaan'
  );
  const marqueeSet2 = CLIENTS.filter(
    (c) => c.category === 'kampus' || c.category === 'sekolah'
  );

  const waUrl = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(
    'Halo CV Andhara Konveksi, kami dari instansi/perusahaan/sekolah/kampus ingin mengajukan penawaran dan kerjasama pengadaan seragam...'
  )}`;

  return (
    <section id="klien" className="cd-section">
      <div className="cd-wrap">
        {/* Centered Editorial Heading Block */}
        <div className="cd-hb">
          <p className="cd-pill">
            <span className="cd-dot">
              <Building2 className="w-3 h-3 stroke-[2.2]" />
            </span>
            <span>Klien &amp; Mitra ({CLIENTS.length}+ Portofolio)</span>
          </p>

          <h2 className="cd-h">
            Dipercaya <em>180+ Instansi</em>, Korporasi, Kampus &amp; Sekolah Nasional
          </h2>

          <p className="cd-intro">
            Portofolio resmi produksi massal seragam dinas, jas almamater, wearpack
            safety, kemeja PDH, seragam sekolah, dan jersey printing dengan legalitas
            CV resmi dan jaminan tepat waktu.
          </p>
        </div>

        {/* Dual Infinite Marquee Lanes */}
        <div className="space-y-3 mb-10">
          {[
            { items: marqueeSet1, reverse: false, keyPrefix: 'lane1' },
            { items: marqueeSet2, reverse: true, keyPrefix: 'lane2' },
          ].map((lane) => (
            <div
              key={lane.keyPrefix}
              className="relative overflow-hidden rounded-2xl bg-white border border-[#0B1220]/8 py-3 px-2"
            >
              <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
              <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

              <div
                className={`${
                  lane.reverse ? 'animate-marquee-reverse' : 'animate-marquee'
                } items-center gap-3 sm:gap-4`}
              >
                {[...lane.items, ...lane.items].map((client, idx) => (
                  <div
                    key={`${lane.keyPrefix}-${client.id}-${idx}`}
                    className="flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-[#EEF2F8]/65 border border-[#0B1220]/6 hover:border-[#0B1220]/16 transition-colors shrink-0 group cursor-default"
                  >
                    <div className="relative w-10 h-5 sm:w-12 sm:h-6 shrink-0">
                      <Image
                        src={client.logo}
                        alt={client.name}
                        fill
                        sizes="48px"
                        className="object-contain grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-200"
                      />
                    </div>
                    <span className="text-[13px] font-medium text-[#0B1220] whitespace-nowrap">
                      {client.name.split(' (')[0]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Segmented Category Filter */}
        <div className="flex justify-center mb-6">
          <div className="relative w-full sm:w-auto max-w-full rounded-full bg-[#EEF2F8] overflow-hidden">
            <div className="overflow-x-auto no-scrollbar p-1.5 pr-8 sm:pr-1.5">
              <div className="inline-flex flex-nowrap items-center gap-1 min-w-max">
                {categories.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  const Icon = cat.icon;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleCategoryChange(cat.id)}
                      className={`inline-flex items-center gap-1.5 sm:gap-2 h-9 sm:h-10 px-3 sm:px-4 rounded-full text-[13px] sm:text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer ${
                        isActive
                          ? 'bg-white text-[#0B1220] shadow-[0_0_0_1px_rgba(11,18,32,0.08)]'
                          : 'text-[#5A6475] hover:text-[#0B1220]'
                      }`}
                    >
                      <Icon
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isActive ? 'text-[#1257E3]' : 'text-[#5A6475]'
                        }`}
                      />
                      <span>{cat.label}</span>
                      <span
                        className={`text-[11px] sm:text-[11.5px] px-1.5 py-0.5 rounded-full tabular-nums ${
                          isActive
                            ? 'bg-[#DCEBFD] text-[#1257E3] font-semibold'
                            : 'bg-[#0B1220]/5 text-[#5A6475]'
                        }`}
                      >
                        {cat.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
            <div
              aria-hidden="true"
              className="sm:hidden pointer-events-none absolute right-0 top-0 bottom-0 w-10 bg-gradient-to-l from-[#EEF2F8] via-[#EEF2F8]/80 to-transparent"
            />
          </div>
        </div>

        {/* Interactive Sliding Carousel inside DESIGN.md Tray */}
        <div
          className="cd-tray cd-wash"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="cd-face">
            {/* Carousel Header Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-[#0B1220]/8">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="cd-title-sm">
                  Daftar Mitra ({filteredClients.length} Klien)
                </h3>
                <span className="cd-tag cd-tag-tint tabular-nums">
                  Halaman {currentSlide + 1} / {totalSlides}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsAutoPlay(!isAutoPlay)}
                  title={isAutoPlay ? 'Jeda Slide Otomatis' : 'Jalankan Slide Otomatis'}
                  className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full bg-[#EEF2F8] hover:bg-[#DCEBFD]/70 text-[13px] font-medium text-[#0B1220] transition-colors cursor-pointer"
                >
                  {isAutoPlay ? (
                    <>
                      <Pause className="w-3.5 h-3.5 text-[#1257E3]" />
                      <span>Auto</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 text-[#5A6475]" />
                      <span className="text-[#5A6475]">Jeda</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handlePrevSlide}
                  aria-label="Slide Sebelumnya"
                  className="w-9 h-9 rounded-full bg-white hover:bg-[#EEF2F8] border border-[#0B1220]/12 grid place-items-center text-[#0B1220] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleNextSlide}
                  aria-label="Slide Selanjutnya"
                  className="w-9 h-9 rounded-full bg-white hover:bg-[#EEF2F8] border border-[#0B1220]/12 grid place-items-center text-[#0B1220] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Smooth Horizontal Sliding Track */}
            <div className="overflow-hidden relative w-full mt-5">
              <div
                className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {slidePages.map((pageClients, pageIdx) => (
                  <div key={`slide-page-${pageIdx}`} className="w-full shrink-0">
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                      {pageClients.map((client) => (
                        <div
                          key={client.id}
                          className="rounded-[14px] bg-white border border-[#0B1220]/8 hover:border-[#0B1220]/20 p-4 flex flex-col items-center text-center transition-colors group"
                        >
                          <div className="relative w-full h-16 sm:h-18 rounded-[10px] bg-[#EEF2F8]/60 flex items-center justify-center p-2.5">
                            <Image
                              src={client.logo}
                              alt={client.name}
                              fill
                              sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 220px"
                              className="object-contain p-2 group-hover:scale-105 transition-transform duration-200"
                            />
                          </div>

                          <div className="mt-3 w-full">
                            <span className="inline-block text-[11px] font-medium text-[#1257E3] bg-[#DCEBFD]/70 px-2.5 py-0.5 rounded-full mb-1.5">
                              {client.categoryLabel}
                            </span>
                            <h4 className="text-[13.5px] font-semibold text-[#0B1220] line-clamp-1">
                              {client.name}
                            </h4>
                            <p className="text-[12px] text-[#5A6475] line-clamp-1 mt-0.5">
                              {client.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Slide Dots */}
            {totalSlides > 1 && (
              <div className="mt-6 pt-4 border-t border-[#0B1220]/8 flex items-center justify-center gap-1.5">
                {Array.from({ length: totalSlides }).map((_, idx) => (
                  <button
                    key={`dot-${idx}`}
                    type="button"
                    onClick={() => setCurrentSlide(idx)}
                    aria-label={`Ke slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      currentSlide === idx
                        ? 'w-7 bg-[#1257E3]'
                        : 'w-2 bg-[#0B1220]/15 hover:bg-[#0B1220]/30'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Legal & Tender Assurance Strip */}
        <div className="mt-6 cd-tray">
          <div className="cd-face !p-5 sm:!p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3.5">
              <span className="w-11 h-11 rounded-[12px] bg-[#DCEBFD] text-[#1257E3] grid place-items-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </span>
              <div>
                <h4 className="text-[15px] font-semibold text-[#0B1220]">
                  Pengadaan Seragam Instansi, Perusahaan, Kampus atau Sekolah?
                </h4>
                <p className="text-[13.5px] text-[#5A6475] mt-0.5">
                  CV Andhara Konveksi siap menerbitkan Surat Penawaran Resmi, Invoice,
                  MoU Kerjasama, hingga Faktur Pajak CV resmi.
                </p>
              </div>
            </div>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cd-btn cd-btn-primary w-full md:w-auto shrink-0"
            >
              <span className="inline-flex items-center gap-2">
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Minta Penawaran</span>
              </span>
              <span className="cd-disc">
                <ArrowRight className="w-4 h-4" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
