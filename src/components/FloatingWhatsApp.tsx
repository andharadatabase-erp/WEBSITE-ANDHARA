'use client';

import { useState } from 'react';
import { COMPANY_INFO } from '@/data/andharaData';
import { X, Send } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';

export default function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState(
    'Halo CV Andhara Konveksi Cirebon, saya ingin konsultasi pemesanan seragam.'
  );

  const handleSend = () => {
    const url = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(
      customMsg
    )}`;
    window.open(url, '_blank');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
      {/* Interactive Chat Popup Window */}
      {isOpen && (
        <div className="mb-3 w-[calc(100vw-40px)] max-w-[360px] rounded-[24px] bg-[#EEF2F8] p-1.5 shadow-[0_24px_48px_-16px_rgba(18,52,120,0.22)]">
          <div className="rounded-[18px] bg-white border border-[#0B1220]/8 overflow-hidden">
            {/* Header */}
            <div className="bg-[#0B1220] px-4 py-3.5 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-9 h-9 rounded-full bg-[#1257E3] flex items-center justify-center font-semibold text-[13px]">
                    AK
                  </div>
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#4ADE80] ring-2 ring-[#0B1220]" />
                </div>
                <div>
                  <h4 className="text-[14px] font-semibold leading-tight">
                    CS CV Andhara Konveksi
                  </h4>
                  <p className="text-[11.5px] text-white/75">
                    Online · Balas cepat &amp; ramah
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-full hover:bg-white/10 grid place-items-center text-white/80 hover:text-white transition cursor-pointer"
                aria-label="Tutup"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-4 space-y-3">
              <div className="p-3 rounded-[14px] bg-[#EEF2F8] text-[12.5px] text-[#0B1220] leading-relaxed">
                Halo! Selamat datang di{' '}
                <strong className="font-semibold">CV Andhara Konveksi Cirebon</strong>.
                Ada yang bisa kami bantu seputar seragam PDH, jas almamater, jaket,
                kaos, atau jersey hari ini?
              </div>

              {/* Quick Templates */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-medium text-[#5A6475] block">
                  Pertanyaan cepat
                </span>
                {[
                  {
                    label: 'Tanya Kemeja PDH Kampus',
                    msg: 'Halo, saya mau tanya harga & minimal order untuk Kemeja PDH / PDL organisasi kampus.',
                  },
                  {
                    label: 'Tanya Jas Almamater / Toga Wisuda',
                    msg: 'Halo, saya mau tanya estimasi biaya Jas Almamater / Toga Wisuda kuantitas 100+ pcs.',
                  },
                  {
                    label: 'Tanya Jersey Full Sublime Printing',
                    msg: 'Halo, saya mau bikin Jersey Full Sublime Printing untuk tim futsal/olahraga.',
                  },
                ].map((tpl) => (
                  <button
                    key={tpl.label}
                    type="button"
                    onClick={() => setCustomMsg(tpl.msg)}
                    className="w-full text-left text-[12.5px] px-3 py-2 rounded-[10px] bg-white hover:bg-[#EEF2F8] text-[#0B1220] border border-[#0B1220]/10 transition truncate cursor-pointer font-medium"
                  >
                    {tpl.label}
                  </button>
                ))}
              </div>

              {/* Input & Send */}
              <div className="pt-1 flex items-center gap-2">
                <input
                  type="text"
                  value={customMsg}
                  onChange={(e) => setCustomMsg(e.target.value)}
                  placeholder="Ketik pertanyaan Anda..."
                  className="flex-1 h-10 bg-white border border-[#0B1220]/16 rounded-full px-3.5 text-[12.5px] text-[#0B1220] focus:outline-none focus:border-[#1257E3]"
                />
                <button
                  type="button"
                  onClick={handleSend}
                  className="w-10 h-10 rounded-full bg-[#1257E3] hover:bg-[#0E46BD] text-white grid place-items-center transition shrink-0 cursor-pointer"
                  aria-label="Kirim ke WhatsApp"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Floating Trigger Button (Icon-Only Circle) */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-13 h-13 rounded-full bg-[#1257E3] hover:bg-[#0E46BD] active:scale-90 text-white grid place-items-center shadow-[0_16px_32px_-8px_rgba(18,87,227,0.45)] transition-all duration-200 cursor-pointer"
        aria-label="Konsultasi WhatsApp"
      >
        <WhatsAppIcon className="w-6 h-6" />
      </button>
    </div>
  );
}
