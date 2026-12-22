'use client';

import { useState } from 'react';
import Image from 'next/image';
import { PRODUCTS, COMPANY_INFO } from '@/data/andharaData';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { Check, Tag, ShoppingBag, ArrowRight } from 'lucide-react';

export default function ProductCatalog() {
  const [activeTab, setActiveTab] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'Semua Produk' },
    { id: 'kemeja', label: 'Kemeja PDH / PDL' },
    { id: 'kampus', label: 'Jas Almamater' },
    { id: 'seragam', label: 'Wearpack & Seragam' },
    { id: 'jaket', label: 'Jaket & Varsity' },
    { id: 'jersey', label: 'Jersey Full Sublime' },
    { id: 'kaos', label: 'Kaos & Polo Sablon' },
  ];

  const filteredProducts =
    activeTab === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeTab);

  return (
    <section id="katalog" className="cd-section">
      <div className="cd-wrap">
        {/* Heading Block */}
        <div className="cd-hb">
          <p className="cd-pill">
            <span className="cd-dot">
              <ShoppingBag className="w-3 h-3 stroke-[2.2]" />
            </span>
            <span>Katalog Produksi</span>
          </p>

          <h2 className="cd-h">
            Pilihan Seragam &amp; <em>Konveksi</em> Berkualitas
          </h2>

          <p className="cd-intro">
            Kustomisasi bebas mulai dari pemilihan bahan kain, warna, potongan pola,
            hingga aplikasi bordir dan sablon digital sesuai identitas organisasi Anda.
          </p>
        </div>

        {/* Pill Category Tabs */}
        <div className="flex justify-center mb-10">
          <div className="relative w-full sm:w-auto max-w-full rounded-full bg-[#EEF2F8] overflow-hidden">
            <div className="overflow-x-auto no-scrollbar p-1.5 pr-8 sm:pr-1.5">
              <div className="inline-flex flex-nowrap items-center gap-1 min-w-max">
                {categories.map((cat) => {
                  const isActive = activeTab === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveTab(cat.id)}
                      className={`h-9 sm:h-10 px-3.5 sm:px-4 rounded-full text-[13px] sm:text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer ${
                        isActive
                          ? 'bg-white text-[#0B1220] shadow-[0_0_0_1px_rgba(11,18,32,0.08)]'
                          : 'text-[#5A6475] hover:text-[#0B1220]'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>
            <div
              aria-hidden="true"
              className="sm:hidden pointer-events-none absolute right-0 top-0 bottom-0 w-10 bg-gradient-to-l from-[#EEF2F8] via-[#EEF2F8]/80 to-transparent"
            />
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredProducts.map((product) => {
            const productWaUrl = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(
              `Halo CV Andhara Konveksi Cirebon, saya ingin konsultasi pemesanan: ${product.name} (Minimal order ${product.minOrder}). Mohon info harga & waktu pengerjaannya.`
            )}`;

            return (
              <article
                key={product.id}
                className="cd-tray cd-interactive flex flex-col"
              >
                <div className="cd-face !p-3.5 flex flex-col justify-between flex-1">
                  <div>
                    {/* Product Image */}
                    <div className="relative h-52 w-full rounded-[14px] bg-[#EEF2F8] overflow-hidden">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-500 hover:scale-105"
                      />

                      {product.tag && (
                        <span className="absolute top-2.5 left-2.5 text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#1257E3] text-white">
                          {product.tag}
                        </span>
                      )}

                      <span className="absolute bottom-2.5 right-2.5 text-[11.5px] font-medium px-2.5 py-1 rounded-full bg-white/95 text-[#0B1220] border border-[#0B1220]/8 backdrop-blur-sm">
                        Min. {product.minOrder}
                      </span>
                    </div>

                    {/* Body */}
                    <div className="px-1.5 pt-4 space-y-3">
                      <h3 className="font-[var(--ff-head)] font-semibold text-[17px] leading-snug tracking-[-0.01em] text-[#0B1220] line-clamp-2">
                        {product.name}
                      </h3>

                      <p className="text-[13px] text-[#5A6475] line-clamp-2 leading-relaxed">
                        {product.description}
                      </p>

                      {/* Recommended Fabrics */}
                      <div className="pt-1">
                        <span className="text-[11.5px] font-medium text-[#5A6475] flex items-center gap-1.5 mb-1.5">
                          <Tag className="w-3 h-3 text-[#1257E3]" />
                          Rekomendasi bahan
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {product.recommendedFabrics.map((fabric, fIdx) => (
                            <span
                              key={fIdx}
                              className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#EEF2F8] text-[#0B1220]"
                            >
                              {fabric}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Features */}
                      <ul className="pt-2.5 space-y-1.5 border-t border-[#0B1220]/8">
                        {product.features.map((feat, ftIdx) => (
                          <li
                            key={ftIdx}
                            className="flex items-start gap-2 text-[12.5px] text-[#0B1220]"
                          >
                            <Check className="w-3.5 h-3.5 text-[#1257E3] shrink-0 mt-0.5" />
                            <span className="line-clamp-1">{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Footer CTA */}
                  <div className="pt-4 px-1">
                    <a
                      href={productWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-between h-10 pl-4 pr-1.5 rounded-full bg-[#0B1220] hover:bg-[#1B2740] text-white text-[13px] font-medium transition-colors group"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                        <span>Tanya Harga</span>
                      </span>
                      <span className="w-7 h-7 rounded-full bg-white text-[#0B1220] grid place-items-center">
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
