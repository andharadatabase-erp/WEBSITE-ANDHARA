import Image from 'next/image';
import { COMPANY_INFO, CLIENTS } from '@/data/andharaData';
import { ArrowUp, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="pt-14 md:pt-20 text-[#5A6475] bg-[#FCFCFE]">
      <div className="cd-wrap">
        {/* Top 12-Column Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Brand Column (1..5) */}
          <div className="lg:col-span-5 space-y-4">
            <a
              href="#top"
              className="inline-flex items-center gap-3 text-[#0B1220] group"
            >
              <span className="w-10 h-10 rounded-full bg-white ring-1 ring-[#0B1220]/10 overflow-hidden flex items-center justify-center shrink-0">
                <Image
                  src="/images/andhara-logo.png"
                  alt="CV Andhara Konveksi"
                  width={36}
                  height={36}
                  className="object-contain p-0.5"
                />
              </span>
              <div>
                <span className="font-[var(--ff-head)] font-semibold text-[18px] tracking-[-0.02em] block leading-none">
                  CV ANDHARA KONVEKSI
                </span>
                <span className="text-[12px] text-[#5A6475] block mt-1">
                  Pabrik Konveksi &amp; Garment Tangan Pertama Cirebon
                </span>
              </div>
            </a>

            <p className="text-[14px] leading-relaxed max-w-[38ch]">
              Mitra resmi pembuatan seragam kemeja PDH/PDL, jas almamater kampus,
              toga wisuda, jaket varsity, jersey olahraga full print, dan kaos sablon
              bergaransi dengan fasilitas mesin produksi in-house lengkap.
            </p>

            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#EEF2F8] text-[12.5px] text-[#0B1220]">
              <ShieldCheck className="w-4 h-4 text-[#1257E3] shrink-0" />
              <span>{COMPANY_INFO.legalitas}</span>
            </div>
          </div>

          {/* 3 Link Columns (7..12) */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h4 className="text-[13.5px] font-semibold text-[#0B1220] mb-3">
                Navigasi
              </h4>
              <ul className="space-y-2 text-[14px]">
                <li>
                  <a href="#beranda" className="hover:text-[#0B1220] transition-colors">
                    Beranda
                  </a>
                </li>
                <li>
                  <a href="#klien" className="hover:text-[#0B1220] transition-colors">
                    Klien Kami ({CLIENTS.length}+)
                  </a>
                </li>
                <li>
                  <a href="#fasilitas" className="hover:text-[#0B1220] transition-colors">
                    Fasilitas Mesin
                  </a>
                </li>
                <li>
                  <a href="#katalog" className="hover:text-[#0B1220] transition-colors">
                    Katalog Produk
                  </a>
                </li>
                <li>
                  <a href="#panduan-bahan" className="hover:text-[#0B1220] transition-colors">
                    Panduan Bahan
                  </a>
                </li>
                <li>
                  <a href="#kalkulator" className="hover:text-[#0B1220] transition-colors">
                    Kalkulator Biaya
                  </a>
                </li>
                <li>
                  <a href="#alur-order" className="hover:text-[#0B1220] transition-colors">
                    Alur Pemesanan
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-[13.5px] font-semibold text-[#0B1220] mb-3">
                Layanan Spesialis
              </h4>
              <ul className="space-y-2 text-[14px]">
                <li>Kemeja PDH / PDL</li>
                <li>Jas Almamater</li>
                <li>Toga Wisuda Lengkap</li>
                <li>Jaket Varsity &amp; Bomber</li>
                <li>Jersey Sublime Full Print</li>
                <li>Kaos Sablon DTF / Plastisol</li>
                <li>Bordir Komputer Otomatis</li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h4 className="text-[13.5px] font-semibold text-[#0B1220] mb-3">
                Workshop Cirebon
              </h4>
              <p className="text-[13.5px] leading-relaxed">
                {COMPANY_INFO.address}
              </p>
              <p className="text-[13.5px] mt-3 font-medium text-[#0B1220] tabular-nums">
                {COMPANY_INFO.whatsappFormatted}
              </p>
              <p className="text-[12.5px] mt-1">{COMPANY_INFO.businessHours}</p>
            </div>
          </div>
        </div>

        {/* Bottom Hairline Bar */}
        <div className="mt-12 pt-6 border-t border-[#0B1220]/8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px]">
          <p>&copy; 2026 CV ANDHARA KONVEKSI. Hak Cipta Dilindungi.</p>
          <p className="text-center">
            Melayani Cirebon, Ciayumajakuning &amp; seluruh Indonesia
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 font-medium text-[#0B1220] hover:text-[#1257E3] transition-colors"
          >
            <span>Kembali ke Atas</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Signature Sky-Filled Giant Wordmark (DESIGN.md .f-sky) */}
      <div className="cd-f-sky" aria-hidden="true">
        <span className="cd-f-word">ANDHARA</span>
      </div>
    </footer>
  );
}
