import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { RevealSection } from "@/components/editorial/MotionPrimitives";
import { vitsionBrand } from "@/lib/vitsionData";

/**
 * Section 01 — Manifesto: Negative space dominated composition with massive statement,
 * italic serif highlight, and an unexpected small documentary still tucked upper-right.
 */
const AboutSection = () => {
  return (
    <section
      id="manifesto"
      className="relative w-full min-h-[85vh] py-28 md:py-40 bg-cinema-canvas border-t border-[var(--border-hairline)] overflow-hidden flex items-center"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-14 lg:px-20 w-full relative">
        {/* Unexpected Small Documentary Frame Floating Upper-Right */}
        <RevealSection
          delay={0.14}
          className="hidden md:block absolute top-0 right-10 lg:right-20 w-52 lg:w-64 aspect-[4/3] overflow-hidden border border-[var(--border-hairline)] bg-cinema-surface z-10 group"
        >
          <img
            src="/Gallery/Curtain1.webp"
            alt="VITSION Curtain Raiser Moment"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-transform duration-450 ease-cinema group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-cinema-purple/15 mix-blend-multiply pointer-events-none" />
          <span className="absolute bottom-2 left-2.5 text-[9px] font-semibold tracking-[0.24em] uppercase text-cinema-gold">
            VIT CHENNAI
          </span>
        </RevealSection>

        {/* Open Negative Space Statement */}
        <RevealSection className="max-w-5xl space-y-10 relative z-20">
          <div className="flex items-center gap-3">
            <span className="text-[11px] font-semibold tracking-[0.3em] uppercase text-cinema-gold">
              01 / MANIFESTO
            </span>
            <span className="w-10 h-[1px] bg-cinema-violet/70" />
          </div>

          <h2 className="font-editorial-display italic font-black uppercase text-[clamp(3rem,8vw,7.4rem)] leading-[0.88] tracking-[-0.02em] text-cinema-ink">
            WE DON&apos;T JUST <br />
            WATCH STORIES. <br />
            <span className="font-editorial-serif font-medium lowercase text-cinema-violet">
              we make them.
            </span>
          </h2>

          {/* Mobile Documentary Frame */}
          <div className="md:hidden w-full max-w-xs aspect-[4/3] overflow-hidden border border-[var(--border-hairline)] bg-cinema-surface">
            <img
              src="/Gallery/Curtain1.webp"
              alt="VITSION Curtain Raiser Moment"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 max-w-2xl border-t border-[var(--border-hairline)]">
            <p className="text-sm text-cinema-muted font-light leading-relaxed">
              {vitsionBrand.aboutOverview}
            </p>
            <div className="flex flex-col justify-between gap-4">
              <p className="text-xs uppercase tracking-[0.22em] text-cinema-ink/80 leading-relaxed">
                Short films, documentaries, covers, workshops, and campus cinema premieres.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.26em] uppercase text-cinema-gold hover:text-cinema-ink transition-colors duration-250 group self-start"
              >
                <span>READ CLUB DOSSIER</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-250" />
              </Link>
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
};

export default AboutSection;
