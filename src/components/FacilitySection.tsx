'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { FACILITIES, FACILITY_VIDEOS } from '@/data/andharaData';
import {
  Cpu,
  Printer,
  Layers,
  Palette,
  Scissors,
  Check,
  ShieldCheck,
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

  useEffect(() => {
    const target = theaterRef.current;
    if (!target || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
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
    selectClip((activeIndex - 1 + FACILITY_VIDEOS.length) % FACILITY_VIDEOS.length);
  };

  const handleNext = () => {
    selectClip((activeIndex + 1) % FACILITY_VIDEOS.length);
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
    <section id="fasilitas" className="cd-section">
      <div className="cd-wrap">
        {/* Centered Editorial Heading Block */}
        <div className="cd-hb">
          <p className="cd-pill">
            <span className="cd-dot">
              <Cpu className="w-3 h-3 stroke-[2.2]" />
            </span>
            <span>Fasilitas Pabrik Sendiri</span>
          </p>

          <h2 className="cd-h">
            Mesin Produksi <em>100% In-House</em> Lengkap di Cirebon
          </h2>

          <p className="cd-intro">
            Semua pesanan dikerjakan langsung di workshop kami dengan mesin industri
            modern—bukan dilempar ke pihak ketiga—sehingga harga lebih hemat dan
            kualitas terkontrol penuh.
          </p>
        </div>

        {/* Real Workshop Video Theater */}
        <div ref={theaterRef} className="mb-10">
          <div className="cd-tray cd-wash">
            <div className="cd-face">
              {/* Theater Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-[#0B1220]/8">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-[10px] bg-[#1257E3] text-white grid place-items-center shrink-0">
                    <Video className="w-4.5 h-4.5" />
                  </span>
                  <div>
                    <h3 className="cd-title-sm">Galeri Video Operasional Mesin</h3>
                    <p className="text-[13px] text-[#5A6475]">
                      Rekaman langsung dari lantai produksi CV Andhara Konveksi
                    </p>
                  </div>
                </div>
                <span className="cd-tag cd-tag-tint self-start sm:self-center tabular-nums">
                  Klip {activeIndex + 1} / {FACILITY_VIDEOS.length} · {activeClip.duration}
                </span>
              </div>

              {/* Theater Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center mt-6">
                {/* Main 16:9 Video Canvas */}
                <div className="lg:col-span-8">
                  <div
                    key={activeClip.id}
                    onClick={toggleMute}
                    className="relative aspect-video w-full rounded-[14px] overflow-hidden bg-[#0B1220] cursor-pointer select-none"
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
                      className="w-full h-full object-cover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/70 via-transparent to-[#0B1220]/25 pointer-events-none" />

                    {/* Top-Left Clip Tag */}
                    <div className="absolute top-3 left-3 flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0B1220]/75 text-white backdrop-blur-md text-[12px] font-medium border border-white/15 pointer-events-none">
                      <span className="w-2 h-2 rounded-full bg-[#4ADE80]" />
                      <span>{activeClip.tag}</span>
                    </div>

                    {/* Top-Right Controls */}
                    <div className="absolute top-3 right-3 flex items-center gap-1.5 z-20">
                      <button
                        type="button"
                        onClick={togglePlay}
                        className="w-9 h-9 rounded-full bg-[#0B1220]/75 hover:bg-[#0B1220] text-white backdrop-blur-md border border-white/15 grid place-items-center transition cursor-pointer"
                        title={isPlaying ? 'Jeda Video' : 'Putar Video'}
                        aria-label="Play/Pause Video Mesin"
                      >
                        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      </button>
                      <button
                        type="button"
                        onClick={toggleMute}
                        className={`w-9 h-9 rounded-full backdrop-blur-md border grid place-items-center transition cursor-pointer ${
                          isMuted
                            ? 'bg-[#0B1220]/75 hover:bg-[#0B1220] text-white border-white/15'
                            : 'bg-[#1257E3] text-white border-white/25'
                        }`}
                        title={isMuted ? 'Nyalakan Suara' : 'Bisukan Suara'}
                        aria-label="Mute/Unmute Video Mesin"
                      >
                        {isMuted ? (
                          <VolumeX className="w-4 h-4" />
                        ) : (
                          <Volume2 className="w-4 h-4" />
                        )}
                      </button>
                    </div>

                    {/* Unmute pill */}
                    {isMuted && (
                      <button
                        type="button"
                        onClick={toggleMute}
                        className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0B1220]/85 hover:bg-[#0B1220] text-white text-[12px] font-medium border border-white/20 backdrop-blur-md transition cursor-pointer whitespace-nowrap"
                      >
                        <VolumeX className="w-3.5 h-3.5 text-[#DCEBFD]" />
                        <span>Ketuk untuk suara workshop</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Right Column: Active Clip Details & Controls */}
                <div className="lg:col-span-4 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <span className="cd-tag cd-tag-tint">
                      Video #{activeIndex + 1} · {activeClip.duration}
                    </span>
                    <h4 className="cd-title">{activeClip.title}</h4>
                    <p className="text-[14.5px] text-[#5A6475] leading-relaxed">
                      {activeClip.description}
                    </p>
                  </div>

                  <div className="p-4 rounded-[14px] bg-[#EEF2F8] space-y-2.5">
                    <div className="flex items-center gap-2.5 text-[13px] text-[#0B1220]">
                      <Check className="w-4 h-4 text-[#1257E3] shrink-0" />
                      <span>Mesin milik sendiri di workshop Cirebon</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-[13px] text-[#0B1220]">
                      <Check className="w-4 h-4 text-[#1257E3] shrink-0" />
                      <span>Harga tangan pertama &amp; kontrol QC penuh</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 h-11 px-4 rounded-full bg-white hover:bg-[#EEF2F8] text-[#0B1220] text-[13.5px] font-medium border border-[#0B1220]/14 transition cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Sebelumnya</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 h-11 px-4 rounded-full bg-[#0B1220] hover:bg-[#1B2740] text-white text-[13.5px] font-medium transition cursor-pointer"
                    >
                      <span>Berikutnya</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* 4 Video Playlist Selector Cards */}
              <div className="mt-6 pt-6 border-t border-[#0B1220]/8 grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
                {FACILITY_VIDEOS.map((clip, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={clip.id}
                      type="button"
                      onClick={() => selectClip(idx)}
                      className={`text-left rounded-[14px] p-2.5 transition-all cursor-pointer group ${
                        isActive
                          ? 'bg-[#EEF2F8] ring-2 ring-[#1257E3]'
                          : 'bg-white border border-[#0B1220]/8 hover:border-[#0B1220]/20'
                      }`}
                    >
                      <div className="relative aspect-video w-full rounded-[10px] overflow-hidden bg-[#0B1220] mb-2.5">
                        <Image
                          src={clip.poster}
                          alt={clip.title}
                          fill
                          sizes="(max-width: 768px) 50vw, 25vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-[#0B1220]/25 group-hover:bg-[#0B1220]/10 transition-colors" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span
                            className={`w-9 h-9 rounded-full grid place-items-center transition-colors ${
                              isActive
                                ? 'bg-[#1257E3] text-white'
                                : 'bg-white/90 text-[#0B1220] group-hover:bg-[#1257E3] group-hover:text-white'
                            }`}
                          >
                            <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                          </span>
                        </div>
                        <span className="absolute bottom-1.5 right-1.5 text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#0B1220]/75 text-white tabular-nums">
                          {clip.duration}
                        </span>
                      </div>

                      <div className="px-1">
                        <p className="text-[11.5px] font-medium text-[#1257E3]">
                          {clip.tag}
                        </p>
                        <p className="text-[13.5px] font-semibold text-[#0B1220] line-clamp-1 mt-0.5">
                          {clip.title}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* 5 In-House Facility Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FACILITIES.map((facility) => {
            const matchingVideoIndex = FACILITY_VIDEOS.findIndex(
              (v) => v.facilityId === facility.id
            );

            return (
              <article key={facility.id} className="cd-tray cd-interactive flex flex-col">
                <div className="cd-face !p-5 sm:!p-6 flex flex-col justify-between flex-1">
                  <div>
                    {/* Machine Image */}
                    <div className="relative h-48 w-full rounded-[14px] overflow-hidden bg-[#EEF2F8] mb-5">
                      <Image
                        src={facility.image}
                        alt={facility.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover"
                      />
                      <span className="absolute top-3 right-3 text-[11.5px] font-medium px-2.5 py-1 rounded-full bg-white/95 text-[#0B1220] border border-[#0B1220]/8 backdrop-blur-sm">
                        {facility.badge}
                      </span>
                    </div>

                    {/* Icon + Title */}
                    <div className="flex items-start gap-3">
                      <span className="w-10 h-10 rounded-[10px] bg-[#DCEBFD] text-[#1257E3] grid place-items-center shrink-0">
                        {iconMap[facility.iconName] || <Cpu className="w-5 h-5" />}
                      </span>
                      <div>
                        <h3 className="cd-title-sm">{facility.title}</h3>
                        <p className="text-[12.5px] font-medium text-[#1257E3] mt-0.5">
                          {facility.subtitle}
                        </p>
                      </div>
                    </div>

                    <p className="text-[14px] text-[#5A6475] mt-3.5 leading-relaxed">
                      {facility.description}
                    </p>
                  </div>

                  {/* Specs & Video Trigger */}
                  <div className="mt-5 pt-4 border-t border-[#0B1220]/8 space-y-3">
                    <ul className="space-y-2">
                      {facility.specs.map((spec, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-[13px] text-[#0B1220]"
                        >
                          <Check className="w-4 h-4 text-[#1257E3] shrink-0 mt-0.5" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>

                    {matchingVideoIndex !== -1 && (
                      <button
                        type="button"
                        onClick={() => selectClip(matchingVideoIndex, true)}
                        className="w-full mt-2 inline-flex items-center justify-center gap-2 h-10 px-4 rounded-full bg-[#EEF2F8] hover:bg-[#DCEBFD] text-[#1257E3] text-[13px] font-medium transition-colors cursor-pointer"
                      >
                        <PlayCircle className="w-4 h-4 shrink-0" />
                        <span>Tonton Video Operasional</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}

          {/* 6th Grid Card: Direct Factory Assurance */}
          <article className="cd-tray cd-wash flex flex-col">
            <div className="cd-face !p-5 sm:!p-6 flex flex-col justify-between flex-1">
              <div className="space-y-4">
                <span className="w-10 h-10 rounded-[10px] bg-[#1257E3] text-white grid place-items-center">
                  <ShieldCheck className="w-5 h-5" />
                </span>
                <h3 className="cd-title">
                  Bukan Calo atau Makelar Konveksi
                </h3>
                <p className="text-[14.5px] text-[#5A6475] leading-relaxed">
                  Dengan mesin bordir, sablon, sublime, dan jahit milik sendiri di
                  Cirebon, Anda mendapatkan harga tangan pertama, jadwal antrean yang
                  transparan, serta kontrol kualitas 3 tahap sebelum packing.
                </p>
              </div>

              <div className="mt-6 p-4 rounded-[14px] bg-[#EEF2F8] space-y-2 text-[13px] text-[#0B1220]">
                <div className="flex items-center justify-between">
                  <span className="text-[#5A6475]">Status Kepemilikan</span>
                  <span className="font-semibold text-[#1257E3]">100% In-House</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#5A6475]">Kontrol Kualitas</span>
                  <span className="font-semibold">QC 3 Tahap</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#5A6475]">Kunjungan Workshop</span>
                  <span className="font-semibold text-[#176B39]">Terbuka untuk Klien</span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
