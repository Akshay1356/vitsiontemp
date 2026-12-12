import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { RevealSection } from "@/components/editorial/MotionPrimitives";
import { vitsionBrand } from "@/lib/vitsionData";

/**
 * Editorial storytelling section featuring overlapping real BTS frames and rotated
 * vertical display typography ("BEHIND THE FRAME").
 */
const BtsExperienceSection = () => {
  return (
    <section className="relative w-full py-24 md:py-32 border-y border-[var(--border-hairline)] bg-cinema-surface/35 overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute right-0 top-1/2 -translate-y-1/2 w-[480px] h-[480px] rounded-full pointer-events-none blur-[130px]"
        style={{
          background: "radial-gradient(circle, rgba(91, 33, 182, 0.16) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-14 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Vertical / Sideways Typography + Overlapping BTS Frames */}
          <div className="lg:col-span-8 relative">
            <div className="grid grid-cols-12 items-center gap-4">
              {/* Vertical Display Title */}
              <div className="hidden sm:flex col-span-2 justify-center items-center">
                <span className="font-editorial-display italic font-black uppercase text-5xl md:text-6xl leading-[0.85] tracking-[-0.02em] text-cinema-ink/15 -rotate-90 whitespace-nowrap select-none">
                  BEHIND THE FRAME
                </span>
              </div>

              {/* Overlapping Horizontal + Inset BTS Imagery */}
              <div className="col-span-12 sm:col-span-10 relative pb-10 sm:pb-14">
                <RevealSection>
                  <div className="relative aspect-[16/10] w-full overflow-hidden border border-[var(--border-hairline)] bg-cinema-canvas group">
                    <img
                      src="/Gallery/workshop1.webp"
                      alt="VITSION Production Crew Workshop"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-450 ease-cinema group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-cinema-purple/25 via-transparent to-black/30 pointer-events-none" />
                  </div>
                </RevealSection>

                {/* Overlapping Smaller Frame */}
                <RevealSection
                  delay={0.12}
                  className="relative sm:absolute sm:-bottom-2 sm:right-6 mt-4 sm:mt-0 w-3/4 sm:w-[44%] aspect-[4/3] overflow-hidden border border-cinema-violet/50 bg-cinema-canvas shadow-[0_24px_60px_rgba(0,0,0,0.8)] group"
                >
                  <img
                    src="/Gallery/workshop2.webp"
                    alt="VITSION Hands-on Camera Direction"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-450 ease-cinema group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 bottom-0 px-3 py-2 bg-cinema-canvas/85 border-t border-[var(--border-hairline)] flex items-center justify-between text-[9px] font-semibold uppercase tracking-[0.24em]">
                    <span className="text-cinema-gold">ON SET</span>
                    <span className="text-cinema-muted">VIT CHENNAI</span>
                  </div>
                </RevealSection>
              </div>
            </div>
          </div>

          {/* Right: Editorial Caption & Link */}
          <RevealSection delay={0.1} className="lg:col-span-4 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="w-5 h-[1.5px] bg-cinema-violet" />
                <span className="text-[10px] font-semibold tracking-[0.28em] uppercase text-cinema-gold">
                  THE VITSION EXPERIENCE
                </span>
              </div>

              <h2 className="font-editorial-display italic font-black uppercase text-4xl sm:text-5xl leading-[0.88] text-cinema-ink">
                BEHIND <span className="font-editorial-serif not-italic font-normal text-cinema-violet">the</span> FRAME
              </h2>
            </div>

            <div className="h-px bg-[var(--border-hairline)]" />

            <p className="text-sm sm:text-base text-cinema-muted font-light leading-relaxed">
              {vitsionBrand.aboutOverview}
            </p>

            <div className="pt-2 flex flex-wrap gap-4 items-center">
              <Link to="/gallery" className="editorial-btn-outline group">
                <span>EXPLORE STILLS</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-250" />
              </Link>
              <Link
                to="/about"
                className="text-[11px] font-semibold tracking-[0.22em] uppercase text-cinema-gold hover:text-cinema-ink transition-colors duration-250"
              >
                OUR STORY &rarr;
              </Link>
            </div>
          </RevealSection>
        </div>
      </div>
    </section>
  );
};

export default BtsExperienceSection;
