'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { COMPANY_INFO } from '@/data/andharaData';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import {
  Check,
  ArrowRight,
  Factory,
  Volume2,
  VolumeX,
  Play,
  Pause,
  ShieldCheck,
  Cpu,
} from 'lucide-react';

/* Smooth Animated Counter (Zero Hydration Mismatch) */
function AnimatedCounter({
  target,
  decimals = 0,
  suffix = '',
  duration = 2200,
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
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );
    if (containerRef.current) observer.observe(containerRef.current);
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
      setCount(easeOutCubic(progress) * target);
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
    <span ref={containerRef} className="tabular-nums" suppressHydrationWarning>
      {formatted}
      {suffix}
    </span>
  );
}

/* Subtle Pointer-Reactive Square Grid Canvas from DESIGN.md */
function SkyGridCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let pointer = { x: -9999, y: -9999, active: false };
    let rafId = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const step = 48;
      const cols = Math.ceil(width / step) + 1;
      const rows = Math.ceil(height / step) + 1;

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.09)';
      ctx.lineWidth = 1;

      for (let i = 0; i <= cols; i++) {
        const x = i * step;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      for (let j = 0; j <= rows; j++) {
        const y = j * step;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      if (pointer.active && !reduceMotion) {
        const radius = 190;
        const grad = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          radius
        );
        grad.addColorStop(0, 'rgba(255, 255, 255, 0.22)');
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(pointer.x - radius, pointer.y - radius, radius * 2, radius * 2);
      }
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - rect.left, y: e.clientY - rect.top, active: true };
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(draw);
    };

    const onLeave = () => {
      pointer.active = false;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);
    const parent = canvas.parentElement;
    parent?.addEventListener('pointermove', onMove, { passive: true });
    parent?.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      parent?.removeEventListener('pointermove', onMove);
      parent?.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full -z-20 pointer-events-none [mask-image:linear-gradient(180deg,#000_0,#000_42%,transparent_78%)]"
    />
  );
}

const BENEFITS = [
  '100% In-House (Bukan Makelar)',
  'Bebas Konsultasi & Free Mockup',
  'Bahan Grade A Tidak Susut',
  'Bisa Terbit Faktur Pajak Resmi CV',
];

const MACHINES_MINI = [
  {
    name: 'Bordir Komputer',
    caption: 'Multi-Head Presisi',
    img: '/images/workshop/mesin-bordir-tajima.jpg',
  },
  {
    name: 'Sublime Printing',
    caption: 'Full Color Anti-Luntur',
    img: '/images/workshop/mesin-printing-sublim.jpg',
  },
  {
    name: 'Jahit Garment',
    caption: 'Overdeck & Rantai',
    img: '/images/workshop/workshop-sewing.webp',
  },
];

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
      videoRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  const toggleMute = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!videoRef.current) return;
    if (isMuted) {
      enableSound();
    } else {
      videoRef.current.muted = true;
      setIsMuted(true);
    }
  };

  const togglePlay = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const waUrl = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(
    'Halo CV Andhara Konveksi, saya mau tanya konsultasi harga dan produksi seragam...'
  )}`;

  return (
    <section id="beranda" className="relative">
      {/* Cobalt Sky Panel with Arched Bottom Edge */}
      <div className="cd-sky cd-on-sky pb-20 md:pb-28 lg:pb-32">
        <SkyGridCanvas />
        <div className="cd-rays" aria-hidden="true">
          <div className="cd-third l">
            <span className="cd-ray a" />
            <span className="cd-ray b" />
          </div>
          <div className="cd-third r">
            <span className="cd-ray a" />
            <span className="cd-ray b" />
          </div>
        </div>

        {/* Centered Editorial Copy */}
        <div className="cd-wrap relative z-10 flex flex-col items-center text-center pt-10 md:pt-14">
          <p className="cd-pill cd-pill-sky mb-4">
            <span className="cd-dot">
              <Factory className="w-3 h-3 stroke-[2.2]" />
            </span>
            <span>Pabrik Konveksi Tangan Pertama · Cirebon</span>
          </p>

          <h1 className="cd-display text-white max-w-[900px]">
            Spesialis Produksi Seragam, Jas Almamater &amp; Jersey In-House
          </h1>

          <p className="text-[16px] md:text-[18px] leading-[1.55] text-[#EDF4FF] max-w-[640px] mt-5">
            Dikerjakan langsung di workshop sendiri dengan Mesin Bordir Komputer,
            Sablon DTF &amp; Plastisol, Sublime Full Printing, serta puluhan line
            penjahitan industri. Jaminan tepat waktu, rapi, dan bergaransi resmi CV.
          </p>

          {/* Primary & Secondary Pill CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full sm:w-auto mt-8">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cd-btn cd-btn-ink"
            >
              <span className="inline-flex items-center gap-2">
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Minta Penawaran Harga</span>
              </span>
              <span className="cd-disc">
                <ArrowRight className="w-4 h-4 stroke-[1.75]" />
              </span>
            </a>

            <a href="#fasilitas" className="cd-btn cd-btn-secondary">
              Lihat Fasilitas Mesin
            </a>
          </div>
        </div>

        {/* 3-Column Glass-Rimmed Stage Rising Out of the Arc */}
        <div className="relative z-10 w-[min(1264px,calc(100%-32px))] md:w-[min(1264px,calc(100%-64px))] mx-auto mt-10 md:mt-12">
          {/* Soft white halo behind glass cards */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -z-10 left-1/2 -top-12 -translate-x-1/2 w-[min(1040px,100%)] h-[320px] bg-[radial-gradient(closest-side,rgba(255,255,255,0.34),rgba(255,255,255,0))]"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
            {/* Left Stack: In-House Assurance & Key Benefits (Desktop) */}
            <div className="hidden lg:flex lg:col-span-3 flex-col gap-3 lg:mt-8 cd-rise cd-rise-d1">
              <div className="cd-glass">
                <div className="cd-face p-3.5 flex items-center gap-3">
                  <span className="w-9 h-9 rounded-[10px] bg-[#1257E3] text-white grid place-items-center shrink-0">
                    <ShieldCheck className="w-4.5 h-4.5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[14px] font-semibold text-[#0B1220] truncate">
                      100% In-House
                    </p>
                    <p className="text-[12.5px] text-[#5A6475] truncate">
                      Bukan makelar / calo
                    </p>
                  </div>
                  <span className="cd-status-ok text-[11.5px]">Resmi CV</span>
                </div>
              </div>

              <div className="cd-glass">
                <div className="cd-face p-4 space-y-3.5">
                  <div className="flex items-center justify-between pb-2.5 border-b border-[#0B1220]/8">
                    <p className="text-[14px] font-semibold text-[#0B1220]">
                      Standar Produksi
                    </p>
                    <span className="cd-tag text-[11.5px]">Garansi</span>
                  </div>

                  <ul className="space-y-2.5">
                    {BENEFITS.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[13px] text-[#0B1220] leading-snug"
                      >
                        <span className="w-5 h-5 rounded-full bg-[#DCEBFD] text-[#1257E3] grid place-items-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3 stroke-[2.2]" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-3 border-t border-[#0B1220]/8 flex items-center gap-2.5">
                    <div className="flex -space-x-2 shrink-0">
                      {['BEM', 'UGM', 'UI', 'PLN'].map((code) => (
                        <span
                          key={code}
                          className="w-7 h-7 rounded-full bg-[#EEF2F8] text-[#1257E3] ring-2 ring-white grid place-items-center text-[9px] font-semibold"
                        >
                          {code}
                        </span>
                      ))}
                    </div>
                    <p className="text-[12px] text-[#5A6475] leading-tight">
                      Dipercaya <strong className="text-[#0B1220] font-semibold">180+</strong>{' '}
                      kampus &amp; instansi
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Center Featured Glass Card: Real Factory Video Player */}
            <div className="lg:col-span-6 cd-rise">
              <div className="cd-glass">
                <div className="cd-face p-2.5 sm:p-3">
                  {/* Top Card Meta Header */}
                  <div className="flex items-center justify-between gap-3 px-1.5 pb-2.5">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-8 h-8 rounded-[10px] bg-[#1257E3] text-white grid place-items-center shrink-0">
                        <Factory className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[14px] font-semibold text-[#0B1220] truncate">
                          Workshop CV Andhara Konveksi
                        </p>
                        <p className="text-[12px] text-[#5A6475] truncate">
                          Rekaman proses produksi nyata · Cirebon
                        </p>
                      </div>
                    </div>
                    <span className="cd-status-ok shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#176B39]" />
                      Real Pabrik
                    </span>
                  </div>

                  {/* Real Video Canvas */}
                  <div
                    onClick={toggleMute}
                    className="relative aspect-video w-full rounded-[14px] overflow-hidden bg-[#0B1220] cursor-pointer select-none"
                  >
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

                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/70 via-transparent to-[#0B1220]/20 pointer-events-none" />

                    {/* Video Controls */}
                    <div className="absolute top-3 right-3 flex items-center gap-1.5 z-20">
                      <button
                        type="button"
                        onClick={togglePlay}
                        className="w-9 h-9 rounded-full bg-[#0B1220]/75 hover:bg-[#0B1220] text-white backdrop-blur-md border border-white/20 grid place-items-center transition cursor-pointer"
                        title={isPlaying ? 'Jeda Video' : 'Putar Video'}
                        aria-label="Play/Pause"
                      >
                        {isPlaying ? (
                          <Pause className="w-4 h-4" />
                        ) : (
                          <Play className="w-4 h-4" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={toggleMute}
                        className={`w-9 h-9 rounded-full backdrop-blur-md border grid place-items-center transition cursor-pointer ${
                          isMuted
                            ? 'bg-[#0B1220]/75 hover:bg-[#0B1220] text-white border-white/20'
                            : 'bg-[#1257E3] text-white border-white/30'
                        }`}
                        title={isMuted ? 'Nyalakan Suara' : 'Bisukan Suara'}
                        aria-label="Mute/Unmute"
                      >
                        {isMuted ? (
                          <VolumeX className="w-4 h-4" />
                        ) : (
                          <Volume2 className="w-4 h-4" />
                        )}
                      </button>
                    </div>

                    {/* Clean Tap-to-Unmute Pill */}
                    {isMuted && (
                      <button
                        type="button"
                        onClick={toggleMute}
                        className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0B1220]/85 hover:bg-[#0B1220] text-white text-[12.5px] font-medium border border-white/20 backdrop-blur-md transition cursor-pointer whitespace-nowrap"
                      >
                        <VolumeX className="w-3.5 h-3.5 text-[#DCEBFD]" />
                        <span>Ketuk untuk nyalakan suara</span>
                      </button>
                    )}
                  </div>

                  {/* Mobile Benefits Compact Strip */}
                  <div className="grid grid-cols-2 gap-2 mt-3 lg:hidden">
                    {BENEFITS.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-1.5 text-[11.5px] text-[#0B1220] bg-[#EEF2F8] px-2.5 py-1.5 rounded-lg"
                      >
                        <Check className="w-3.5 h-3.5 text-[#1257E3] shrink-0" />
                        <span className="truncate">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Stack: Workshop Machine Previews (Desktop) */}
            <div className="hidden lg:flex lg:col-span-3 flex-col gap-3 lg:mt-8 cd-rise cd-rise-d2">
              <div className="cd-glass">
                <div className="cd-face p-3.5 flex items-center gap-3">
                  <span className="w-9 h-9 rounded-[10px] bg-[#1257E3] text-white grid place-items-center shrink-0">
                    <Cpu className="w-4.5 h-4.5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[14px] font-semibold text-[#0B1220] truncate">
                      5 Line Mesin
                    </p>
                    <p className="text-[12.5px] text-[#5A6475] truncate">
                      Bordir, Sublime, DTF, Jahit
                    </p>
                  </div>
                </div>
              </div>

              <div className="cd-glass">
                <div className="cd-face p-4 space-y-3">
                  <div className="flex items-center justify-between pb-2.5 border-b border-[#0B1220]/8">
                    <p className="text-[14px] font-semibold text-[#0B1220]">
                      Lini Produksi
                    </p>
                    <a
                      href="#fasilitas"
                      className="text-[12px] font-medium text-[#1257E3] hover:underline"
                    >
                      Lihat semua
                    </a>
                  </div>

                  <div className="space-y-2.5">
                    {MACHINES_MINI.map((m) => (
                      <a
                        key={m.name}
                        href="#fasilitas"
                        className="flex items-center gap-3 p-1.5 -mx-1.5 rounded-xl hover:bg-[#EEF2F8] transition-colors group"
                      >
                        <div className="relative w-12 h-10 rounded-[10px] overflow-hidden bg-[#EEF2F8] shrink-0 ring-1 ring-[#0B1220]/8">
                          <Image
                            src={m.img}
                            alt={m.name}
                            fill
                            sizes="48px"
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[13.5px] font-semibold text-[#0B1220] truncate">
                            {m.name}
                          </p>
                          <p className="text-[12px] text-[#5A6475] truncate">
                            {m.caption}
                          </p>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Strip Below the Sky Arc */}
      <div className="cd-wrap -mt-6 md:-mt-8 relative z-20">
        <div className="cd-tray">
          <div className="cd-face !p-4 sm:!p-6">
            <div className="grid grid-cols-2 lg:grid-cols-4">
              <div className="p-3 sm:p-4 text-center border-b border-r border-[#0B1220]/8 lg:border-b-0">
                <div className="cd-fig text-[#1257E3]">
                  <AnimatedCounter target={250000} suffix="+" duration={2200} />
                </div>
                <p className="text-[13px] text-[#5A6475] mt-1.5">
                  Pcs Seragam Terproduksi
                </p>
              </div>

              <div className="p-3 sm:p-4 text-center border-b border-[#0B1220]/8 lg:border-b-0 lg:border-r">
                <div className="cd-fig text-[#1257E3]">
                  <AnimatedCounter target={180} suffix="+" duration={2200} />
                </div>
                <p className="text-[13px] text-[#5A6475] mt-1.5">
                  Kampus &amp; Instansi Mitra
                </p>
              </div>

              <div className="p-3 sm:p-4 text-center border-r border-[#0B1220]/8">
                <div className="cd-fig text-[#1257E3]">
                  <AnimatedCounter target={100} suffix="%" duration={2200} />
                </div>
                <p className="text-[13px] text-[#5A6475] mt-1.5">
                  Fasilitas Mesin In-House Sendiri
                </p>
              </div>

              <div className="p-3 sm:p-4 text-center">
                <div className="cd-fig text-[#1257E3]">
                  <AnimatedCounter target={99.2} decimals={1} suffix="%" duration={2200} />
                </div>
                <p className="text-[13px] text-[#5A6475] mt-1.5">
                  Jaminan On-Time Delivery
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
