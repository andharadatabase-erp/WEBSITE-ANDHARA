'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { COMPANY_INFO } from '@/data/andharaData';
import { Menu, X, ChevronRight } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('beranda');

  const navLinks = [
    { name: 'Beranda', href: '#beranda' },
    { name: 'Klien Kami', href: '#klien' },
    { name: 'Katalog', href: '#katalog' },
    { name: 'Fasilitas Mesin', href: '#fasilitas' },
    { name: 'Panduan Bahan', href: '#panduan-bahan' },
    { name: 'Kalkulator', href: '#kalkulator' },
    { name: 'Alur Order', href: '#alur-order' },
    { name: 'Kontak', href: '#kontak' },
  ];

  const waUrl = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(
    'Halo CV Andhara Konveksi Cirebon, saya ingin berkonsultasi mengenai pemesanan seragam...'
  )}`;

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['beranda', 'klien', 'fasilitas', 'katalog', 'panduan-bahan', 'kalkulator', 'alur-order', 'kontak'];
      const scrollPos = window.scrollY + 140;
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-xs border-b border-slate-200/80 transition-all">
      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-3">
          
          {/* Brand Logo & Name */}
          <a href="#beranda" className="flex items-center gap-3 shrink-0 group">
            <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full p-0.5 bg-white border border-slate-200/90 shadow-xs flex items-center justify-center shrink-0 group-hover:border-blue-600 group-hover:scale-105 transition-all duration-200">
              <Image
                src="/images/andhara-logo.png"
                alt="CV Andhara Konveksi"
                width={46}
                height={46}
                className="object-contain rounded-full"
                priority
              />
            </div>
            <div className="whitespace-nowrap">
              <div className="flex items-center gap-1.5">
                <span className="font-black text-lg sm:text-xl tracking-tight text-slate-900 group-hover:text-blue-700 transition-colors">
                  ANDHARA
                </span>
                <span className="text-[9px] sm:text-[10px] px-1.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 font-bold uppercase tracking-wider">
                  Konveksi
                </span>
              </div>
              <p className="text-[10px] sm:text-[11px] text-slate-500 font-medium leading-none mt-0.5">
                Pabrik &amp; Garment Cirebon
              </p>
            </div>
          </a>

          {/* Desktop Navigation Menu (Neat & Centered Dock) */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 bg-slate-100/80 p-1.5 rounded-2xl border border-slate-200/70 shadow-xs">
            {navLinks.map((link) => {
              const sectionId = link.href.replace('#', '');
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`px-3 py-1.5 rounded-xl text-xs xl:text-sm font-semibold transition-all duration-150 whitespace-nowrap ${
                    isActive
                      ? 'bg-white text-blue-700 shadow-xs font-bold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right Action on Header */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Desktop WhatsApp CTA Button */}
            <div className="hidden sm:flex items-center">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-xs hover:shadow-md transition active:scale-95 whitespace-nowrap group"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0 group-hover:scale-110 transition-transform" />
                <span>Konsultasi WA</span>
              </a>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden p-2 rounded-xl text-slate-800 hover:bg-slate-100 active:bg-slate-200 transition cursor-pointer flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-blue-600 min-w-[42px] min-h-[42px]"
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

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-1 shadow-2xl animate-in slide-in-from-top-2 duration-150 relative z-50">
          <div className="flex flex-col divide-y divide-slate-100">
            {navLinks.map((link) => {
              const sectionId = link.href.replace('#', '');
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between py-3 px-2 text-sm font-bold transition ${
                    isActive ? 'text-blue-700 bg-blue-50/60 rounded-lg' : 'text-slate-800 hover:text-blue-700 hover:bg-slate-50'
                  }`}
                >
                  <span>{link.name}</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </a>
              );
            })}
          </div>

          <div className="pt-4 border-t border-slate-200">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm text-center shadow-md active:scale-95 transition"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>Chat WhatsApp Marketing (Fast Response)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
