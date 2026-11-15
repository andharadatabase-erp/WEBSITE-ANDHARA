import Image from 'next/image';
import { COMPANY_INFO, CLIENTS } from '@/data/andharaData';
import { ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-blue-900 via-blue-900 to-slate-950 text-white border-t border-blue-800 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-12 border-b border-blue-800/80">
          
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-white rounded-xl p-1 border border-white/20 flex items-center justify-center shrink-0 shadow-md">
                <Image
                  src="/images/andhara-logo.png"
                  alt="CV Andhara Konveksi"
                  width={38}
                  height={38}
                  className="object-contain"
                />
              </div>
              <div>
                <span className="font-extrabold text-lg text-white tracking-tight">
                  CV ANDHARA KONVEKSI
                </span>
                <p className="text-[11px] text-blue-200 font-semibold">
                  Produsen Konveksi & Garment Tangan Pertama Cirebon
                </p>
              </div>
            </div>

            <p className="text-xs text-blue-100/90 leading-relaxed max-w-sm">
              Mitra resmi pembuatan seragam kemeja PDH/PDL, jas almamater kampus, toga wisuda, jaket varsity, jersey olahraga full print, dan kaos sablon bergaransi dengan fasilitas mesin produksi in-house lengkap.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-950/60 border border-blue-700/60 text-xs text-blue-100 shadow-sm">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{COMPANY_INFO.legalitas}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              Navigasi Halaman
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#beranda" className="text-blue-100 hover:text-white transition">Beranda</a>
              </li>
              <li>
                <a href="#klien" className="text-blue-100 hover:text-white transition">Klien &amp; Mitra Kami ({CLIENTS.length} Mitra)</a>
              </li>
              <li>
                <a href="#fasilitas" className="text-blue-100 hover:text-white transition">Fasilitas Mesin Pabrik</a>
              </li>
              <li>
                <a href="#katalog" className="text-blue-100 hover:text-white transition">Katalog Produk & Seragam</a>
              </li>
              <li>
                <a href="#panduan-bahan" className="text-blue-100 hover:text-white transition">Panduan Karakteristik Kain</a>
              </li>
              <li>
                <a href="#kalkulator" className="text-blue-100 hover:text-white transition">Simulasi Estimasi Biaya</a>
              </li>
              <li>
                <a href="#alur-order" className="text-blue-100 hover:text-white transition">Alur Cara Pemesanan</a>
              </li>
              <li>
                <a href="#kontak" className="text-blue-100 hover:text-white transition">Kontak & Alamat Workshop</a>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              Layanan Spesialis
            </h4>
            <div className="flex flex-wrap gap-1.5 text-xs">
              <span className="px-2.5 py-1 rounded-md bg-blue-950/50 border border-blue-700/50 text-blue-100">
                Kemeja PDH / PDL
              </span>
              <span className="px-2.5 py-1 rounded-md bg-blue-950/50 border border-blue-700/50 text-blue-100">
                Jas Almamater
              </span>
              <span className="px-2.5 py-1 rounded-md bg-blue-950/50 border border-blue-700/50 text-blue-100">
                Toga Wisuda Lengkap
              </span>
              <span className="px-2.5 py-1 rounded-md bg-blue-950/50 border border-blue-700/50 text-blue-100">
                Jaket Varsity & Bomber
              </span>
              <span className="px-2.5 py-1 rounded-md bg-blue-950/50 border border-blue-700/50 text-blue-100">
                Jersey Sublime Full Print
              </span>
              <span className="px-2.5 py-1 rounded-md bg-blue-950/50 border border-blue-700/50 text-blue-100">
                Kaos Sablon DTF / Plastisol
              </span>
              <span className="px-2.5 py-1 rounded-md bg-blue-950/50 border border-blue-700/50 text-blue-100">
                Bordir Komputer Otomatis
              </span>
              <span className="px-2.5 py-1 rounded-md bg-blue-950/50 border border-blue-700/50 text-blue-100">
                Seragam Olahraga Sekolah
              </span>
            </div>

            <div className="pt-2">
              <p className="text-xs text-blue-200">
                📍 <strong>Workshop Cirebon:</strong> Melayani pesanan lokal Cirebon, Indramayu, Majalengka, Kuningan (Ciayumajakuning) serta seluruh Nusantara.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-blue-200/80">
          <p>
            &copy; 2026 CV ANDHARA KONVEKSI. Hak Cipta Dilindungi Undang-Undang.
          </p>
          <p>
            Dibuat dengan standar modern di Cirebon, Jawa Barat
          </p>
        </div>

      </div>
    </footer>
  );
}
