'use client';

import { useState } from 'react';
import Image from 'next/image';
import { CLIENTS, COMPANY_INFO } from '@/data/andharaData';
import ScrollReveal from '@/components/ScrollReveal';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { Building2, GraduationCap, Briefcase, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

export default function ClientsSection() {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'Semua Klien', count: CLIENTS.length },
    {
      id: 'instansi',
      label: 'Instansi & BUMN',
      count: CLIENTS.filter((c) => c.category === 'instansi').length,
    },
    {
      id: 'perusahaan',
      label: 'Perusahaan & Korporasi',
      count: CLIENTS.filter((c) => c.category === 'perusahaan').length,
    },
    {
      id: 'kampus',
      label: 'Kampus & Universitas',
      count: CLIENTS.filter((c) => c.category === 'kampus').length,
    },
  ];

  const filteredClients =
    activeCategory === 'all'
      ? CLIENTS
      : CLIENTS.filter((c) => c.category === activeCategory);

  const waUrl = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(
    'Halo CV Andhara Konveksi, kami dari instansi/perusahaan/kampus ingin mengajukan penawaran dan kerjasama pengadaan seragam...'
  )}`;

  return (
    <section id="klien" className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200 text-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <ScrollReveal animation="fade-up" className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/70 border border-blue-200 text-blue-800 text-xs sm:text-sm font-semibold">
            <Sparkles className="w-4 h-4 text-blue-700" />
            <span>Klien &amp; Mitra Terpercaya</span>
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Dipercaya <span className="text-blue-700">180+ Instansi BUMN</span>, Perusahaan &amp; Kampus Ternama.
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Portofolio resmi produksi massal seragam dinas, jas almamater, wearpack safety, kemeja PDH, dan jersey sublime printing untuk berbagai organisasi skala nasional.
          </p>
        </ScrollReveal>

        {/* Infinite Auto-Scrolling Marquee Ticker */}
        <div className="mt-8 sm:mt-10 overflow-hidden relative rounded-2xl bg-white border border-slate-200/80 p-3 sm:p-4 shadow-sm">
          {/* Gradient Edge Masks */}
          <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-20 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-20 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

          <div className="animate-marquee items-center gap-6 sm:gap-10">
            {/* First Set of 20 Logos */}
            {CLIENTS.map((client) => (
              <div
                key={`ticker-1-${client.id}`}
                className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-slate-50/70 border border-slate-100 hover:border-blue-300 transition shrink-0"
              >
                <div className="relative w-16 h-8 sm:w-20 sm:h-9">
                  <Image
                    src={client.logo}
                    alt={client.name}
                    fill
                    sizes="80px"
                    className="object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
                  />
                </div>
                <span className="text-xs font-bold text-slate-700 whitespace-nowrap">
                  {client.name.split(' (')[0]}
                </span>
              </div>
            ))}

            {/* Duplicate Set for Seamless Continuous Loop */}
            {CLIENTS.map((client) => (
              <div
                key={`ticker-2-${client.id}`}
                className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-slate-50/70 border border-slate-100 hover:border-blue-300 transition shrink-0"
              >
                <div className="relative w-16 h-8 sm:w-20 sm:h-9">
                  <Image
                    src={client.logo}
                    alt={client.name}
                    fill
                    sizes="80px"
                    className="object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
                  />
                </div>
                <span className="text-xs font-bold text-slate-700 whitespace-nowrap">
                  {client.name.split(' (')[0]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-blue-700 text-white shadow-sm'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat.id === 'instansi' && <Building2 className="w-3.5 h-3.5" />}
                {cat.id === 'perusahaan' && <Briefcase className="w-3.5 h-3.5" />}
                {cat.id === 'kampus' && <GraduationCap className="w-3.5 h-3.5" />}
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                    isActive ? 'bg-blue-800 text-blue-100' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* 20 Client Logos Grid */}
        <div className="mt-6 sm:mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
          {filteredClients.map((client) => (
            <div
              key={client.id}
              className="bg-white rounded-xl border border-slate-200 p-3 sm:p-4 flex flex-col items-center justify-between text-center hover:border-blue-400 hover:shadow-md transition-all group"
            >
              {/* Logo Area */}
              <div className="relative w-full h-14 sm:h-16 flex items-center justify-center p-1 bg-slate-50/50 rounded-lg group-hover:bg-blue-50/40 transition-colors">
                <Image
                  src={client.logo}
                  alt={client.name}
                  fill
                  sizes="(max-width: 640px) 45vw, (max-width: 1024px) 25vw, 200px"
                  className="object-contain p-1 group-hover:scale-105 transition-transform duration-200"
                />
              </div>

              {/* Text Info */}
              <div className="mt-2.5 w-full">
                <span className="text-[9px] sm:text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full inline-block border border-blue-100 mb-1">
                  {client.categoryLabel}
                </span>
                <h3 className="text-xs sm:text-sm font-bold text-slate-900 line-clamp-1 group-hover:text-blue-700 transition-colors">
                  {client.name}
                </h3>
                <p className="text-[10px] sm:text-[11px] text-slate-500 line-clamp-1 mt-0.5 font-normal">
                  {client.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Legal & Tender Assurance Card */}
        <div className="mt-8 sm:mt-10 p-4 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-left">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold shrink-0 border border-emerald-200">
              <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                Punya Kebutuhan Pengadaan Seragam Instansi / BEM Kampus?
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
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-sm transition active:scale-95 shrink-0 whitespace-nowrap"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>Minta Penawaran Kerjasama</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
          </a>
        </div>

      </div>
    </section>
  );
}
