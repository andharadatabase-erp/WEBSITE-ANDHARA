'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { COMPANY_INFO } from '@/data/andharaData';
import {
  CheckCircle2,
  ArrowRight,
  MessageSquare,
  Sparkles,
  Factory,
  Award,
  Volume2,
  VolumeX,
  Play,
  Pause,
} from 'lucide-react';

/* Robust Slow-Mo Animated Counter (Zero Hydration Mismatch) */
function AnimatedCounter({
  target,
  decimals = 0,
  suffix = '',
  duration = 2800,
}: {
  target: number;
  decimals?: number;
  suffix?: string;
  duration?: number;
}) {
  const [count, setCount] = useState<number>(target);
  const [hasStarted, setHasStarted] = useState(false);
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    // Start animation only on client mount
    setCount(0);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    let startTime: number | null = null;
    let frameId: number;

    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = easeOutCubic(progress);

      setCount(eased * target);

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [hasStarted, target, duration]);

  const formatted =
    decimals > 0
      ? count.toFixed(decimals)
      : Math.floor(count).toLocaleString('id-ID');

  return (
    <span
      ref={containerRef}
      className="tabular-nums font-mono font-black"
      suppressHydrationWarning
    >
      {formatted}
      {suffix}
    </span>
  );
}

export default function HeroSection() {
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const enableSound = () => {
    if (videoRef.current) {
      videoRef.current.muted = false;
      videoRef.current.defaultMuted = false;
      videoRef.current.volume = 1.0;
      setIsMuted(false);
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch(() => {
            // Browser autoplay restrictions handled gracefully
          });
      }
    }
  };

  const toggleMute = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (videoRef.current) {
      if (isMuted) {
        enableSound();
      } else {
        videoRef.current.muted = true;
        setIsMuted(true);
      }
    }
  };

  const togglePlay = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        const playPromise = videoRef.current.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => setIsPlaying(true))
            .catch(() => setIsPlaying(false));
        }
      }
    }
  };

  const waUrl = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(
    'Halo CV Andhara Konveksi, saya mau tanya konsultasi harga dan produksi seragam...'
  )}`;

  return (
    <section
      id="beranda"
      className="relative bg-white text-slate-900 pt-6 pb-14 sm:pt-10 sm:pb-16 lg:pt-14 lg:pb-20 border-b border-slate-200"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Copywriting & CTAs (Always 100% visible immediately!) */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-center lg:text-left">
            
            {/* Tag / Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs sm:text-sm font-semibold">
              <Sparkles className="w-4 h-4 text-blue-700 shrink-0" />
              <span>Pabrik Konveksi Tangan Pertama di Cirebon</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-2xl sm:text-4xl lg:text-5xl xl:text-6xl font-black tracking-tight leading-[1.2] text-slate-900">
              Spesialis Produksi Seragam,{' '}
              <span className="text-blue-700">
                Jas Almamater & Jersey
              </span>{' '}
              Fasilitas Mesin Lengkap.
            </h1>

            {/* Sub-headline */}
            <p className="text-sm sm:text-base lg:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Dikerjakan langsung di pabrik sendiri dengan <strong>Mesin Bordir Komputer</strong>, <strong>Sablon DTF & Plastisol</strong>, <strong>Sublime Full Printing</strong>, serta puluhan line penjahitan industri. Jaminan tepat waktu, rapi, dan bergaransi resmi.
            </p>

            {/* Quick Benefits Bullet Points */}
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3 max-w-lg mx-auto lg:mx-0 pt-1 text-left">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>100% In-House (Bukan Makelar)</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Bebas Konsultasi & Free Mockup</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Bahan Grade A Tidak Susut</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Bisa Terbit Faktur Pajak Resmi CV</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-3">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-bold text-sm sm:text-base shadow-sm transition"
              >
                <MessageSquare className="w-5 h-5 shrink-0" />
                <span>Minta Penawaran Harga</span>
              </a>

              <a
                href="#fasilitas"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm sm:text-base border border-slate-300 transition"
              >
                <Factory className="w-5 h-5 text-blue-700 shrink-0" />
                <span>Lihat Fasilitas Mesin</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>
            </div>

            {/* Social Proof Trust Quote */}
            <div className="pt-2 flex items-center justify-center lg:justify-start gap-3 text-xs text-slate-500">
              <div className="flex -space-x-2 overflow-hidden shrink-0">
                <div className="w-7 h-7 rounded-full bg-blue-700 border-2 border-white flex items-center justify-center text-[9px] font-bold text-white">BEM</div>
                <div className="w-7 h-7 rounded-full bg-slate-800 border-2 border-white flex items-center justify-center text-[9px] font-bold text-white">UGM</div>
                <div className="w-7 h-7 rounded-full bg-blue-900 border-2 border-white flex items-center justify-center text-[9px] font-bold text-white">UI</div>
                <div className="w-7 h-7 rounded-full bg-emerald-700 border-2 border-white flex items-center justify-center text-[9px] font-bold text-white">PLN</div>
              </div>
              <p>Dipercaya oleh <strong>180+</strong> Badan Eksekutif Mahasiswa, Organisasi & Perusahaan.</p>
            </div>
          </div>

          {/* Right Column: Hero Real Video Showcase */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Card with Real Workshop Video Player */}
              <div className="relative rounded-2xl bg-white border border-slate-200 p-2 sm:p-3 shadow-md overflow-hidden group">
                <div
                  onClick={toggleMute}
                  className="relative aspect-video lg:h-[400px] w-full rounded-xl overflow-hidden bg-slate-900 cursor-pointer select-none"
                >
                  {/* Real Hero Video */}
                  <video
                    ref={videoRef}
                    src="/videos/andhara-hero.mp4"
                    autoPlay
                    loop
                    muted={isMuted}
                    playsInline
                    preload="metadata"
                    poster="/images/workshop/workshop-sewing.webp"
                    className="w-full h-full object-cover"
                  />

                  {/* Gradient Shadow Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/30 pointer-events-none" />

                  {/* Live Workshop Indicator Top Badge */}
                  <div className="absolute top-2 left-2 sm:top-3 sm:left-3 flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-slate-900/85 text-white backdrop-blur-md text-[10px] sm:text-[11px] font-bold border border-slate-700 pointer-events-none">
                    <span className="relative flex h-2 w-2 sm:h-2.5 sm:w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 sm:h-2.5 sm:w-2.5 bg-emerald-500" />
                    </span>
                    <span>Video Real Workshop</span>
                  </div>

                  {/* Video Play / Mute Controls */}
                  <div className="absolute top-2 right-2 sm:top-3 sm:right-3 flex items-center gap-1.5 z-20">
                    <button
                      type="button"
                      onClick={togglePlay}
                      className="p-1.5 sm:p-2 rounded-full bg-slate-900/85 hover:bg-slate-800 text-white backdrop-blur-md border border-slate-700 transition cursor-pointer"
                      title={isPlaying ? 'Jeda Video' : 'Putar Video'}
                      aria-label="Play/Pause"
                    >
                      {isPlaying ? <Pause className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
                    </button>
                    <button
                      type="button"
                      onClick={toggleMute}
                      className={`p-1.5 sm:p-2 rounded-full backdrop-blur-md border transition cursor-pointer flex items-center justify-center ${
                        isMuted
                          ? 'bg-slate-900/85 text-white border-slate-700'
                          : 'bg-emerald-600 text-white border-emerald-500 shadow-md'
                      }`}
                      title={isMuted ? 'Nyalakan Suara' : 'Bisukan Suara'}
                      aria-label="Mute/Unmute"
                    >
                      {isMuted ? <VolumeX className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />}
                    </button>
                  </div>

                  {/* Center Tap-to-Unmute Pill Banner (cleanly centered) */}
                  {isMuted && (
                    <button
                      type="button"
                      onClick={toggleMute}
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-slate-900/90 hover:bg-slate-900 text-white font-bold text-[11px] sm:text-xs border border-slate-600 shadow-2xl backdrop-blur-md active:scale-95 transition-all cursor-pointer whitespace-nowrap"
                    >
                      <VolumeX className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                      <span>Tap untuk Suara 🔊</span>
                    </button>
                  )}

                  {/* Bottom Video Info Sleek Gradient Bar (unobtrusive, fully visible video) */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent p-2.5 sm:p-3 pointer-events-none">
                    <div className="flex items-center justify-between text-white">
                      <div>
                        <span className="text-[9px] sm:text-[10px] font-bold uppercase text-emerald-400 tracking-wider block">
                          Pabrik Langsung Cirebon
                        </span>
                        <h4 className="text-xs sm:text-sm font-bold text-white drop-shadow truncate">
                          CV Andhara Konveksi
                        </h4>
                      </div>
                      <span className="text-[9px] sm:text-[10px] px-2 py-0.5 rounded-full bg-blue-600/90 text-white font-semibold backdrop-blur-sm border border-blue-400/30 shrink-0">
                        Mesin In-House
                      </span>
                    </div>
                  </div>
                </div>

                {/* Machine Mini Preview Strip below Video */}
                <div className="grid grid-cols-3 gap-1.5 sm:gap-2 mt-2 sm:mt-2.5 pt-0.5">
                  <div className="relative h-14 sm:h-18 rounded-lg overflow-hidden border border-slate-200 group/item">
                    <Image
                      src="/images/workshop/mesin-bordir-tajima.jpg"
                      alt="Mesin Bordir Komputer"
                      fill
                      sizes="(max-width: 768px) 30vw, 150px"
                      className="object-cover group-hover/item:scale-110 transition-transform"
                    />
                    <div className="absolute inset-0 bg-slate-900/40 flex items-end p-1">
                      <span className="text-[9px] sm:text-[10px] font-bold text-white line-clamp-1">Bordir Komputer</span>
                    </div>
                  </div>

                  <div className="relative h-14 sm:h-18 rounded-lg overflow-hidden border border-slate-200 group/item">
                    <Image
                      src="/images/workshop/mesin-printing-sublim.jpg"
                      alt="Mesin Sublime Printing"
                      fill
                      sizes="(max-width: 768px) 30vw, 150px"
                      className="object-cover group-hover/item:scale-110 transition-transform"
                    />
                    <div className="absolute inset-0 bg-slate-900/40 flex items-end p-1">
                      <span className="text-[9px] sm:text-[10px] font-bold text-white line-clamp-1">Sublime Printing</span>
                    </div>
                  </div>

                  <div className="relative h-14 sm:h-18 rounded-lg overflow-hidden border border-slate-200 group/item">
                    <Image
                      src="/images/workshop/workshop-sewing.webp"
                      alt="Workshop Penjahitan"
                      fill
                      sizes="(max-width: 768px) 30vw, 150px"
                      className="object-cover group-hover/item:scale-110 transition-transform"
                    />
                    <div className="absolute inset-0 bg-slate-900/40 flex items-end p-1">
                      <span className="text-[9px] sm:text-[10px] font-bold text-white line-clamp-1">Jahit Garment</span>
                    </div>
                  </div>
                </div>

                {/* Mobile-Only Workshop Trust Bar (cleanly stacked below thumbnails, NO overlapping!) */}
                <div className="sm:hidden mt-2 pt-2 border-t border-slate-100 flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center font-bold shrink-0">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-slate-900">Workshop & Garment Cirebon</p>
                    <p className="text-[10px] text-slate-500">Terbuka untuk kunjungan pabrik & cek sampel</p>
                  </div>
                </div>
              </div>

              {/* Desktop Floating verified badge (hidden on mobile to prevent overlapping) */}
              <div className="hidden sm:flex absolute -bottom-4 -left-6 bg-white border border-slate-200 rounded-xl p-2.5 sm:p-3 shadow-lg items-center gap-2.5 sm:gap-3 z-10">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center font-bold shrink-0">
                  <Award className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">Workshop Cirebon</p>
                  <p className="text-[10px] sm:text-[11px] text-slate-500">Terbuka untuk kunjungan & cek sampel</p>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Counter Stats Section */}
        <div className="mt-12 sm:mt-14 pt-8 border-t border-slate-200 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 text-center">
          
          {/* 1. Seragam Terproduksi */}
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-blue-300 transition shadow-sm">
            <div className="text-xl sm:text-3xl lg:text-4xl font-black text-blue-700">
              <AnimatedCounter target={250000} suffix="+" duration={2800} />
            </div>
            <div className="text-[11px] sm:text-xs md:text-sm text-slate-600 font-medium mt-1">
              Pcs Seragam Terproduksi
            </div>
          </div>

          {/* 2. Kampus & Instansi Mitra */}
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-blue-300 transition shadow-sm">
            <div className="text-xl sm:text-3xl lg:text-4xl font-black text-blue-700">
              <AnimatedCounter target={180} suffix="+" duration={2800} />
            </div>
            <div className="text-[11px] sm:text-xs md:text-sm text-slate-600 font-medium mt-1">
              Kampus & Instansi Mitra
            </div>
          </div>

          {/* 3. Fasilitas Mesin In-House */}
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-blue-300 transition shadow-sm">
            <div className="text-xl sm:text-3xl lg:text-4xl font-black text-blue-700">
              <AnimatedCounter target={100} suffix="%" duration={2800} />
            </div>
            <div className="text-[11px] sm:text-xs md:text-sm font-bold text-blue-700 mt-0.5">
              Milik Sendiri
            </div>
            <div className="text-[10px] sm:text-[11px] text-slate-500 font-medium">
              Fasilitas Mesin In-House
            </div>
          </div>

          {/* 4. On-Time Delivery */}
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-blue-300 transition shadow-sm">
            <div className="text-xl sm:text-3xl lg:text-4xl font-black text-blue-700">
              <AnimatedCounter target={99.2} decimals={1} suffix="%" duration={2800} />
            </div>
            <div className="text-[11px] sm:text-xs md:text-sm text-slate-600 font-medium mt-1">
              Jaminan On-Time Delivery
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
