'use client';

import { useState } from 'react';
import Image from 'next/image';
import { COMPANY_INFO } from '@/data/andharaData';
import { Menu, X, PhoneCall, ChevronRight, MapPin, Clock } from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Beranda', href: '#beranda' },
    { name: 'Fasilitas Mesin', href: '#fasilitas' },
    { name: 'Katalog Produk', href: '#katalog' },
    { name: 'Panduan Bahan', href: '#panduan-bahan' },
    { name: 'Kalkulator Biaya', href: '#kalkulator' },
    { name: 'Alur Order', href: '#alur-order' },
    { name: 'Kontak & Lokasi', href: '#kontak' },
  ];

  const waUrl = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(
    'Halo CV Andhara Konveksi Cirebon, saya ingin berkonsultasi mengenai pemesanan seragam...'
  )}`;

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-slate-200 transition-all">
      {/* 1. Top Bar: Sleek Dark-Slate Utility Header */}
      <div className="bg-slate-900 text-slate-300 text-xs py-1.5 sm:py-2 px-3 sm:px-6 lg:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
          
          {/* Left Info: Factory status & location */}
          <div className="flex items-center gap-2 sm:gap-4 text-[11px] sm:text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-400 whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Pabrik Tangan Pertama Cirebon
            </span>
            <span className="hidden md:inline text-slate-700">|</span>
            <span className="hidden md:inline-flex items-center gap-1 text-slate-300 whitespace-nowrap">
              <MapPin className="w-3.5 h-3.5 text-blue-400 shrink-0" />
              Workshop Cirebon
            </span>
            <span className="hidden xl:inline text-slate-700">|</span>
            <span className="hidden xl:inline text-slate-400 whitespace-nowrap">
              Bordir, Sablon DTF & Sublime In-House
            </span>
          </div>

          {/* Right Info: Working Hours & Direct Hotline */}
          <div className="flex items-center gap-2 sm:gap-4 text-[11px] sm:text-xs whitespace-nowrap">
            <div className="hidden sm:flex items-center gap-1.5 text-slate-400">
              <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span>{COMPANY_INFO.businessHours}</span>
            </div>
            <span className="hidden sm:inline text-slate-700">|</span>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300 font-semibold transition"
            >
              <PhoneCall className="w-3.5 h-3.5 shrink-0" />
              <span>{COMPANY_INFO.whatsappFormatted}</span>
            </a>
          </div>

        </div>
      </div>

      {/* 2. Main Navbar: Clean, Professional & Mobile-Friendly */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-3">
          
          {/* Brand Logo & Name */}
          <a href="#beranda" className="flex items-center gap-2.5 sm:gap-3 shrink-0 group">
            <div className="relative w-9 h-9 sm:w-11 sm:h-11 bg-white rounded-lg p-0.5 sm:p-1 border border-slate-200 flex items-center justify-center shrink-0 shadow-sm group-hover:border-blue-600 transition-colors">
              <Image
                src="/images/andhara-logo.png"
                alt="CV Andhara Konveksi"
                width={36}
                height={36}
                className="object-contain"
                priority
              />
            </div>
            <div className="whitespace-nowrap">
              <div className="flex items-center gap-1 sm:gap-1.5">
                <span className="font-extrabold text-base sm:text-xl tracking-tight text-slate-900 group-hover:text-blue-700 transition-colors">
                  ANDHARA
                </span>
                <span className="text-[9px] sm:text-[10px] px-1 sm:px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 font-bold uppercase tracking-wide">
                  Konveksi
                </span>
              </div>
              <p className="text-[10px] sm:text-[11px] text-slate-500 font-medium leading-none mt-0.5">
                Pabrik & Garment Cirebon
              </p>
            </div>
          </a>

          {/* Desktop Navigation Menu (Large screens only) */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2 whitespace-nowrap">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-3 py-2 text-sm font-semibold text-slate-700 hover:text-blue-700 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action on Header */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Desktop WhatsApp CTA Button */}
            <div className="hidden sm:flex items-center">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-sm transition active:scale-95 whitespace-nowrap"
              >
                <PhoneCall className="w-4 h-4 shrink-0" />
                <span>Konsultasi WA</span>
              </a>
            </div>

            {/* Mobile Hamburger Button (Accessible, large touch area, fully clickable) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden p-2 rounded-lg text-slate-800 hover:bg-slate-100 active:bg-slate-200 transition cursor-pointer flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-blue-600 min-w-[42px] min-h-[42px]"
              aria-label={mobileMenuOpen ? 'Tutup Menu' : 'Buka Menu'}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-slate-900" />
              ) : (
                <Menu className="w-6 h-6 text-slate-900" />
              )}
            </button>
          </div>

        </div>
      </div>

      {/* 3. Mobile Drawer Menu: Accessible & Smooth Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-1 shadow-2xl animate-in slide-in-from-top-2 duration-150 relative z-50">
          <div className="flex flex-col divide-y divide-slate-100">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between py-3 px-2 text-sm font-bold text-slate-800 hover:text-blue-700 hover:bg-slate-50 active:bg-blue-50 transition"
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </a>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-200">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm text-center shadow-md active:scale-95 transition"
            >
              <PhoneCall className="w-4 h-4 shrink-0" />
              <span>Chat WhatsApp Marketing (Fast Response)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
