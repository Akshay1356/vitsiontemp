import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { CINEMA_EASE, DURATION_REVEAL } from "@/lib/motion";
import { vitsionBrand } from "@/lib/vitsionData";

/**
 * Full-screen film-poster Hero:
 * - Atmospheric base footage + radial deep-purple subject aura
 * - Edge-bleeding colossal VITSION wordmark sandwiched behind a refined feathered foreground still
 * - Floating editorial corner metadata with zero center button clutter
 */
const PosterHeroScene = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reducedMotion || saveData) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.05 }
    );
    obs.observe(video);
    return () => obs.disconnect();
  }, []);

  const handleScrollDown = () => {
    const target = document.getElementById("manifesto") || document.getElementById("about");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollBy({ top: window.innerHeight * 0.9, behavior: "smooth" });
    }
  };

  return (
    <section className="relative w-full h-[100dvh] min-h-[660px] overflow-hidden bg-cinema-canvas flex flex-col justify-between px-5 sm:px-8 lg:px-12 pt-24 pb-8 sm:pb-10 select-none">
      {/* Layer 0: Full-bleed base video + wide cinema still fallback */}
      <img
        src="/Gallery/Screening1.webp"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-35 scale-105 z-0"
      />
      <video
        ref={videoRef}
        loop
        muted
        playsInline
        preload="none"
        poster="/Gallery/Screening1.webp"
        className="absolute inset-0 w-full h-full object-cover opacity-45 scale-105 z-0"
      >
        <source src="/Globus/Theaterscreen.mp4" type="video/mp4" />
      </video>

      {/* Darkroom Edge Vignettes */}
      <div className="absolute inset-0 bg-gradient-to-b from-cinema-canvas/85 via-cinema-canvas/35 to-cinema-canvas/95 z-10 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-cinema-canvas/85 via-transparent to-cinema-canvas/85 z-10 pointer-events-none" />

      {/* Layer 1: Restrained Deep-Purple Backlight Glow */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[78vw] max-w-[820px] h-[65vh] rounded-full pointer-events-none blur-[130px] z-10"
        style={{
          background:
            "radial-gradient(circle, rgba(124, 58, 237, 0.22) 0%, rgba(91, 33, 182, 0.1) 48%, transparent 74%)",
        }}
      />

      {/* Layer 2: Colossal VITSION Poster Wordmark */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none z-20"
      >
        <motion.span
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: CINEMA_EASE }}
          className="font-editorial-display italic font-black uppercase text-[25vw] sm:text-[23vw] leading-[0.8] tracking-[-0.04em] text-cinema-ink/95 whitespace-nowrap"
        >
          VITSION
        </motion.span>
      </div>

      {/* Layer 3: Centered Radial-Feathered Foreground Photo Layered Over Middle Letters */}
      <div
        aria-hidden="true"
        className="w-[56vw] sm:w-[34vw] lg:w-[27vw] max-w-[500px] h-[44vh] sm:h-[48vh] lg:h-[52vh] max-h-[600px] pointer-events-none"
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          overflow: "hidden",
          zIndex: 30,
          opacity: 0.85,
          WebkitMaskImage:
            "radial-gradient(ellipse 46% 52% at 50% 52%, rgba(0,0,0,0.95) 28%, rgba(0,0,0,0.42) 58%, transparent 84%)",
          maskImage:
            "radial-gradient(ellipse 46% 52% at 50% 52%, rgba(0,0,0,0.95) 28%, rgba(0,0,0,0.42) 58%, transparent 84%)",
        }}
      >
        <img
          src="/Home/hero-foreground.jpg"
          alt=""
          className="w-full h-full object-cover object-[50%_62%] contrast-110 brightness-90"
        />
        <div className="w-full h-full absolute top-0 left-0 bg-gradient-to-t from-cinema-canvas/70 via-cinema-purple/20 to-transparent" />
      </div>

      {/* Subtle Film Grain */}
      <div className="absolute inset-0 film-grain-overlay pointer-events-none z-30 opacity-50" />

      {/* Top Floating Corner Detail (Top-right MENU is provided by persistent shell) */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: DURATION_REVEAL, ease: CINEMA_EASE }}
        className="relative z-40 flex items-start justify-between"
      >
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <span className="w-4 h-[1.5px] bg-cinema-gold" />
            <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.28em] uppercase text-cinema-gold">
              VIT CHENNAI
            </p>
          </div>
          <p className="text-[10px] font-medium tracking-[0.26em] uppercase text-cinema-ink/75 pl-6">
            FILM &amp; MEDIA COLLECTIVE
          </p>
        </div>
      </motion.div>

      {/* Center Spacer (keeps typography + foreground focal unobstructed) */}
      <div aria-hidden="true" className="relative z-40 sr-only">
        <h1>{vitsionBrand.name}</h1>
      </div>

      {/* Bottom Floating Editorial Corners */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: DURATION_REVEAL, delay: 0.14, ease: CINEMA_EASE }}
        className="relative z-40 flex flex-col sm:flex-row sm:items-end justify-between gap-6"
      >
        <p className="max-w-xs sm:max-w-sm text-xs sm:text-sm text-cinema-ink/80 font-light leading-relaxed">
          {vitsionBrand.heroSummary}
        </p>

        <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2">
          <span className="text-[10px] font-semibold tracking-[0.3em] uppercase text-cinema-gold tabular-nums">
            FRAME 001
          </span>
          <button
            type="button"
            onClick={handleScrollDown}
            className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-semibold tracking-[0.28em] uppercase text-cinema-ink hover:text-cinema-gold transition-colors duration-250 group"
          >
            <span>SCROLL TO ENTER</span>
            <ArrowDown className="w-3.5 h-3.5 text-cinema-gold group-hover:translate-y-0.5 transition-transform duration-250" />
          </button>
        </div>
      </motion.div>
    </section>
  );
};

export default PosterHeroScene;
