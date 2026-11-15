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
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Interactive Chat Popup Window */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-96 rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200">
          {/* Header */}
          <div className="bg-emerald-600 p-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold text-base">
                  AK
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-300 border-2 border-white" />
              </div>
              <div>
                <h4 className="text-sm font-bold leading-tight">CS CV Andhara Konveksi</h4>
                <p className="text-[11px] text-emerald-100">Online • Balas Cepat & Ramah</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white p-1 rounded-lg"
              aria-label="Tutup"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Chat Bubble Body */}
          <div className="p-4 bg-white space-y-3">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed">
              👋 Halo! Selamat datang di <strong>CV Andhara Konveksi Cirebon</strong>. Ada yang bisa kami bantu seputar pembuatan seragam PDH, jas almamater, jaket, kaos, atau jersey hari ini?
            </div>

            {/* Quick Templates */}
            <div className="space-y-1.5 pt-1">
              <span className="text-[10px] uppercase font-bold text-slate-500 block">
                Pertanyaan Cepat:
              </span>
              <button
                onClick={() =>
                  setCustomMsg(
                    'Halo, saya mau tanya harga & minimal order untuk Kemeja PDH / PDL organisasi kampus.'
                  )
                }
                className="w-full text-left text-xs p-2 rounded-lg bg-slate-50 hover:bg-slate-100 text-blue-700 border border-slate-200 transition truncate cursor-pointer font-medium"
              >
                👉 Tanya Kemeja PDH Kampus
              </button>
              <button
                onClick={() =>
                  setCustomMsg(
                    'Halo, saya mau tanya estimasi biaya Jas Almamater / Toga Wisuda kuantitas 100+ pcs.'
                  )
                }
                className="w-full text-left text-xs p-2 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200 transition truncate cursor-pointer font-medium"
              >
                👉 Tanya Jas Almamater / Toga Wisuda
              </button>
              <button
                onClick={() =>
                  setCustomMsg(
                    'Halo, saya mau bikin Jersey Full Sublime Printing untuk tim futsal/olahraga.'
                  )
                }
                className="w-full text-left text-xs p-2 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200 transition truncate cursor-pointer font-medium"
              >
                👉 Tanya Jersey Full Sublime Printing
              </button>
            </div>

            {/* Input & Send */}
            <div className="pt-2 flex items-center gap-2">
              <input
                type="text"
                value={customMsg}
                onChange={(e) => setCustomMsg(e.target.value)}
                placeholder="Ketik pertanyaan Anda..."
                className="flex-1 bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-emerald-600"
              />
              <button
                onClick={handleSend}
                className="p-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg shadow-sm transition shrink-0 cursor-pointer"
                aria-label="Kirim ke WhatsApp"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative flex items-center gap-2 px-4 py-3 sm:py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
        aria-label="Chat WhatsApp"
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-100" />
        </span>
        <WhatsAppIcon className="w-5 h-5 text-white" />
        <span className="hidden sm:inline">Konsultasi WA</span>
      </button>
    </div>
  );
}
