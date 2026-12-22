'use client';

import { useState } from 'react';
import { COMPANY_INFO } from '@/data/andharaData';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { Calculator, Check, ArrowRight } from 'lucide-react';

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
  const [quantityInput, setQuantityInput] = useState<string>('50');

  const currentProduct =
    PRODUCT_OPTIONS.find((p) => p.id === selectedProductId) || PRODUCT_OPTIONS[0];

  const updateQuantity = (val: number) => {
    const safeVal = Math.max(currentProduct.minQty, val);
    setQuantity(safeVal);
    setQuantityInput(String(safeVal));
  };

  const handleManualInputChange = (raw: string) => {
    const digitsOnly = raw.replace(/\D/g, '');
    setQuantityInput(digitsOnly);
    const parsed = Number(digitsOnly);
    if (digitsOnly !== '' && parsed > 0) {
      setQuantity(parsed);
    }
  };

  const handleManualInputBlur = () => {
    const parsed = Number(quantityInput);
    if (!parsed || parsed < currentProduct.minQty) {
      updateQuantity(currentProduct.minQty);
    } else {
      setQuantity(parsed);
      setQuantityInput(String(parsed));
    }
  };

  const currentFabric =
    currentProduct.fabrics[selectedFabricIndex] || currentProduct.fabrics[0];

  let discountPerPcs = 0;
  if (quantity >= 500) discountPerPcs = 12000;
  else if (quantity >= 250) discountPerPcs = 8000;
  else if (quantity >= 100) discountPerPcs = 5000;
  else if (quantity >= 50) discountPerPcs = 2000;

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
    <section id="kalkulator" className="cd-section">
      <div className="cd-wrap">
        {/* Heading Block */}
        <div className="cd-hb">
          <p className="cd-pill">
            <span className="cd-dot">
              <Calculator className="w-3 h-3 stroke-[2.2]" />
            </span>
            <span>Simulasi Biaya</span>
          </p>

          <h2 className="cd-h">
            Hitung <em>Estimasi Anggaran</em> Secara Transparan
          </h2>

          <p className="cd-intro">
            Dapatkan gambaran biaya cepat untuk proposal kepanitiaan kampus atau
            pengadaan kantor. Makin banyak kuantitas, harga per pcs makin hemat.
          </p>
        </div>

        {/* Main Calculator Tray */}
        <div className="max-w-[960px] mx-auto cd-tray cd-wash">
          <div className="cd-face">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Left Controls */}
              <div className="lg:col-span-7 space-y-6">
                {/* Step 1: Product */}
                <div>
                  <label className="block text-[13px] font-medium text-[#5A6475] mb-2.5">
                    1. Pilih jenis pakaian atau seragam
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {PRODUCT_OPTIONS.map((prod) => {
                      const isSelected = selectedProductId === prod.id;
                      return (
                        <button
                          key={prod.id}
                          type="button"
                          onClick={() => {
                            setSelectedProductId(prod.id);
                            setSelectedFabricIndex(0);
                            if (quantity < prod.minQty) {
                              setQuantity(prod.minQty);
                              setQuantityInput(String(prod.minQty));
                            }
                          }}
                          className={`p-3 rounded-[14px] text-left text-[13px] font-medium transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-[#1257E3] text-white shadow-[0_8px_18px_-6px_rgba(18,87,227,0.4)]'
                              : 'bg-[#EEF2F8] text-[#0B1220] hover:bg-[#DCEBFD]/70'
                          }`}
                        >
                          <span className="line-clamp-2 leading-snug">{prod.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Fabric */}
                <div>
                  <label
                    htmlFor="fabric-select"
                    className="block text-[13px] font-medium text-[#5A6475] mb-2"
                  >
                    2. Pilih varian bahan kain
                  </label>
                  <select
                    id="fabric-select"
                    value={selectedFabricIndex}
                    onChange={(e) => setSelectedFabricIndex(Number(e.target.value))}
                    className="w-full h-12 bg-white border border-[#0B1220]/16 rounded-[14px] px-4 text-[14.5px] text-[#0B1220] focus:outline-none focus:border-[#1257E3] transition"
                  >
                    {currentProduct.fabrics.map((fabric, idx) => (
                      <option key={idx} value={idx}>
                        {fabric.name}{' '}
                        {fabric.addPrice > 0
                          ? `(+${formatRupiah(fabric.addPrice)})`
                          : '(Termasuk)'}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Step 3: Quantity */}
                <div>
                  <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
                    <div>
                      <label
                        htmlFor="qty-manual"
                        className="text-[13px] font-medium text-[#5A6475] block"
                      >
                        3. Kuantitas pemesanan
                      </label>
                      <span className="text-[11.5px] text-[#5A6475]">
                        Minimal {currentProduct.minQty} pcs (ketik manual atau geser slider)
                      </span>
                    </div>

                    <div className="inline-flex items-center gap-2 rounded-[12px] bg-white border border-[#0B1220]/16 focus-within:border-[#1257E3] px-3 h-10 transition-colors">
                      <input
                        id="qty-manual"
                        type="text"
                        inputMode="numeric"
                        aria-label="Masukkan jumlah kuantitas pemesanan"
                        value={quantityInput}
                        onChange={(e) => handleManualInputChange(e.target.value)}
                        onBlur={handleManualInputBlur}
                        className="w-16 text-right font-[var(--ff-text)] text-[16px] font-semibold text-[#1257E3] tabular-nums bg-transparent focus:outline-none"
                      />
                      <span className="text-[13px] font-medium text-[#5A6475] select-none">
                        Pcs
                      </span>
                    </div>
                  </div>

                  <input
                    id="qty-range"
                    type="range"
                    aria-label="Slider kuantitas pemesanan"
                    min={currentProduct.minQty}
                    max={1000}
                    step={5}
                    value={Math.min(1000, Math.max(currentProduct.minQty, quantity))}
                    onChange={(e) => updateQuantity(Number(e.target.value))}
                    className="w-full accent-[#1257E3] cursor-pointer h-2 bg-[#EEF2F8] rounded-full"
                  />

                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {[24, 50, 100, 250, 500, 1000].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => updateQuantity(preset)}
                        className={`h-8 px-3 rounded-full text-[12.5px] font-medium transition cursor-pointer tabular-nums ${
                          quantity === preset
                            ? 'bg-[#0B1220] text-white'
                            : 'bg-[#EEF2F8] text-[#5A6475] hover:text-[#0B1220]'
                        }`}
                      >
                        {preset} pcs
                      </button>
                    ))}
                  </div>

                  {discountPerPcs > 0 && (
                    <div className="mt-3.5 inline-flex items-center gap-1.5 cd-status-ok">
                      <Check className="w-3.5 h-3.5 stroke-[2.2]" />
                      <span>
                        Potongan tier aktif: hemat {formatRupiah(discountPerPcs)}/pcs
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Summary Well (.pn style) */}
              <div className="lg:col-span-5 rounded-[16px] bg-[#EEF2F8] p-6 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#0B1220]/8">
                    <span className="text-[12.5px] font-medium text-[#5A6475]">
                      Rincian Simulasi
                    </span>
                    <span className="cd-tag bg-white text-[#0B1220]">Estimasi</span>
                  </div>

                  <h3 className="cd-title-sm mt-3.5">{currentProduct.name}</h3>

                  <div className="space-y-2.5 mt-4 text-[13.5px]">
                    <div className="flex justify-between gap-3">
                      <span className="text-[#5A6475]">Bahan</span>
                      <span className="font-medium text-right text-[#0B1220] truncate max-w-[180px]">
                        {currentFabric.name}
                      </span>
                    </div>
                    <div className="flex justify-between gap-3">
                      <span className="text-[#5A6475]">Jumlah order</span>
                      <span className="font-semibold text-[#0B1220] tabular-nums">
                        {quantity} Pcs
                      </span>
                    </div>
                    <div className="flex justify-between gap-3">
                      <span className="text-[#5A6475]">Aplikasi</span>
                      <span className="font-medium text-[#1257E3]">
                        Bordir / Sablon / Sublime
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#0B1220]/8 space-y-2">
                    <div className="flex justify-between items-baseline text-[13.5px]">
                      <span className="text-[#5A6475]">Estimasi per pcs</span>
                      <span className="font-semibold text-[#0B1220] text-[16px] tabular-nums">
                        {formatRupiah(pricePerPcs)}
                      </span>
                    </div>

                    <div className="pt-2">
                      <span className="text-[12.5px] text-[#5A6475] block">
                        Estimasi total biaya
                      </span>
                      <div className="cd-fig text-[#1257E3] mt-0.5 tabular-nums">
                        {formatRupiah(totalPrice)}
                      </div>
                    </div>

                    <div className="flex justify-between text-[12.5px] text-[#5A6475] pt-1">
                      <span>Uang muka (DP 50%)</span>
                      <span className="font-medium text-[#0B1220] tabular-nums">
                        {formatRupiah(downPayment)}
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cd-btn cd-btn-ink w-full justify-between"
                  >
                    <span className="inline-flex items-center gap-2">
                      <WhatsAppIcon className="w-4 h-4 shrink-0" />
                      <span>Kirim Rincian ke WA</span>
                    </span>
                    <span className="cd-disc">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </a>
                  <p className="text-[11.5px] text-[#5A6475] text-center mt-2.5">
                    *Harga acuan estimasi. Final dihitung sesuai detail desain.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
