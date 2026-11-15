import { ORDER_STEPS, COMPANY_INFO } from '@/data/andharaData';
import ScrollReveal from '@/components/ScrollReveal';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { ArrowRight, Truck, Clock } from 'lucide-react';

export default function WorkflowSection() {
  const waUrl = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(
    'Halo CV Andhara Konveksi, saya ingin memulai konsultasi order seragam...'
  )}`;

  return (
    <section id="alur-order" className="py-20 bg-white text-slate-900 relative border-b border-slate-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <ScrollReveal animation="fade-up" className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-semibold uppercase tracking-wider">
            <Clock className="w-3.5 h-3.5 text-blue-700" />
            <span>Transparan & Terjadwal</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900">
            Alur Pemesanan Mudah & Cepat
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Proses pemesanan seragam di CV Andhara Konveksi dirancang simpel, aman, dan bergaransi dari awal konsultasi hingga seragam sampai di tempat Anda.
          </p>
        </ScrollReveal>

        {/* Stepper Cards */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ORDER_STEPS.map((step, idx) => (
            <ScrollReveal
              key={idx}
              animation="fade-up"
              delay={idx * 150}
              className="relative rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-between hover:border-blue-400 transition hover:shadow-md group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl font-black text-blue-700">
                    {step.step}
                  </span>
                  <div className="w-7 h-7 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center font-bold text-xs border border-blue-200">
                    ✓
                  </div>
                </div>

                <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                  {step.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 mt-2.5 leading-relaxed">
                  {step.description}
                </p>
              </div>

              {idx < ORDER_STEPS.length - 1 && (
                <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-slate-400">
                  <ArrowRight className="w-5 h-5" />
                </div>
              )}
            </ScrollReveal>
          ))}
        </div>

        {/* Expeditions Trust Banner */}
        <ScrollReveal animation="fade-up" delay={200}>
          <div className="mt-14 p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4 text-center sm:text-left">
              <div className="p-3 rounded-xl bg-blue-100 text-blue-700 shrink-0">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-base font-bold text-slate-900">Kerjasama Pengiriman Kargo Nasional</h4>
                <p className="text-xs text-slate-600 mt-0.5">
                  Indah Logistik, J&T Cargo, KALOG Kereta Api, Baraka Sarana Tama, Dakota Cargo, JNE Trucking (JTR).
                </p>
              </div>
            </div>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs sm:text-sm shadow-sm shrink-0 transition"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>Mulai Konsultasi Sekarang</span>
            </a>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
