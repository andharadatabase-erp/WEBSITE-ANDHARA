'use client';

import { useState } from 'react';
import Image from 'next/image';
import { PRODUCTS, COMPANY_INFO } from '@/data/andharaData';
import ScrollReveal from '@/components/ScrollReveal';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { Sparkles, Check, Tag } from 'lucide-react';

export default function ProductCatalog() {
  const [activeTab, setActiveTab] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'Semua Produk' },
    { id: 'kemeja', label: 'Kemeja PDH / PDL' },
    { id: 'kampus', label: 'Jas Almamater & Toga' },
    { id: 'jaket', label: 'Jaket & Varsity' },
    { id: 'jersey', label: 'Jersey Full Sublime' },
    { id: 'kaos', label: 'Kaos & Polo Sablon' },
    { id: 'seragam', label: 'Batik & Olahraga' },
  ];

  const filteredProducts =
    activeTab === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeTab);

  return (
    <section id="katalog" className="py-20 bg-white text-slate-900 relative border-b border-slate-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <ScrollReveal animation="fade-up" className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-blue-700" />
            <span>Katalog Produksi Unggulan</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900">
            Pilihan Seragam & Konveksi Berkualitas
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Kustomisasi bebas mulai dari pemilihan bahan kain, warna, potongan pola, hingga aplikasi bordir dan sablon digital sesuai identitas organisasi Anda.
          </p>
        </ScrollReveal>

        {/* Category Tabs */}
        <ScrollReveal animation="fade-up" delay={150} className="mt-10 flex items-center justify-center flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                activeTab === cat.id
                  ? 'bg-blue-700 text-white shadow-sm'
                  : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </ScrollReveal>

        {/* Product Cards Grid with Staggered Reveal */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product, idx) => {
            const productWaUrl = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(
              `Halo CV Andhara Konveksi Cirebon, saya ingin konsultasi pemesanan: ${product.name} (Minimal order ${product.minOrder}). Mohon info harga & waktu pengerjaannya.`
            )}`;

            return (
              <ScrollReveal
                key={product.id}
                animation="fade-up"
                delay={(idx % 4) * 100}
                className="rounded-2xl bg-white border border-slate-200 hover:border-blue-400 flex flex-col justify-between overflow-hidden group hover:shadow-lg transition-all duration-300"
              >
                <div>
                  {/* Product Image */}
                  <div className="relative h-56 w-full bg-slate-100 overflow-hidden">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Tag badge */}
                    {product.tag && (
                      <span className="absolute top-2.5 left-2.5 text-[9px] font-extrabold uppercase px-2 py-0.5 rounded bg-blue-700 text-white shadow-sm">
                        {product.tag}
                      </span>
                    )}

                    {/* Min Order Badge */}
                    <span className="absolute bottom-3 right-3 text-[11px] font-bold px-2 py-0.5 rounded bg-white/95 text-slate-800 border border-slate-200 shadow-sm backdrop-blur-sm">
                      Min. {product.minOrder}
                    </span>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 space-y-3">
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors line-clamp-1">
                      {product.name}
                    </h3>
                    
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>

                    {/* Recommended Fabrics */}
                    <div className="pt-2">
                      <span className="text-[11px] font-semibold text-slate-600 block mb-1.5 flex items-center gap-1">
                        <Tag className="w-3 h-3 text-blue-700" /> Rekomendasi Bahan:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {product.recommendedFabrics.map((fabric, fIdx) => (
                          <span
                            key={fIdx}
                            className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200"
                          >
                            {fabric}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Key features bullets */}
                    <div className="pt-2 space-y-1.5 border-t border-slate-100">
                      {product.features.map((feat, ftIdx) => (
                        <div key={ftIdx} className="flex items-center gap-1.5 text-xs text-slate-700">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span className="line-clamp-1">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer CTA Button */}
                <div className="p-4 pt-0">
                  <a
                    href={productWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-white hover:bg-emerald-600 text-slate-800 hover:text-white font-bold text-xs sm:text-sm border border-slate-300 hover:border-emerald-600 transition-all duration-200"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-emerald-600 group-hover:text-white" />
                    <span>Tanya Harga Produk Ini</span>
                  </a>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

      </div>
    </section>
  );
}
