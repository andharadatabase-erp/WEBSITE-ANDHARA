import { ORDER_STEPS, COMPANY_INFO } from '@/data/andharaData';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { ArrowRight, Truck, GitBranch } from 'lucide-react';

export default function WorkflowSection() {
  const waUrl = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(
    'Halo CV Andhara Konveksi, saya ingin memulai konsultasi order seragam...'
  )}`;

  return (
    <section id="alur-order" className="cd-section">
      <div className="cd-wrap">
        {/* Heading Block */}
        <div className="cd-hb">
          <p className="cd-pill">
            <span className="cd-dot">
              <GitBranch className="w-3 h-3 stroke-[2.2]" />
            </span>
            <span>Alur Pemesanan</span>
          </p>

          <h2 className="cd-h">
            Proses Order <em>Terjadwal</em> &amp; Bergaransi
          </h2>

          <p className="cd-intro">
            Empat langkah sederhana dan transparan dari konsultasi desain mockup
            hingga paket seragam sampai aman di alamat Anda.
          </p>
        </div>

        {/* 4 Steps Grid on Subtle Blueprint Patch */}
        <div className="relative py-2">
          <div
            aria-hidden="true"
            className="cd-grid-patch pointer-events-none absolute -inset-x-6 -inset-y-6 -z-10 [mask-image:radial-gradient(closest-side,#000_35%,transparent)]"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {ORDER_STEPS.map((step, idx) => (
              <div key={idx} className="cd-tray cd-interactive flex flex-col">
                <div className="cd-face !p-6 flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="w-10 h-10 rounded-full bg-[#DCEBFD] text-[#1257E3] font-[var(--ff-text)] font-semibold text-[15px] grid place-items-center tabular-nums">
                        {step.step}
                      </span>
                      <span className="cd-tag">Tahap {idx + 1}</span>
                    </div>

                    <h3 className="cd-title-sm">{step.title}</h3>

                    <p className="text-[14px] text-[#5A6475] mt-2.5 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Expeditions Trust Banner */}
        <div className="mt-8 cd-tray">
          <div className="cd-face !p-5 sm:!p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
            <div className="flex items-start sm:items-center gap-4">
              <span className="w-11 h-11 rounded-[12px] bg-[#DCEBFD] text-[#1257E3] grid place-items-center shrink-0">
                <Truck className="w-5 h-5" />
              </span>
              <div>
                <h4 className="text-[15.5px] font-semibold text-[#0B1220]">
                  Kerjasama Pengiriman Kargo Nasional
                </h4>
                <p className="text-[13.5px] text-[#5A6475] mt-0.5">
                  Indah Logistik, J&amp;T Cargo, KALOG Kereta Api, Baraka Sarana Tama,
                  Dakota Cargo, dan JNE Trucking (JTR) ke seluruh Indonesia.
                </p>
              </div>
            </div>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cd-btn cd-btn-primary w-full md:w-auto shrink-0"
            >
              <span className="inline-flex items-center gap-2">
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Mulai Konsultasi</span>
              </span>
              <span className="cd-disc">
                <ArrowRight className="w-4 h-4" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
