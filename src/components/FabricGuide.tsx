import { FABRICS } from '@/data/andharaData';
import { BookOpen, Wind, Shield, SwatchBook } from 'lucide-react';

export default function FabricGuide() {
  return (
    <section id="panduan-bahan" className="cd-section">
      <div className="cd-wrap">
        {/* Heading Block */}
        <div className="cd-hb">
          <p className="cd-pill">
            <span className="cd-dot">
              <BookOpen className="w-3 h-3 stroke-[2.2]" />
            </span>
            <span>Edukasi Bahan</span>
          </p>

          <h2 className="cd-h">
            Panduan Karakteristik <em>Bahan Kain</em>
          </h2>

          <p className="cd-intro">
            Bingung memilih kain yang paling tepat untuk seragam Anda? Bandingkan
            daya tahan dan kesejukan bahan yang paling sering dipesan di CV Andhara
            Konveksi.
          </p>
        </div>

        {/* Fabric Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FABRICS.map((fabric, idx) => (
            <article key={idx} className="cd-tray cd-interactive flex flex-col">
              <div className="cd-face !p-6 flex flex-col justify-between flex-1">
                <div>
                  <span className="cd-tag cd-tag-tint">{fabric.category}</span>

                  <h3 className="cd-title mt-3">{fabric.name}</h3>

                  <p className="text-[14px] text-[#5A6475] mt-2 leading-relaxed">
                    {fabric.characteristics}
                  </p>

                  <div className="mt-4 p-3.5 rounded-[14px] bg-[#EEF2F8] text-[13px] text-[#5A6475]">
                    <span className="font-semibold text-[#0B1220] block mb-0.5">
                      Paling cocok untuk
                    </span>
                    {fabric.bestFor}
                  </div>
                </div>

                {/* 6px Cobalt Rating Bars (DESIGN.md) */}
                <div className="mt-6 pt-4 border-t border-[#0B1220]/8 space-y-3.5">
                  <div>
                    <div className="flex justify-between items-center text-[12.5px] mb-1.5">
                      <span className="inline-flex items-center gap-1.5 text-[#5A6475] font-medium">
                        <Shield className="w-3.5 h-3.5 text-[#1257E3]" />
                        Daya Tahan
                      </span>
                      <span className="font-semibold text-[#0B1220] tabular-nums">
                        {fabric.durability} / 5
                      </span>
                    </div>
                    <div className="w-full h-[6px] rounded-full bg-[#EEF2F8] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#1257E3]"
                        style={{ width: `${(fabric.durability / 5) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center text-[12.5px] mb-1.5">
                      <span className="inline-flex items-center gap-1.5 text-[#5A6475] font-medium">
                        <Wind className="w-3.5 h-3.5 text-[#1257E3]" />
                        Kesejukan
                      </span>
                      <span className="font-semibold text-[#0B1220] tabular-nums">
                        {fabric.breathability} / 5
                      </span>
                    </div>
                    <div className="w-full h-[6px] rounded-full bg-[#EEF2F8] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#1257E3]"
                        style={{ width: `${(fabric.breathability / 5) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Physical Swatch Callout */}
        <div className="mt-8 max-w-2xl mx-auto">
          <div className="p-4 sm:p-5 rounded-2xl bg-[#EEF2F8] flex items-start sm:items-center gap-3.5 text-[13.5px] text-[#0B1220]">
            <span className="w-9 h-9 rounded-full bg-white text-[#1257E3] grid place-items-center shrink-0 shadow-[0_0_0_1px_rgba(11,18,32,0.08)]">
              <SwatchBook className="w-4 h-4" />
            </span>
            <p className="text-[#5A6475]">
              <strong className="font-semibold text-[#0B1220]">
                Butuh sampel kain fisik?
              </strong>{' '}
              Anda bisa berkunjung langsung ke workshop CV Andhara Konveksi di Cirebon
              atau meminta kami mengirimkan katalog swatch bahan sebelum produksi.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
