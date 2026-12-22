'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { COMPANY_INFO } from '@/data/andharaData';
import { ArrowRight, Phone, MapPin, Clock } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isSolid, setIsSolid] = useState(false);
  const [activeSection, setActiveSection] = useState('beranda');

  const navLinks = [
    { name: 'Klien', fullName: 'Klien Kami', href: '#klien', desc: '180+ Instansi, BUMN & Kampus' },
    { name: 'Fasilitas', fullName: 'Fasilitas Mesin', href: '#fasilitas', desc: 'Bordir Komputer, Sublime & Sablon In-House' },
    { name: 'Katalog', fullName: 'Katalog Produk', href: '#katalog', desc: 'Kemeja PDH, Jas Almamater, Jersey & Jaket' },
    { name: 'Bahan', fullName: 'Panduan Bahan', href: '#panduan-bahan', desc: 'Karakteristik & Grade Kain Berkualitas' },
    { name: 'Kalkulator', fullName: 'Kalkulator Biaya', href: '#kalkulator', desc: 'Hitung Estimasi Anggaran Otomatis' },
    { name: 'Alur', fullName: 'Alur Order', href: '#alur-order', desc: 'Prosedur Pemesanan & Garansi Mutu' },
    { name: 'Kontak', fullName: 'Kontak & Lokasi', href: '#kontak', desc: 'Alamat Workshop Cirebon & FAQ' },
  ];

  const allDrawerLinks = [
    { name: 'Beranda', href: '#beranda', desc: 'Halaman Utama & Profil Pabrik' },
    ...navLinks.map((l) => ({ name: l.fullName, href: l.href, desc: l.desc })),
  ];

  const waUrl = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(
    'Halo CV Andhara Konveksi Cirebon, saya ingin berkonsultasi mengenai pemesanan seragam...'
  )}`;

  useEffect(() => {
    const handleScroll = () => {
      setIsSolid(window.scrollY > 36);

      const sections = [
        'beranda',
        'klien',
        'fasilitas',
        'katalog',
        'panduan-bahan',
        'kalkulator',
        'alur-order',
        'portofolio',
        'kontak',
      ];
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

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    if (menuOpen) {
      document.documentElement.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.documentElement.style.overflow = '';
    }
    return () => {
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed z-30 left-1/2 -translate-x-1/2 flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isSolid
            ? 'top-2.5 md:top-3.5 w-[calc(100%-16px)] md:w-[min(1120px,calc(100%-48px))] h-[60px] md:h-[64px] pl-4 pr-2 md:pl-5 md:pr-2 rounded-full bg-white/80 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_0_0_1px_rgba(11,18,32,0.06),inset_0_1px_0_rgba(255,255,255,0.9),0_14px_36px_-18px_rgba(18,52,120,0.32)] text-[#0B1220]'
            : 'top-0 w-full h-16 md:h-20 px-5 md:px-8 xl:px-12 rounded-none bg-transparent text-white'
        }`}
      >
        {/* Brand */}
        <a
          href="#beranda"
          className="inline-flex items-center gap-2.5 min-h-[44px] pr-1 justify-self-start group"
          aria-label="CV Andhara Konveksi, kembali ke atas"
        >
          <span
            className={`relative w-8 h-8 md:w-9 md:h-9 rounded-full overflow-hidden flex items-center justify-center shrink-0 transition-all ${
              isSolid
                ? 'bg-white ring-1 ring-[#0B1220]/10'
                : 'bg-white/95 ring-2 ring-white/35'
            }`}
          >
            <Image
              src="/images/andhara-logo.png"
              alt="CV Andhara Konveksi"
              width={34}
              height={34}
              className="object-contain p-0.5"
              priority
            />
          </span>
          <span className="font-[var(--ff-head)] font-semibold text-[18px] md:text-[20px] tracking-[0.02em] leading-none whitespace-nowrap uppercase">
            ANDHARA
          </span>
        </a>

        {/* Desktop Glass Pill Navigation */}
        <nav
          aria-label="Navigasi Utama"
          className={`hidden lg:flex items-center h-[48px] p-1 rounded-full transition-all duration-200 ${
            isSolid
              ? 'bg-transparent shadow-none'
              : 'bg-white/12 backdrop-blur-md shadow-[inset_0_0_0_1px_rgba(255,255,255,0.22),inset_0_1px_0_rgba(255,255,255,0.26)]'
          }`}
        >
          {navLinks.map((link) => {
            const id = link.href.replace('#', '');
            const isActive = activeSection === id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`flex items-center h-10 px-3.5 rounded-full text-[14px] font-medium whitespace-nowrap transition-colors duration-150 ${
                  isSolid
                    ? isActive
                      ? 'bg-[#EEF2F8] text-[#1257E3]'
                      : 'text-[#0B1220] hover:bg-[#EEF2F8]'
                    : isActive
                    ? 'bg-white/20 text-white'
                    : 'text-white/92 hover:bg-white/14 hover:text-white'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Right Action */}
        <div className="flex items-center gap-2 justify-self-end">
          {/* Desktop CTA */}
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden lg:inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full text-[14.5px] font-medium whitespace-nowrap transition-all duration-150 ${
              isSolid
                ? 'bg-[#1257E3] hover:bg-[#0E46BD] active:bg-[#0B3A9E] text-white shadow-[0_12px_24px_-6px_rgba(18,87,227,0.32)]'
                : 'bg-white hover:bg-[#EDF4FF] text-[#0B1220]'
            }`}
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>Konsultasi WA</span>
          </a>

          {/* Mobile/Tablet Icon-Only Animated Hamburger Button */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-sheet"
            aria-label={menuOpen ? 'Tutup Menu Navigasi' : 'Buka Menu Navigasi'}
            className={`lg:hidden relative w-11 h-11 rounded-full grid place-items-center cursor-pointer transition-all duration-200 active:scale-90 ${
              isSolid
                ? 'bg-[#0B1220] hover:bg-[#1B2740] text-white'
                : 'bg-white/16 hover:bg-white/24 text-white backdrop-blur-md shadow-[inset_0_0_0_1px_rgba(255,255,255,0.28)]'
            }`}
          >
            <span className="relative w-5 h-4 block" aria-hidden="true">
              <span
                className={`absolute left-0 w-5 h-[2px] rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen ? 'top-[7px] rotate-45' : 'top-[1px] rotate-0'
                }`}
              />
              <span
                className={`absolute left-0 top-[7px] w-5 h-[2px] rounded-full bg-current transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen ? 'opacity-0 scale-x-0' : 'opacity-100 scale-x-100'
                }`}
              />
              <span
                className={`absolute left-0 w-5 h-[2px] rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen ? 'top-[7px] -rotate-45' : 'top-[13px] rotate-0'
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      {/* Animated Full-Screen / Sheet Menu for Mobile & Tablet */}
      <div
        id="mobile-sheet"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-50 transition-visibility duration-300 ${
          menuOpen ? 'pointer-events-auto visible' : 'pointer-events-none invisible'
        }`}
      >
        <div
          className={`absolute inset-0 bg-[#0B1220]/48 backdrop-blur-[2px] transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            menuOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
        <div
          role="dialog"
          aria-modal={menuOpen}
          aria-label="Menu Navigasi CV Andhara Konveksi"
          className={`absolute inset-0 md:inset-y-0 md:left-auto md:w-[440px] flex flex-col bg-[#FCFCFE] px-5 sm:px-7 py-4 overflow-y-auto shadow-2xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            menuOpen
              ? 'opacity-100 translate-x-0'
              : 'opacity-0 translate-x-6'
          }`}
        >
          {/* Sheet Header */}
          <div className="flex items-center justify-between h-16 shrink-0">
            <a
              href="#beranda"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center gap-2.5 text-[#0B1220]"
            >
              <span className="w-9 h-9 rounded-full bg-white ring-1 ring-[#0B1220]/10 overflow-hidden flex items-center justify-center">
                <Image
                  src="/images/andhara-logo.png"
                  alt="CV Andhara"
                  width={34}
                  height={34}
                  className="object-contain p-0.5"
                />
              </span>
              <div>
                <span className="font-[var(--ff-head)] font-semibold text-[18px] tracking-[-0.02em] block leading-none">
                  Andhara Konveksi
                </span>
                <span className="text-[12px] text-[#5A6475]">Cirebon, Jawa Barat</span>
              </div>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Tutup Menu"
              className="w-11 h-11 rounded-full bg-[#0B1220] hover:bg-[#1B2740] text-white grid place-items-center cursor-pointer transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:rotate-90 active:scale-90"
            >
              <span className="relative w-4 h-4 block" aria-hidden="true">
                <span className="absolute left-0 top-[7px] w-4 h-[2px] rounded-full bg-white rotate-45" />
                <span className="absolute left-0 top-[7px] w-4 h-[2px] rounded-full bg-white -rotate-45" />
              </span>
            </button>
          </div>

          {/* Sheet Links */}
          <nav className="mt-4 divide-y divide-[#0B1220]/8 border-y border-[#0B1220]/8">
            {allDrawerLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center justify-between py-3.5 px-3 -mx-3 rounded-xl transition-colors ${
                    isActive
                      ? 'bg-[#EEF2F8] text-[#1257E3]'
                      : 'text-[#0B1220] hover:bg-[#EEF2F8]'
                  }`}
                >
                  <div>
                    <div className="font-[var(--ff-head)] font-medium text-[19px] tracking-[-0.02em] leading-snug">
                      {link.name}
                    </div>
                    <div className="text-[12.5px] text-[#5A6475]">{link.desc}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#5A6475] shrink-0" />
                </a>
              );
            })}
          </nav>

          {/* Sheet Footer */}
          <div className="mt-auto pt-6 pb-4 space-y-5">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="cd-btn cd-btn-primary w-full justify-between"
            >
              <span className="inline-flex items-center gap-2">
                <WhatsAppIcon className="w-4 h-4" />
                <span>Konsultasi WhatsApp</span>
              </span>
              <span className="cd-disc">
                <ArrowRight className="w-4 h-4" />
              </span>
            </a>

            <div className="p-4 rounded-2xl bg-[#EEF2F8] text-[12.5px] text-[#5A6475] space-y-2">
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#1257E3] shrink-0" />
                <span>{COMPANY_INFO.businessHours}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#1257E3] shrink-0" />
                <span>{COMPANY_INFO.whatsappFormatted}</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#1257E3] shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.address}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
