'use client';

import { useState } from 'react';
import { COMPANY_INFO, FAQS } from '@/data/andharaData';
import ScrollReveal from '@/components/ScrollReveal';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { MapPin, Phone, Clock, ChevronDown, ShieldCheck, Sparkles } from 'lucide-react';

export default function LocationSection() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const waUrl = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(
    'Halo CV Andhara Konveksi, saya mau janjian datang ke workshop Cirebon untuk cek sampel bahan...'
  )}`;

  return (
    <section id="kontak" className="py-20 bg-white text-slate-900 relative border-b border-slate-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Workshop Location & Contact with Slide-in from Left */}
          <ScrollReveal animation="fade-right" duration={800} className="lg:col-span-5 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-semibold uppercase tracking-wider mb-3">
                <MapPin className="w-3.5 h-3.5 text-blue-700" />
                <span>Workshop & Alamat Pabrik</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                Kunjungi Workshop Kami di Cirebon
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm mt-2 leading-relaxed">
                Mau fitting ukuran, melihat langsung mesin bordir & sablon beroperasi, atau meraba katalog kain asli? Anda sangat dipersilakan datang ke workshop kami.
              </p>
            </div>

            {/* Contact Details Card */}
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-6 space-y-4">
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase text-slate-500">Alamat Workshop</h4>
                  <p className="text-sm font-semibold text-slate-900 mt-0.5">
                    {COMPANY_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase text-slate-500">WhatsApp Marketing / Konsultasi</h4>
                  <p className="text-sm font-semibold text-emerald-700 mt-0.5">
                    {COMPANY_INFO.whatsappFormatted}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase text-slate-500">Jam Operasional</h4>
                  <p className="text-sm font-semibold text-slate-900 mt-0.5">
                    {COMPANY_INFO.businessHours}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase text-slate-500">Status Legalitas</h4>
                  <p className="text-xs font-medium text-slate-700 mt-0.5">
                    {COMPANY_INFO.legalitas}
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-2">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-sm transition"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Jadwalkan Kunjungan ke Workshop</span>
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column: Frequently Asked Questions (FAQ) with Slide-in from Right */}
          <ScrollReveal animation="fade-left" duration={800} delay={150} className="lg:col-span-7 space-y-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-semibold uppercase tracking-wider mb-3">
                <Sparkles className="w-3.5 h-3.5 text-blue-700" />
                <span>FAQ</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                Pertanyaan yang Sering Diajukan
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm mt-1">
                Informasi seputar minimal order, legalitas faktur pajak, pengiriman ke luar pulau, dan waktu pengerjaan.
              </p>
            </div>

            <div className="space-y-3 mt-6">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={idx}
                    className={`rounded-xl border transition overflow-hidden ${
                      isOpen ? 'border-blue-300 bg-blue-50/20' : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <button
                      onClick={() => toggleFaq(idx)}
                      className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 text-sm sm:text-base font-bold text-slate-900 hover:text-blue-700 transition cursor-pointer"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-blue-700' : 'text-slate-400'
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-5 sm:px-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </ScrollReveal>

        </div>

      </div>
    </section>
  );
}
