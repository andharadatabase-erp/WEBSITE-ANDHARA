'use client';

import { useState } from 'react';
import { COMPANY_INFO, FAQS } from '@/data/andharaData';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import {
  MapPin,
  Phone,
  Clock,
  ShieldCheck,
  Plus,
  HelpCircle,
  ArrowRight,
  Check,
} from 'lucide-react';

export default function LocationSection() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const visitWaUrl = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(
    'Halo CV Andhara Konveksi, saya mau janjian datang ke workshop Cirebon untuk cek sampel bahan...'
  )}`;

  const consultWaUrl = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(
    'Halo CV Andhara Konveksi Cirebon, saya ingin konsultasi desain mockup dan penawaran harga seragam...'
  )}`;

  return (
    <section id="kontak" className="cd-section">
      <div className="cd-wrap">
        {/* Heading Block */}
        <div className="cd-hb">
          <p className="cd-pill">
            <span className="cd-dot">
              <HelpCircle className="w-3 h-3 stroke-[2.2]" />
            </span>
            <span>Workshop &amp; FAQ</span>
          </p>

          <h2 className="cd-h">
            Kunjungi <em>Workshop Cirebon</em> &amp; Pertanyaan Umum
          </h2>

          <p className="cd-intro">
            Ingin cek langsung mesin bordir &amp; sablon atau meraba sampel kain
            asli? Anda dipersilakan datang langsung ke workshop kami.
          </p>
        </div>

        {/* Location + Numbered FAQ Accordion Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Workshop Details */}
          <div className="lg:col-span-5 cd-tray">
            <div className="cd-face !p-6 space-y-5">
              <div>
                <span className="cd-tag cd-tag-tint">Alamat Pabrik</span>
                <h3 className="cd-title mt-2.5">Workshop CV Andhara Konveksi</h3>
                <p className="text-[14px] text-[#5A6475] mt-1.5 leading-relaxed">
                  Terbuka untuk fitting ukuran, cek katalog bahan kain, dan diskusi
                  desain langsung bersama tim produksi kami.
                </p>
              </div>

              <div className="space-y-4 pt-2 border-t border-[#0B1220]/8">
                <div className="flex items-start gap-3.5">
                  <span className="w-9 h-9 rounded-[10px] bg-[#DCEBFD] text-[#1257E3] grid place-items-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div>
                    <h4 className="text-[12px] font-medium text-[#5A6475]">
                      Alamat Workshop
                    </h4>
                    <p className="text-[14px] font-medium text-[#0B1220] mt-0.5 leading-snug">
                      {COMPANY_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="w-9 h-9 rounded-[10px] bg-[#DCEBFD] text-[#1257E3] grid place-items-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </span>
                  <div>
                    <h4 className="text-[12px] font-medium text-[#5A6475]">
                      WhatsApp Marketing &amp; Konsultasi
                    </h4>
                    <p className="text-[14px] font-semibold text-[#1257E3] mt-0.5 tabular-nums">
                      {COMPANY_INFO.whatsappFormatted}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="w-9 h-9 rounded-[10px] bg-[#DCEBFD] text-[#1257E3] grid place-items-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </span>
                  <div>
                    <h4 className="text-[12px] font-medium text-[#5A6475]">
                      Jam Operasional
                    </h4>
                    <p className="text-[14px] font-medium text-[#0B1220] mt-0.5">
                      {COMPANY_INFO.businessHours}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="w-9 h-9 rounded-[10px] bg-[#DCEBFD] text-[#1257E3] grid place-items-center shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </span>
                  <div>
                    <h4 className="text-[12px] font-medium text-[#5A6475]">
                      Status Legalitas
                    </h4>
                    <p className="text-[13.5px] text-[#0B1220] mt-0.5 leading-snug">
                      {COMPANY_INFO.legalitas}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={visitWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cd-btn cd-btn-primary w-full justify-between"
                >
                  <span className="inline-flex items-center gap-2">
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>Jadwalkan Kunjungan</span>
                  </span>
                  <span className="cd-disc">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Numbered FAQ Tray (DESIGN.md Accordion) */}
          <div className="lg:col-span-7 cd-tray">
            <div className="cd-face !p-3 sm:!p-5 divide-y divide-[#0B1220]/8">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={idx} className="py-1 first:pt-0 last:pb-0">
                    <h3>
                      <button
                        type="button"
                        onClick={() => toggleFaq(idx)}
                        aria-expanded={isOpen}
                        className="w-full min-h-[60px] py-3.5 px-2 text-left flex items-center gap-4 cursor-pointer group"
                      >
                        <span
                          className={`w-8 h-8 rounded-full text-[13px] font-semibold grid place-items-center shrink-0 tabular-nums transition-colors ${
                            isOpen
                              ? 'bg-[#1257E3] text-white'
                              : 'bg-[#EEF2F8] text-[#5A6475] group-hover:text-[#0B1220]'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span className="flex-1 font-[var(--ff-head)] font-medium text-[16px] sm:text-[17.5px] leading-snug tracking-[-0.01em] text-[#0B1220] group-hover:text-[#1257E3] transition-colors">
                          {faq.q}
                        </span>
                        <span
                          className={`w-8 h-8 rounded-full bg-[#EEF2F8] text-[#0B1220] grid place-items-center shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-45 bg-[#DCEBFD] text-[#1257E3]' : ''
                          }`}
                        >
                          <Plus className="w-4 h-4 stroke-[2]" />
                        </span>
                      </button>
                    </h3>

                    <div
                      className={`grid transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="pl-2 sm:pl-14 pr-2 sm:pr-4 pb-4 text-[14.5px] text-[#5A6475] leading-[1.6]">
                          {faq.a}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Signature Closing Cobalt Sky CTA Card (DESIGN.md #cta) */}
        <div className="mt-16 md:mt-24">
          <div className="cd-cta cd-on-sky">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.22)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.22)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(closest-side,#000_25%,transparent)]"
            />

            <div className="max-w-[720px] mx-auto flex flex-col items-center gap-4">
              <p className="cd-pill cd-pill-sky">
                <span className="cd-dot">
                  <ShieldCheck className="w-3 h-3 stroke-[2.2]" />
                </span>
                <span>Siap Produksi</span>
              </p>

              <h2 className="cd-h !text-white">
                Mulai Produksi Seragam Anda Langsung dari Pabrik
              </h2>

              <p className="text-[16px] md:text-[18px] leading-[1.55] text-[#EDF4FF] max-w-[560px]">
                Kirim referensi desain atau jumlah kebutuhan Anda. Tim kami siapkan
                mockup visual gratis dan penawaran harga transparan hari ini juga.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full sm:w-auto mt-4">
                <a
                  href={consultWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cd-btn cd-btn-ink"
                >
                  <span className="inline-flex items-center gap-2">
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>Konsultasi via WhatsApp</span>
                  </span>
                  <span className="cd-disc">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </a>

                <a href="#kalkulator" className="cd-btn cd-btn-secondary">
                  Hitung Estimasi Biaya
                </a>
              </div>

              <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mt-6 text-[13.5px] text-white/95">
                <li className="inline-flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  <span>Free Mockup Desain</span>
                </li>
                <li className="inline-flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  <span>100% Mesin In-House</span>
                </li>
                <li className="inline-flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  <span>Faktur Pajak CV Resmi</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
