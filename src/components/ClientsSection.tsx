'use client';

import { useState } from 'react';
import Image from 'next/image';
import { CLIENTS, COMPANY_INFO } from '@/data/andharaData';
import ScrollReveal from '@/components/ScrollReveal';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { Building2, GraduationCap, Briefcase, Sparkles, ArrowRight, ShieldCheck, Layers } from 'lucide-react';

export default function ClientsSection() {
  const [activeCategory, setActiveCategory] = useState<string>('all');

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
      label: 'Perusahaan & Korporasi',
      count: CLIENTS.filter((c) => c.category === 'perusahaan').length,
      icon: Briefcase,
    },
    {
      id: 'kampus',
      label: 'Kampus & Universitas',
      count: CLIENTS.filter((c) => c.category === 'kampus').length,
      icon: GraduationCap,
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
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/70 border border-blue-200 text-blue-800 text-xs sm:text-sm font-semibold shadow-xs">
            <Sparkles className="w-4 h-4 text-blue-700 animate-pulse" />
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
                className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-slate-50/80 border border-slate-100 hover:border-blue-300 hover:bg-blue-50/40 transition shrink-0 group cursor-default"
              >
                <div className="relative w-16 h-8 sm:w-20 sm:h-9">
                  <Image
                    src={client.logo}
                    alt={client.name}
                    fill
                    sizes="80px"
                    className="object-contain filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-300"
                  />
                </div>
                <span className="text-xs font-bold text-slate-700 group-hover:text-blue-700 transition-colors whitespace-nowrap">
                  {client.name.split(' (')[0]}
                </span>
              </div>
            ))}

            {/* Duplicate Set for Seamless Continuous Loop */}
            {CLIENTS.map((client) => (
              <div
                key={`ticker-2-${client.id}`}
                className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-slate-50/80 border border-slate-100 hover:border-blue-300 hover:bg-blue-50/40 transition shrink-0 group cursor-default"
              >
                <div className="relative w-16 h-8 sm:w-20 sm:h-9">
                  <Image
                    src={client.logo}
                    alt={client.name}
                    fill
                    sizes="80px"
                    className="object-contain filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-300"
                  />
                </div>
                <span className="text-xs font-bold text-slate-700 group-hover:text-blue-700 transition-colors whitespace-nowrap">
                  {client.name.split(' (')[0]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Animated Category Filter Menu ("Menu Klien Kami") */}
        <div className="mt-8 flex items-center justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 p-1.5 rounded-2xl bg-white border border-slate-200 shadow-sm">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-blue-700 text-white shadow-md shadow-blue-700/25 ring-2 ring-blue-700/20 scale-[1.02] animate-tab-active'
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

        {/* 20 Client Logos Grid with Staggered Entrance Animation */}
        <div className="mt-6 sm:mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
          {filteredClients.map((client, index) => (
            <div
              key={`${activeCategory}-${client.id}`}
              style={{ animationDelay: `${index * 35}ms` }}
              className="animate-client-card opacity-0 bg-white rounded-2xl border border-slate-200/90 p-3.5 sm:p-4 flex flex-col items-center justify-between text-center hover:border-blue-400 hover:shadow-xl hover:shadow-blue-500/10 hover:-translate-y-1.5 transition-all duration-300 ease-out group"
            >
              {/* Logo Area */}
              <div className="relative w-full h-16 sm:h-20 flex items-center justify-center p-2 rounded-xl bg-slate-50/70 border border-slate-100 group-hover:bg-gradient-to-br group-hover:from-blue-50/70 group-hover:to-white group-hover:border-blue-200/70 transition-all duration-300">
                <Image
                  src={client.logo}
                  alt={client.name}
                  fill
                  sizes="(max-width: 640px) 45vw, (max-width: 1024px) 25vw, 200px"
                  className="object-contain p-1 group-hover:scale-110 transition-transform duration-300 ease-out"
                />
              </div>

              {/* Text Info */}
              <div className="mt-3 w-full">
                <span className="text-[9px] sm:text-[10px] font-bold text-blue-700 bg-blue-50/90 px-2 py-0.5 rounded-full inline-block border border-blue-200/70 mb-1 group-hover:bg-blue-100/70 transition-colors">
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
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold shrink-0 border border-emerald-200 shadow-xs">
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
