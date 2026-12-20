import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { RevealSection } from "@/components/editorial/MotionPrimitives";
import { vitsionBrand } from "@/lib/vitsionData";

/**
 * Section 03 — Exploded BTS Contact Sheet:
 * Mixed aspect frames (large horizontal, tall portrait, compact square, narrow strip)
 * overlapping across dark space beside edge-cropped vertical "BEHIND THE FRAME" type.
 */
const BtsExperienceSection = () => {
  return (
    <section className="relative w-full py-28 md:py-40 bg-cinema-surface/30 border-y border-[var(--border-hairline)] overflow-hidden">
      {/* Huge Cropped Vertical Typography Running Past Left Viewport Edge */}
      <div
        aria-hidden="true"
        className="hidden lg:flex absolute -left-24 xl:-left-16 top-1/2 -translate-y-1/2 -rotate-90 origin-center pointer-events-none select-none z-0"
      >
        <span className="font-editorial-display italic font-black uppercase text-[14vh] leading-[0.82] tracking-[-0.03em] text-cinema-ink/[0.08] whitespace-nowrap">
          BEHIND THE FRAME
        </span>
      </div>

      <div
        aria-hidden="true"
        className="absolute right-0 bottom-0 w-[480px] h-[480px] rounded-full pointer-events-none blur-[150px]"
        style={{
          background: "radial-gradient(circle, rgba(91, 33, 182, 0.16) 0%, transparent 72%)",
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-14 lg:px-24 space-y-16">
        {/* Top Row: Mobile/Compact Title + Editorial Copy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <RevealSection className="lg:col-span-6 space-y-3">
            <span className="text-[10px] font-semibold tracking-[0.3em] uppercase text-cinema-gold">
              03 / PRODUCTION ARCHIVE
            </span>
            <h2 className="font-editorial-display italic font-black uppercase text-5xl sm:text-7xl leading-[0.84] text-cinema-ink">
              BEHIND <span className="font-editorial-serif font-medium lowercase text-cinema-violet">the</span> FRAME
            </h2>
          </RevealSection>

          <RevealSection delay={0.08} className="lg:col-span-5 lg:col-start-8 space-y-4">
            <p className="text-sm text-cinema-muted font-light leading-relaxed">
              {vitsionBrand.aboutOverview}
            </p>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.26em] uppercase text-cinema-gold hover:text-cinema-ink transition-colors group"
            >
              <span>OPEN CONTACT SHEET</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-250" />
            </Link>
          </RevealSection>
        </div>

        {/* Exploded Asymmetric Contact Sheet */}
        <div className="relative grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {/* FRAME 04 — Large Landscape */}
          <RevealSection className="md:col-span-7 relative z-10">
            <div className="aspect-[16/10] w-full overflow-hidden bg-cinema-canvas border border-[var(--border-hairline)] group">
              <img
                src="/Gallery/workshop1.webp"
                alt="Camera workshop crew"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-450 ease-cinema group-hover:scale-[1.025]"
              />
            </div>
            <span className="block pt-2 text-[10px] font-semibold tracking-[0.26em] text-cinema-gold">
              FRAME 04
            </span>
          </RevealSection>

          {/* FRAME 07 — Tall Portrait Overlapping Left Frame Edge */}
          <RevealSection
            delay={0.08}
            className="md:col-span-4 md:col-start-7 md:mt-20 md:-ml-10 relative z-20"
          >
            <div className="aspect-[3/4] w-full overflow-hidden bg-cinema-canvas border border-cinema-violet/45 shadow-[0_24px_60px_rgba(0,0,0,0.85)] group">
              <img
                src="/Events 2k25-26/Event 2 - Camera Handling/20251102_110632.webp"
                alt="Camera handling session"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-450 ease-cinema group-hover:scale-[1.025]"
              />
            </div>
            <span className="block pt-2 text-[10px] font-semibold tracking-[0.26em] text-cinema-gold">
              FRAME 07
            </span>
          </RevealSection>

          {/* FRAME 12 — Compact Square Upper-Right */}
          <RevealSection
            delay={0.14}
            className="md:col-span-3 md:col-start-10 md:-mt-56 relative z-10"
          >
            <div className="aspect-square w-full overflow-hidden bg-cinema-canvas border border-[var(--border-hairline)] group">
              <img
                src="/Gallery/workshop2.webp"
                alt="Directing and framing practice"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-450 ease-cinema group-hover:scale-[1.025]"
              />
            </div>
            <span className="block pt-2 text-[10px] font-semibold tracking-[0.26em] text-cinema-gold">
              FRAME 12
            </span>
          </RevealSection>

          {/* FRAME 19 — Narrow Strip Lower-Left */}
          <RevealSection
            delay={0.18}
            className="md:col-span-4 md:col-start-2 md:-mt-28 relative z-20"
          >
            <div className="aspect-[21/9] w-full overflow-hidden bg-cinema-canvas border border-[var(--border-hairline)] group">
              <img
                src="/Events 2k25-26/Event 11 - Editing Work/IMG_20251101_105401.webp"
                alt="Editing suite post production"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-450 ease-cinema group-hover:scale-[1.025]"
              />
            </div>
            <span className="block pt-2 text-[10px] font-semibold tracking-[0.26em] text-cinema-gold">
              FRAME 19
            </span>
          </RevealSection>
        </div>
      </div>
    </section>
  );
};

export default BtsExperienceSection;
