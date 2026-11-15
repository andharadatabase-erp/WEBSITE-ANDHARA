'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { FACILITIES, FACILITY_VIDEOS } from '@/data/andharaData';
import ScrollReveal from '@/components/ScrollReveal';
import {
  Cpu,
  Printer,
  Layers,
  Palette,
  Scissors,
  Check,
  ShieldCheck,
  Sparkles,
  Play,
  Pause,
  Volume2,
  VolumeX,
  ChevronLeft,
  ChevronRight,
  Video,
  PlayCircle,
} from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Cpu: <Cpu className="w-5 h-5" />,
  Printer: <Printer className="w-5 h-5" />,
  Layers: <Layers className="w-5 h-5" />,
  Palette: <Palette className="w-5 h-5" />,
  Scissors: <Scissors className="w-5 h-5" />,
};

export default function FacilitySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isInView, setIsInView] = useState(false);

  const theaterRef = useRef<HTMLDivElement>(null);
  const mainVideoRef = useRef<HTMLVideoElement>(null);

  const activeClip = FACILITY_VIDEOS[activeIndex];

  // Auto-play active clip smoothly only while Facility Theater is visible on screen
  useEffect(() => {
    const target = theaterRef.current;
    if (!target || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.2 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const vid = mainVideoRef.current;
    if (!vid) return;

    if (isInView) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [isInView, activeIndex]);

  const selectClip = (index: number, shouldScrollToPlayer = false) => {
    setActiveIndex(index);
    if (shouldScrollToPlayer && theaterRef.current) {
      theaterRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    setTimeout(() => {
      const vid = mainVideoRef.current;
      if (vid) {
        vid.currentTime = 0;
        vid.play().then(() => setIsPlaying(true)).catch(() => {});
      }
    }, 60);
  };

  const handlePrev = () => {
    const nextIdx = (activeIndex - 1 + FACILITY_VIDEOS.length) % FACILITY_VIDEOS.length;
    selectClip(nextIdx);
  };

  const handleNext = () => {
    const nextIdx = (activeIndex + 1) % FACILITY_VIDEOS.length;
    selectClip(nextIdx);
  };

  const togglePlay = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const vid = mainVideoRef.current;
    if (!vid) return;

    if (vid.paused) {
      vid.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const vid = mainVideoRef.current;
    if (!vid) return;

    if (isMuted) {
      vid.muted = false;
      vid.defaultMuted = false;
      vid.volume = 1.0;
      setIsMuted(false);
      vid.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      vid.muted = true;
      setIsMuted(true);
    }
  };

  return (
    <section
      id="fasilitas"
      className="py-20 bg-white text-slate-900 relative border-b border-slate-200 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal animation="fade-up" className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-blue-700 animate-pulse" />
            <span>Keunggulan Pabrik Sendiri</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900">
            Fasilitas Mesin Produksi{' '}
            <span className="text-blue-700">100% In-House Lengkap</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Mengapa ribuan klien mempercayakan pesanan seragamnya ke CV Andhara Konveksi? Karena kami memproduksi langsung di workshop kami dengan mesin industri modern, bukan melempar orderan ke pihak ketiga.
          </p>
        </ScrollReveal>

        {/* Why In-House Matters Highlight Banner */}
        <ScrollReveal animation="fade-up" delay={120}>
          <div className="mt-10 mb-12 p-6 rounded-2xl bg-slate-50 border border-slate-200 max-w-4xl mx-auto hover:border-blue-300 transition-colors duration-300">
            <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0 animate-float-slow">
                <ShieldCheck className="w-6 h-6 text-blue-700" />
              </div>
              <div>
                <h4 className="text-base font-bold text-slate-900">
                  Bukan Calo / Makelar Konveksi: Harga Tangan Pertama &amp; Kontrol Kualitas 100%
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Dengan mesin bordir, sablon, sublime, dan jahit sendiri, kami menjamin estimasi pengerjaan on-time, jahitan seragam kuat, dan harga yang jauh lebih hemat langsung dari pabrik.
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Animated Real Workshop Video Gallery (4 Uploaded Facility Videos) */}
        <div ref={theaterRef} className="mb-16">
          <ScrollReveal animation="fade-up" delay={150}>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700 mb-1">
                  <Video className="w-4 h-4" />
                  <span>Galeri Video Operasional Mesin</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900">
                  Lihat Mesin Kami Beroperasi Secara Nyata
                </h3>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 font-mono">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Clip {activeIndex + 1} / {FACILITY_VIDEOS.length}
                </span>
              </div>
            </div>
          </ScrollReveal>

          {/* Main Theater Video Frame with Breathing Blue Aura & Switch Transition */}
          <ScrollReveal animation="zoom-in" duration={700}>
            <div className="relative rounded-2xl bg-white border-2 border-blue-200 p-2 sm:p-3 animate-glow-breath overflow-hidden">
              {/* Top Shimmer Accent Strip */}
              <div className="relative h-1 w-full bg-slate-100 rounded-full overflow-hidden mb-2 sm:mb-3">
                <div className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-blue-700 to-transparent animate-shimmer-sweep" />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                {/* Main 16:9 Video Canvas */}
                <div className="lg:col-span-8">
                  <div
                    key={activeClip.id}
                    onClick={toggleMute}
                    className="relative aspect-video w-full rounded-xl overflow-hidden bg-slate-900 cursor-pointer select-none animate-fade-scale group"
                  >
                    <video
                      ref={mainVideoRef}
                      src={activeClip.videoUrl}
                      poster={activeClip.poster}
                      loop
                      muted={isMuted}
                      playsInline
                      preload="none"
                      onPlay={() => setIsPlaying(true)}
                      onPause={() => setIsPlaying(false)}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                    />

                    {/* Subtle Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-transparent to-slate-900/25 pointer-events-none" />

                    {/* Top-Left Live Indicator + Animated Equalizer */}
                    <div className="absolute top-2.5 left-2.5 sm:top-3.5 sm:left-3.5 flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/85 text-white backdrop-blur-md text-[10px] sm:text-xs font-bold border border-slate-700 pointer-events-none">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                      </span>
                      <span>{activeClip.tag}</span>
                      {isPlaying && (
                        <span className="inline-flex items-end gap-0.5 h-3 ml-1" aria-hidden="true">
                          <span className="w-0.5 h-full bg-emerald-400 rounded-full eq-bar-1" />
                          <span className="w-0.5 h-full bg-emerald-400 rounded-full eq-bar-2" />
                          <span className="w-0.5 h-full bg-emerald-400 rounded-full eq-bar-3" />
                        </span>
                      )}
                    </div>

                    {/* Top-Right Play/Pause & Audio Controls */}
                    <div className="absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 flex items-center gap-1.5 z-20">
                      <button
                        type="button"
                        onClick={togglePlay}
                        className="p-2 rounded-full bg-slate-900/85 hover:bg-slate-800 text-white backdrop-blur-md border border-slate-700 transition cursor-pointer active:scale-95"
                        title={isPlaying ? 'Jeda Video' : 'Putar Video'}
                        aria-label="Play/Pause Video Mesin"
                      >
                        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      </button>
                      <button
                        type="button"
                        onClick={toggleMute}
                        className={`p-2 rounded-full backdrop-blur-md border transition cursor-pointer active:scale-95 ${
                          isMuted
                            ? 'bg-slate-900/85 text-white border-slate-700 hover:bg-slate-800'
                            : 'bg-emerald-600 text-white border-emerald-500 shadow-md'
                        }`}
                        title={isMuted ? 'Nyalakan Suara' : 'Bisukan Suara'}
                        aria-label="Mute/Unmute Video Mesin"
                      >
                        {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                      </button>
                    </div>

                    {/* Tap-to-Unmute Pill when Muted */}
                    {isMuted && (
                      <button
                        type="button"
                        onClick={toggleMute}
                        className="absolute bottom-14 sm:bottom-16 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 px-3.5 py-1.5 sm:py-2 rounded-full bg-slate-900/90 hover:bg-slate-900 text-white font-bold text-[11px] sm:text-xs border border-slate-600 shadow-xl backdrop-blur-md active:scale-95 transition whitespace-nowrap cursor-pointer"
                      >
                        <VolumeX className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                        <span>Tap untuk Nyalakan Suara Workshop</span>
                      </button>
                    )}

                    {/* Bottom Info & Prev/Next Controls */}
                    <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-3.5 sm:left-3.5 sm:right-3.5 flex items-center justify-between gap-2 z-20 pointer-events-none">
                      <div className="px-3 py-1.5 rounded-lg bg-slate-900/80 backdrop-blur-md border border-slate-700/80 text-white max-w-[75%]">
                        <p className="text-xs sm:text-sm font-bold truncate">{activeClip.title}</p>
                      </div>
                      <div className="flex items-center gap-1.5 pointer-events-auto">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handlePrev();
                          }}
                          className="p-2 rounded-lg bg-white/95 hover:bg-blue-700 text-slate-900 hover:text-white shadow-md transition active:scale-95 cursor-pointer"
                          aria-label="Video Sebelumnya"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleNext();
                          }}
                          className="p-2 rounded-lg bg-white/95 hover:bg-blue-700 text-slate-900 hover:text-white shadow-md transition active:scale-95 cursor-pointer"
                          aria-label="Video Berikutnya"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column: Active Clip Description & Quick Stats */}
                <div key={`info-${activeClip.id}`} className="lg:col-span-4 px-2 sm:px-3 py-2 space-y-4 animate-fade-scale">
                  <div className="space-y-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 border border-blue-200">
                      Video #{activeIndex + 1} • Durasi {activeClip.duration}
                    </span>
                    <h4 className="text-lg sm:text-xl font-black text-slate-900 leading-snug">
                      {activeClip.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {activeClip.description}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Mesin Milik Sendiri di Workshop Cirebon</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Rekaman Proses Produksi Nyata</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs border border-slate-300 transition active:scale-95 cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Sebelumnya</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs shadow-sm transition active:scale-95 cursor-pointer"
                    >
                      <span>Video Lainnya</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* 4 Interactive Animated Video Playlist Cards */}
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FACILITY_VIDEOS.map((clip, idx) => {
              const isActive = idx === activeIndex;
              return (
                <ScrollReveal
                  key={clip.id}
                  animation="zoom-in"
                  delay={idx * 90}
                  className="h-full"
                >
                  <button
                    type="button"
                    onClick={() => selectClip(idx)}
                    onMouseEnter={(e) => {
                      const vid = e.currentTarget.querySelector('video');
                      if (vid && window.innerWidth >= 1024) {
                        vid.play().catch(() => {});
                      }
                    }}
                    onMouseLeave={(e) => {
                      const vid = e.currentTarget.querySelector('video');
                      if (vid) {
                        vid.pause();
                      }
                    }}
                    className={`w-full h-full text-left rounded-2xl p-2.5 bg-white border transition-all duration-300 flex flex-col justify-between group cursor-pointer hover:-translate-y-1.5 ${
                      isActive
                        ? 'border-blue-700 ring-2 ring-blue-700/80 shadow-lg shadow-blue-700/10'
                        : 'border-slate-200 hover:border-blue-400 hover:shadow-md'
                    }`}
                  >
                    <div>
                      {/* Thumbnail Image Preview */}
                      <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-slate-900 mb-3">
                        <Image
                          src={clip.poster}
                          alt={clip.title}
                          fill
                          sizes="(max-width: 768px) 50vw, 25vw"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 pointer-events-none"
                        />

                        <div className="absolute inset-0 bg-slate-900/25 group-hover:bg-slate-900/10 transition-colors" />

                        {/* Center Animated Play Button or Active Equalizer */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          {isActive ? (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-700/95 text-white text-[10px] font-extrabold uppercase tracking-wide shadow-lg backdrop-blur-sm">
                              <span className="inline-flex items-end gap-0.5 h-3" aria-hidden="true">
                                <span className="w-0.5 h-full bg-emerald-400 rounded-full eq-bar-1" />
                                <span className="w-0.5 h-full bg-emerald-400 rounded-full eq-bar-2" />
                                <span className="w-0.5 h-full bg-emerald-400 rounded-full eq-bar-3" />
                              </span>
                              <span>Diputar</span>
                            </span>
                          ) : (
                            <span className="w-10 h-10 rounded-full bg-white/90 group-hover:bg-blue-700 text-blue-700 group-hover:text-white flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-110">
                              <Play className="w-4 h-4 fill-current ml-0.5" />
                            </span>
                          )}
                        </div>

                        {/* Top-left Clip Number */}
                        <span className="absolute top-2 left-2 text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-900/80 text-white backdrop-blur-sm">
                          0{idx + 1}
                        </span>

                        {/* Bottom-right Duration */}
                        <span className="absolute bottom-2 right-2 text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-slate-900/80 text-white backdrop-blur-sm">
                          {clip.duration}
                        </span>
                      </div>

                      {/* Clip Title & Tag */}
                      <div className="px-1 space-y-1">
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider ${
                            isActive ? 'text-blue-700' : 'text-slate-500'
                          }`}
                        >
                          {clip.tag}
                        </span>
                        <h4
                          className={`text-xs sm:text-sm font-bold line-clamp-2 leading-snug transition-colors ${
                            isActive ? 'text-blue-700' : 'text-slate-900 group-hover:text-blue-700'
                          }`}
                        >
                          {clip.title}
                        </h4>
                      </div>
                    </div>
                  </button>
                </ScrollReveal>
              );
            })}
          </div>
        </div>

        {/* Grid of 5 Facilities with Staggered Reveal */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FACILITIES.map((facility, index) => {
            const matchingVideoIndex = FACILITY_VIDEOS.findIndex(
              (v) => v.facilityId === facility.id
            );

            return (
              <ScrollReveal
                key={facility.id}
                animation="fade-up"
                delay={index * 110}
                className="relative rounded-2xl bg-white border border-slate-200 hover:border-blue-400 p-5 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 group overflow-hidden"
              >
                {/* Animated Top Hover Accent Bar */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-700 via-emerald-500 to-blue-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div>
                  {/* Image Preview */}
                  <div className="relative h-48 w-full rounded-xl overflow-hidden bg-slate-100 mb-5 border border-slate-200">
                    <Image
                      src={facility.image}
                      alt={facility.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Badge */}
                    <span className="absolute top-3 right-3 text-[11px] font-bold px-2.5 py-1 rounded-md bg-white/95 text-blue-700 border border-slate-200 shadow-sm backdrop-blur-sm">
                      {facility.badge}
                    </span>
                  </div>

                  {/* Title & Icon */}
                  <div className="flex items-start gap-3">
                    <div className="p-2.5 rounded-xl bg-blue-50 text-blue-700 border border-blue-100 shrink-0 group-hover:bg-blue-700 group-hover:text-white transition-colors duration-300">
                      {iconMap[facility.iconName] || <Cpu className="w-5 h-5" />}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                        {facility.title}
                      </h3>
                      <p className="text-xs text-blue-700 font-semibold mt-0.5">
                        {facility.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slate-600 mt-4 leading-relaxed">
                    {facility.description}
                  </p>
                </div>

                {/* Specs Checklist & Optional Video Trigger */}
                <div className="mt-6 pt-4 border-t border-slate-100 space-y-3">
                  <div className="space-y-2">
                    {facility.specs.map((spec, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-700">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>

                  {matchingVideoIndex !== -1 && (
                    <button
                      type="button"
                      onClick={() => selectClip(matchingVideoIndex, true)}
                      className="w-full mt-2 inline-flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-blue-50 hover:bg-blue-700 text-blue-700 hover:text-white font-bold text-xs border border-blue-200 hover:border-blue-700 transition-all duration-200 active:scale-95 cursor-pointer"
                    >
                      <PlayCircle className="w-4 h-4 shrink-0" />
                      <span>Tonton Video Operasional</span>
                    </button>
                  )}
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
