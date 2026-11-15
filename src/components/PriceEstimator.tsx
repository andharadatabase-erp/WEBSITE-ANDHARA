'use client';

import { useState } from 'react';
import { COMPANY_INFO } from '@/data/andharaData';
import ScrollReveal from '@/components/ScrollReveal';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { Calculator, CheckCircle } from 'lucide-react';

interface ProductOption {
  id: string;
  name: string;
  basePrice: number;
  fabrics: { name: string; addPrice: number }[];
  minQty: number;
}

const PRODUCT_OPTIONS: ProductOption[] = [
  {
    id: 'pdh',
    name: 'Kemeja PDH / PDL / Korsa',
    basePrice: 95000,
    fabrics: [
      { name: 'American Drill 1919 (Standar)', addPrice: 0 },
      { name: 'Nagata Drill (Tebal & Halus)', addPrice: 15000 },
      { name: 'Japan Drill Original (Super Premium)', addPrice: 28000 },
      { name: 'Tropical Taipan (Adem & Lembut)', addPrice: 20000 },
    ],
    minQty: 24,
  },
  {
    id: 'almamater',
    name: 'Jas Almamater Kampus / Sekolah',
    basePrice: 110000,
    fabrics: [
      { name: 'High Twist Standar + Furing Asahi', addPrice: 0 },
      { name: 'High Twist Milano (Kilau Elegan)', addPrice: 18000 },
      { name: 'American Drill (Tahan Gesek)', addPrice: 10000 },
      { name: 'Drill Bestway Halus', addPrice: 5000 },
    ],
    minQty: 30,
  },
  {
    id: 'toga',
    name: 'Toga Wisuda Lengkap (Jubah + Topi + Samir)',
    basePrice: 125000,
    fabrics: [
      { name: 'Bestway Halus + Samir Satin', addPrice: 0 },
      { name: 'Kain Satin Glossy + Medali Cor', addPrice: 20000 },
      { name: 'Beludru Velvet Mewah', addPrice: 35000 },
    ],
    minQty: 30,
  },
  {
    id: 'varsity',
    name: 'Jaket Varsity / Bomber Komunitas',
    basePrice: 145000,
    fabrics: [
      { name: 'Cotton Fleece 280 (Standar)', addPrice: 0 },
      { name: 'Cotton Fleece 330 + Lengan Oscar Kulit', addPrice: 35000 },
      { name: 'Taslan JN Parasut Tahan Angin', addPrice: 15000 },
    ],
    minQty: 24,
  },
  {
    id: 'jersey',
    name: 'Jersey Full Sublime Printing',
    basePrice: 85000,
    fabrics: [
      { name: 'Dry-Fit Milano Quick Dry (Favorit)', addPrice: 0 },
      { name: 'Dry-Fit Brazil (Pori Lembut)', addPrice: 5000 },
      { name: 'Dry-Fit Nike / Benzema', addPrice: 10000 },
    ],
    minQty: 12,
  },
  {
    id: 'kaos',
    name: 'Kaos Sablon Distro / Event',
    basePrice: 55000,
    fabrics: [
      { name: 'Cotton Combed 30s Reaktif (Standar Distro)', addPrice: 0 },
      { name: 'Cotton Combed 24s (Lebih Tebal)', addPrice: 7000 },
      { name: 'Polo Lacoste Pique CVC Bordir', addPrice: 25000 },
    ],
    minQty: 24,
  },
];

export default function PriceEstimator() {
  const [selectedProductId, setSelectedProductId] = useState<string>('pdh');
  const [selectedFabricIndex, setSelectedFabricIndex] = useState<number>(0);
  const [quantity, setQuantity] = useState<number>(50);

  const currentProduct =
    PRODUCT_OPTIONS.find((p) => p.id === selectedProductId) ||
    PRODUCT_OPTIONS[0];

  const currentFabric =
    currentProduct.fabrics[selectedFabricIndex] || currentProduct.fabrics[0];

  // Quantity Tier Discount Calculation
  let discountPerPcs = 0;
  if (quantity >= 500) {
    discountPerPcs = 12000;
  } else if (quantity >= 250) {
    discountPerPcs = 8000;
  } else if (quantity >= 100) {
    discountPerPcs = 5000;
  } else if (quantity >= 50) {
    discountPerPcs = 2000;
  }

  const pricePerPcs = Math.max(
    35000,
    currentProduct.basePrice + currentFabric.addPrice - discountPerPcs
  );

  const totalPrice = pricePerPcs * quantity;
  const downPayment = Math.round(totalPrice * 0.5);

  const formatRupiah = (num: number) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(num);

  const waMessage = `Halo CV Andhara Konveksi Cirebon, saya ingin konfirmasi estimasi pemesanan dari website:
- Produk: ${currentProduct.name}
- Pilihan Bahan: ${currentFabric.name}
- Kuantitas: ${quantity} Pcs
- Estimasi Biaya: ${formatRupiah(pricePerPcs)}/pcs (Total: ${formatRupiah(totalPrice)})
Mohon informasi jadwal antrean produksi & konsultasi desain mockupnya. Terima kasih!`;

  const waUrl = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(
    waMessage
  )}`;

  return (
    <section id="kalkulator" className="py-20 bg-white text-slate-900 relative border-b border-slate-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <ScrollReveal animation="fade-up" className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-semibold uppercase tracking-wider">
            <Calculator className="w-3.5 h-3.5 text-blue-700" />
            <span>Transparan & Realistis</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900">
            Simulasi Biaya & Estimasi Pemesanan
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Dapatkan gambaran anggaran cepat untuk proposal kepanitiaan kampus atau pengadaan kantor. Makin banyak kuantitas, harga makin hemat!
          </p>
        </ScrollReveal>

        {/* Calculator Main Box with Smooth Zoom-in */}
        <ScrollReveal animation="zoom-in" duration={800} delay={150}>
          <div className="mt-12 max-w-4xl mx-auto rounded-3xl bg-slate-50 border border-slate-200 p-6 sm:p-10 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Input Controls (Left Column) */}
              <div className="lg:col-span-7 space-y-6">
                {/* Product Select */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    1. Pilih Jenis Pakaian / Seragam:
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {PRODUCT_OPTIONS.map((prod) => (
                      <button
                        key={prod.id}
                        onClick={() => {
                          setSelectedProductId(prod.id);
                          setSelectedFabricIndex(0);
                        }}
                        className={`p-2.5 rounded-lg text-left text-xs font-bold transition border cursor-pointer ${
                          selectedProductId === prod.id
                            ? 'bg-blue-700 text-white border-blue-700 shadow-sm'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        <span className="line-clamp-2">{prod.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Fabric Select */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    2. Pilih Varian Bahan Kain:
                  </label>
                  <select
                    value={selectedFabricIndex}
                    onChange={(e) => setSelectedFabricIndex(Number(e.target.value))}
                    className="w-full bg-white border border-slate-300 rounded-lg px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-blue-700 transition"
                  >
                    {currentProduct.fabrics.map((fabric, idx) => (
                      <option key={idx} value={idx}>
                        {fabric.name} {fabric.addPrice > 0 ? `(+${formatRupiah(fabric.addPrice)})` : '(Termasuk)'}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Quantity Slider */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      3. Kuantitas Pemesanan:
                    </label>
                    <span className="text-lg font-black text-blue-700">
                      {quantity} Pcs
                    </span>
                  </div>

                  <input
                    type="range"
                    min={currentProduct.minQty}
                    max={1000}
                    step={5}
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="w-full accent-blue-700 cursor-pointer h-2 bg-slate-200 rounded-lg"
                  />

                  {/* Preset quick buttons */}
                  <div className="flex flex-wrap gap-2 mt-3">
                    {[24, 50, 100, 250, 500, 1000].map((preset) => (
                      <button
                        key={preset}
                        onClick={() => setQuantity(preset)}
                        className={`px-3 py-1 rounded-md text-xs font-bold transition border cursor-pointer ${
                          quantity === preset
                            ? 'bg-blue-700 text-white border-blue-700'
                            : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {preset} pcs
                      </button>
                    ))}
                  </div>

                  {discountPerPcs > 0 && (
                    <p className="text-xs text-emerald-700 font-semibold mt-2 flex items-center gap-1.5">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                      Potongan tier kuantitas aktif: hemat {formatRupiah(discountPerPcs)}/pcs!
                    </p>
                  )}
                </div>
              </div>

              {/* Output Summary Card (Right Column) */}
              <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between space-y-6 shadow-sm">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                    Rincian Simulasi
                  </span>
                  <h4 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
                    {currentProduct.name}
                  </h4>

                  <div className="space-y-3 mt-4 text-xs sm:text-sm">
                    <div className="flex justify-between text-slate-600">
                      <span>Bahan:</span>
                      <span className="font-semibold text-right text-slate-900 max-w-[160px] truncate">
                        {currentFabric.name}
                      </span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Jumlah Order:</span>
                      <span className="font-bold text-slate-900">{quantity} Pcs</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Aplikasi:</span>
                      <span className="font-bold text-blue-700">Bordir / Sablon / Sublime</span>
                    </div>
                    
                    <div className="pt-3 border-t border-slate-100 flex justify-between items-baseline">
                      <span className="text-xs text-slate-500">Estimasi Per Pcs:</span>
                      <span className="text-lg font-bold text-slate-900">
                        {formatRupiah(pricePerPcs)}
                      </span>
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex justify-between items-baseline">
                      <span className="text-xs font-bold text-slate-700">Estimasi Total:</span>
                      <span className="text-xl sm:text-2xl font-black text-blue-700">
                        {formatRupiah(totalPrice)}
                      </span>
                    </div>

                    <div className="flex justify-between text-xs text-slate-500">
                      <span>Uang Muka (DP 50%):</span>
                      <span className="font-semibold text-slate-700">{formatRupiah(downPayment)}</span>
                    </div>
                  </div>
                </div>

                {/* WhatsApp Action Button */}
                <div>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-sm transition-all text-center"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>Kirim Rincian ke WhatsApp</span>
                  </a>
                  <p className="text-[11px] text-slate-500 text-center mt-2">
                    *Harga acuan estimasi. Dihitung final berdasarkan tingkat detail desain bordir/sablon.
                  </p>
                </div>

              </div>

            </div>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
