'use client';

import { useState, useEffect, useMemo, useRef } from 'react';
import Image from 'next/image';
import { CLIENTS, COMPANY_INFO } from '@/data/andharaData';
import ScrollReveal from '@/components/ScrollReveal';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import {
  Building2,
  GraduationCap,
  Briefcase,
  School,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Layers,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play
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

  // Group into pages of 8 cards each (2 rows x 4 columns on desktop)
  const itemsPerPage = 8;
  const slidePages = useMemo(() => {
    const pages = [];
    for (let i = 0; i < filteredClients.length; i += itemsPerPage) {
      pages.push(filteredClients.slice(i, i + itemsPerPage));
    }
    return pages.length > 0 ? pages : [[]];
  }, [filteredClients]);

  const totalSlides = slidePages.length;

  // Handle Category Change: reset slide to page 0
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

  // Continuous Auto-Slide Timer (every 4 seconds)
  useEffect(() => {
    if (!isAutoPlay || totalSlides <= 1) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 4000);

    return () => clearInterval(timer);
  }, [isAutoPlay, totalSlides, currentSlide]);

  // Touch Swipe for Mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const diff = touchStartXRef.current - e.changedTouches[0].clientX;
    if (diff > 50) {
      handleNextSlide();
    } else if (diff < -50) {
      handlePrevSlide();
    }
    touchStartXRef.current = null;
  };

  // Marquee subsets
  const marqueeSet1 = CLIENTS.filter(c => c.category === 'instansi' || c.category === 'perusahaan');
  const marqueeSet2 = CLIENTS.filter(c => c.category === 'kampus' || c.category === 'sekolah');

  const waUrl = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(
    'Halo CV Andhara Konveksi, kami dari instansi/perusahaan/sekolah/kampus ingin mengajukan penawaran dan kerjasama pengadaan seragam...'
  )}`;

  return (
    <section id="klien" className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200 text-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <ScrollReveal animation="fade-up" className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/70 border border-blue-200 text-blue-800 text-xs sm:text-sm font-semibold shadow-xs">
            <Sparkles className="w-4 h-4 text-blue-700 animate-pulse" />
            <span>Klien &amp; Mitra Terpercaya ({CLIENTS.length}+ Portofolio)</span>
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Dipercaya <span className="text-blue-700">180+ Instansi BUMN</span>, Korporasi, Kampus &amp; Sekolah Nasional.
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Portofolio resmi produksi massal seragam dinas, jas almamater, wearpack safety, kemeja PDH, seragam sekolah, dan jersey printing dengan legalitas CV resmi dan jaminan tepat waktu.
          </p>
        </ScrollReveal>

        {/* Dual Infinite Running Marquee Lanes (Slower, Smooth, Elegant Speed) */}
        <div className="mt-8 sm:mt-10 space-y-3">
          
          {/* Lane 1: Scrolling Left Slowly (BUMN & Perusahaan) */}
          <div className="overflow-hidden relative rounded-2xl bg-white border border-slate-200/80 p-2.5 sm:p-3 shadow-xs">
            <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-20 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-20 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

            <div className="animate-marquee items-center gap-4 sm:gap-6">
              {[...marqueeSet1, ...marqueeSet1].map((client, idx) => (
                <div
                  key={`lane1-${client.id}-${idx}`}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-100 hover:border-blue-300 hover:bg-blue-50/50 transition shrink-0 group cursor-default"
                >
                  <div className="relative w-12 h-6 sm:w-16 sm:h-7 shrink-0">
                    <Image
                      src={client.logo}
                      alt={client.name}
                      fill
                      sizes="64px"
                      className="object-contain filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-200"
                    />
                  </div>
                  <span className="text-xs font-bold text-slate-700 group-hover:text-blue-700 transition-colors whitespace-nowrap">
                    {client.name.split(' (')[0]}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Lane 2: Scrolling Right Slowly (Kampus & Sekolah) */}
          <div className="overflow-hidden relative rounded-2xl bg-white border border-slate-200/80 p-2.5 sm:p-3 shadow-xs">
            <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-20 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-20 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

            <div className="animate-marquee-reverse items-center gap-4 sm:gap-6">
              {[...marqueeSet2, ...marqueeSet2].map((client, idx) => (
                <div
                  key={`lane2-${client.id}-${idx}`}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-100 hover:border-blue-300 hover:bg-blue-50/50 transition shrink-0 group cursor-default"
                >
                  <div className="relative w-12 h-6 sm:w-16 sm:h-7 shrink-0">
                    <Image
                      src={client.logo}
                      alt={client.name}
                      fill
                      sizes="64px"
                      className="object-contain filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-200"
                    />
                  </div>
                  <span className="text-xs font-bold text-slate-700 group-hover:text-blue-700 transition-colors whitespace-nowrap">
                    {client.name.split(' (')[0]}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Category Filter Menu ("Menu Klien Kami") */}
        <div className="mt-8 sm:mt-10 flex items-center justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 p-1.5 rounded-2xl bg-white border border-slate-200 shadow-sm">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`inline-flex items-center gap-2 px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-blue-700 text-white shadow-md shadow-blue-700/25 ring-2 ring-blue-700/20 scale-[1.02]'
                      : 'bg-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-900 active:scale-95'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-200 ${isActive ? 'scale-110' : ''}`} />
                  <span>{cat.label}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono font-bold transition-colors ${
                      isActive
                        ? 'bg-blue-800 text-blue-100 ring-1 ring-blue-500/40'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive True Sliding Carousel (Slides Horizontally & Automatically) */}
        <div
          className="mt-6 sm:mt-8 bg-white rounded-3xl border border-slate-200 p-4 sm:p-6 shadow-sm relative overflow-hidden transition-all"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Slider Header: Info & Slide Navigation Controls */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <h3 className="text-sm sm:text-base font-black text-slate-900">
                Slide Tampilan Mitra ({filteredClients.length} Klien)
              </h3>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200/80">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-ping" />
                Halaman {currentSlide + 1} dari {totalSlides}
              </span>
            </div>

            {/* Slide Controls: Prev / Next / Auto-play Toggle */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsAutoPlay(!isAutoPlay)}
                title={isAutoPlay ? 'Jeda Slide Otomatis' : 'Jalankan Slide Otomatis'}
                className="p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200 transition cursor-pointer text-xs flex items-center gap-1.5"
              >
                {isAutoPlay ? (
                  <>
                    <Pause className="w-3.5 h-3.5 text-blue-600" />
                    <span className="text-xs font-semibold text-blue-700">Auto On</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 text-slate-500" />
                    <span className="text-xs font-semibold text-slate-500">Paused</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handlePrevSlide}
                aria-label="Slide Sebelumnya"
                className="p-2.5 rounded-xl bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 border border-slate-200 hover:border-blue-300 transition active:scale-95 cursor-pointer shadow-xs"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleNextSlide}
                aria-label="Slide Selanjutnya"
                className="p-2.5 rounded-xl bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 border border-slate-200 hover:border-blue-300 transition active:scale-95 cursor-pointer shadow-xs"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Smooth Horizontal Sliding Track */}
          <div className="overflow-hidden relative w-full mt-4">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {slidePages.map((pageClients, pageIdx) => (
                <div
                  key={`slide-page-${pageIdx}`}
                  className="w-full shrink-0 px-0.5"
                >
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                    {pageClients.map((client) => (
                      <div
                        key={`${client.id}`}
                        className="bg-white rounded-2xl border border-slate-200/90 p-3.5 sm:p-4 flex flex-col items-center justify-between text-center hover:border-blue-400 hover:shadow-lg hover:shadow-blue-500/10 hover:-translate-y-1 transition-all duration-200 group"
                      >
                        {/* Logo Area */}
                        <div className="relative w-full h-16 sm:h-20 flex items-center justify-center p-2 rounded-xl bg-slate-50/70 border border-slate-100 group-hover:bg-gradient-to-br group-hover:from-blue-50/70 group-hover:to-white group-hover:border-blue-200/70 transition-all duration-200">
                          <Image
                            src={client.logo}
                            alt={client.name}
                            fill
                            sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 220px"
                            className="object-contain p-1 group-hover:scale-110 transition-transform duration-200 ease-out"
                          />
                        </div>

                        {/* Text Info */}
                        <div className="mt-3 w-full">
                          <span className="text-[9px] sm:text-[10px] font-bold text-blue-700 bg-blue-50/90 px-2 py-0.5 rounded-full inline-block border border-blue-200/70 mb-1 group-hover:bg-blue-100/70 transition-colors">
                            {client.categoryLabel}
                          </span>
                          <h4 className="text-xs sm:text-sm font-bold text-slate-900 line-clamp-1 group-hover:text-blue-700 transition-colors">
                            {client.name}
                          </h4>
                          <p className="text-[10px] sm:text-[11px] text-slate-500 line-clamp-1 mt-0.5 font-normal">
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

          {/* Slide Dots / Pagination Indicator */}
          {totalSlides > 1 && (
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-center gap-1.5 sm:gap-2">
              {Array.from({ length: totalSlides }).map((_, idx) => (
                <button
                  key={`dot-${idx}`}
                  type="button"
                  onClick={() => setCurrentSlide(idx)}
                  aria-label={`Ke slide ${idx + 1}`}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    currentSlide === idx
                      ? 'w-7 sm:w-8 bg-blue-700 shadow-xs'
                      : 'w-2.5 bg-slate-200 hover:bg-slate-300'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Legal & Tender Assurance Card */}
        <div className="mt-8 sm:mt-10 p-4 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-left">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold shrink-0 border border-emerald-200 shadow-xs">
              <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                Punya Kebutuhan Pengadaan Seragam Instansi, Perusahaan, Kampus atau Sekolah?
              </h4>
              <p className="text-[11px] sm:text-xs text-slate-600">
                CV Andhara Konveksi siap menerbitkan Surat Penawaran Resmi, Invoice, MoU Kerjasama, hingga Faktur Pajak CV resmi.
              </p>
            </div>
          </div>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-sm transition active:scale-95 shrink-0 whitespace-nowrap group"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0 group-hover:scale-110 transition-transform" />
            <span>Minta Penawaran Kerjasama</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0 group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>

      </div>
    </section>
  );
}
