'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { COMPANY_INFO } from '@/data/andharaData';
import { Menu, X, ChevronRight, Phone, MapPin, Clock } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('beranda');

  const navLinks = [
    { name: 'Beranda', href: '#beranda', desc: 'Halaman Utama & Profil Pabrik' },
    { name: 'Klien Kami', href: '#klien', desc: '180+ Instansi, BUMN & Kampus' },
    { name: 'Katalog Produk', href: '#katalog', desc: 'Kemeja PDH, Jas Almamater, Jersey & Jaket' },
    { name: 'Fasilitas Mesin', href: '#fasilitas', desc: 'Bordir Komputer, Sublime & Sablon In-House' },
    { name: 'Panduan Bahan', href: '#panduan-bahan', desc: 'Karakteristik & Grade Kain Berkualitas' },
    { name: 'Kalkulator Biaya', href: '#kalkulator', desc: 'Hitung Estimasi Anggaran Otomatis' },
    { name: 'Alur Order', href: '#alur-order', desc: 'Prosedur Pemesanan & Garansi Mutu' },
    { name: 'Kontak & Lokasi', href: '#kontak', desc: 'Alamat Workshop Cirebon & Kontak Tim' },
  ];

  const waUrl = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(
    'Halo CV Andhara Konveksi Cirebon, saya ingin berkonsultasi mengenai pemesanan seragam...'
  )}`;

  // Scroll spy to detect active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['beranda', 'klien', 'katalog', 'fasilitas', 'panduan-bahan', 'kalkulator', 'alur-order', 'kontak'];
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

  // Handle ESC key and lock body scroll when drawer is open
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    if (menuOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      {/* Sticky Clean Header Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md shadow-xs border-b border-slate-200/80 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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

            {/* Right Action: WhatsApp CTA + Modern Hamburger Button (Garis 3) */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              {/* WhatsApp CTA Button */}
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-xs hover:shadow-md transition active:scale-95 whitespace-nowrap group"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0 group-hover:scale-110 transition-transform" />
                <span className="hidden xs:inline sm:inline">Konsultasi WA</span>
                <span className="xs:hidden sm:hidden">Chat WA</span>
              </a>

              {/* Garis 3 (Hamburger Menu Button) */}
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Buka Menu Navigasi"
                className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200/90 text-slate-800 font-bold text-xs sm:text-sm border border-slate-200 transition active:scale-95 cursor-pointer shadow-xs group"
              >
                <Menu className="w-5 h-5 text-slate-800 group-hover:text-blue-700 transition-colors" />
                <span className="hidden sm:inline font-bold text-slate-700 group-hover:text-blue-700 transition-colors">Menu</span>
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Slide-over Drawer & Overlay Backdrop */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop Blur Overlay */}
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Side Drawer Container */}
          <aside
            aria-label="Menu Utama CV Andhara Konveksi"
            className="fixed inset-y-0 right-0 max-w-full flex pl-10 z-50"
          >
            <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-200">
              
              {/* Drawer Header */}
              <div className="p-5 sm:p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
                <div className="flex items-center gap-3">
                  <div className="relative w-10 h-10 rounded-full p-0.5 bg-white border border-slate-200 shadow-xs flex items-center justify-center shrink-0">
                    <Image
                      src="/images/andhara-logo.png"
                      alt="CV Andhara"
                      width={38}
                      height={38}
                      className="object-contain rounded-full"
                    />
                  </div>
                  <div>
                    <h3 className="font-black text-slate-900 text-base leading-tight">
                      CV ANDHARA KONVEKSI
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">
                      Menu &amp; Navigasi Halaman
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Tutup Menu"
                  className="p-2 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-white border border-transparent hover:border-slate-200 transition cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Navigation Links */}
              <nav className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 divide-y divide-slate-100">
                {navLinks.map((link, idx) => {
                  const sectionId = link.href.replace('#', '');
                  const isActive = activeSection === sectionId;
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={handleLinkClick}
                      className={`group flex items-center justify-between py-3.5 px-3 rounded-xl transition duration-150 ${
                        isActive
                          ? 'bg-blue-50/80 text-blue-700'
                          : 'text-slate-700 hover:bg-slate-50 hover:text-blue-700'
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <span
                          className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 transition ${
                            isActive
                              ? 'bg-blue-600 text-white'
                              : 'bg-slate-100 text-slate-500 group-hover:bg-blue-100 group-hover:text-blue-700'
                          }`}
                        >
                          {idx + 1}
                        </span>
                        <div>
                          <div className="font-bold text-sm sm:text-base leading-snug">
                            {link.name}
                          </div>
                          <div className="text-[11px] text-slate-500 font-normal leading-tight">
                            {link.desc}
                          </div>
                        </div>
                      </div>

                      <ChevronRight
                        className={`w-4 h-4 shrink-0 transition-transform group-hover:translate-x-1 ${
                          isActive ? 'text-blue-600' : 'text-slate-300 group-hover:text-blue-600'
                        }`}
                      />
                    </a>
                  );
                })}
              </nav>

              {/* Drawer Footer & Quick Contacts */}
              <div className="p-5 sm:p-6 bg-slate-50 border-t border-slate-200 space-y-4">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm text-center shadow-md hover:shadow-lg active:scale-95 transition"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  <span>Konsultasi WhatsApp (Fast Response)</span>
                </a>

                <div className="pt-2 text-xs text-slate-600 space-y-1.5 border-t border-slate-200/80">
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <span>Senin - Sabtu: 08.00 - 17.00 WIB</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <span>Hotline: +62 812-2468-198</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                    <span>Workshop: Kec. Sumber, Kab. Cirebon, Jawa Barat</span>
                  </div>
                </div>
              </div>

            </div>
          </aside>
        </div>
      )}
    </>
  );
}
