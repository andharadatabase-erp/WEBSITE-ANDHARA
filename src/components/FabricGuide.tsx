import { FABRICS } from '@/data/andharaData';
import ScrollReveal from '@/components/ScrollReveal';
import { BookOpen, Wind, Shield } from 'lucide-react';

export default function FabricGuide() {
  return (
    <section id="panduan-bahan" className="py-20 bg-white text-slate-900 relative border-b border-slate-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <ScrollReveal animation="fade-up" className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-semibold uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5 text-blue-700" />
            <span>Edukasi Konsumen</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900">
            Panduan Karakteristik Bahan Kain
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Bingung memilih bahan yang cocok untuk seragam Anda? Berikut perbandingan kain populer yang paling sering dipesan di CV Andhara Konveksi.
          </p>
        </ScrollReveal>

        {/* Fabric Cards Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FABRICS.map((fabric, idx) => (
            <ScrollReveal
              key={idx}
              animation="fade-up"
              delay={(idx % 3) * 120}
              className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-blue-400 flex flex-col justify-between transition hover:shadow-md group"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-blue-700 px-2.5 py-1 rounded-md bg-blue-50 border border-blue-200">
                    {fabric.category}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 mt-3 group-hover:text-blue-700 transition-colors">
                  {fabric.name}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                  {fabric.characteristics}
                </p>

                <div className="mt-4 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
                  <strong className="text-slate-900 block mb-0.5">Paling Cocok Untuk:</strong>
                  {fabric.bestFor}
                </div>
              </div>

              {/* Rating Bars */}
              <div className="mt-6 pt-4 border-t border-slate-100 space-y-2.5">
                <div>
                  <div className="flex justify-between text-[11px] text-slate-600 mb-1">
                    <span className="flex items-center gap-1 font-medium">
                      <Shield className="w-3 h-3 text-blue-700" /> Daya Tahan (Durability)
                    </span>
                    <span className="text-blue-700 font-bold">{fabric.durability} / 5</span>
                  </div>
                  <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-blue-700 h-full rounded-full transition-all duration-500"
                      style={{ width: `${(fabric.durability / 5) * 100}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] text-slate-600 mb-1">
                    <span className="flex items-center gap-1 font-medium">
                      <Wind className="w-3 h-3 text-blue-700" /> Kesejukan (Breathability)
                    </span>
                    <span className="text-blue-700 font-bold">{fabric.breathability} / 5</span>
                  </div>
                  <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-blue-600 h-full rounded-full transition-all duration-500"
                      style={{ width: `${(fabric.breathability / 5) * 100}%` }}
                    />
                  </div>
                </div>
              </div>

            </ScrollReveal>
          ))}
        </div>

        {/* Tip Box */}
        <ScrollReveal animation="fade-up" delay={200} className="mt-12 p-6 rounded-2xl bg-slate-50 border border-slate-200 text-center max-w-2xl mx-auto">
          <p className="text-xs sm:text-sm text-slate-700">
            💡 <strong>Butuh sampel kain fisik?</strong> Anda bisa berkunjung langsung ke workshop CV Andhara Konveksi di Cirebon atau meminta kami mengirimkan sample swatch bahan ke alamat Anda sebelum order!
          </p>
        </ScrollReveal>

      </div>
    </section>
  );
}
