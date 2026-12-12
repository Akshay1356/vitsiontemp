import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { RevealSection } from "@/components/editorial/MotionPrimitives";
import { vitsionBrand } from "@/lib/vitsionData";

/**
 * Editorial Manifesto / Intro spread: open typography with strong negative space,
 * italic serif + purple emphasis, and an offset documentary frame (no cards).
 */
const AboutSection = () => {
  return (
    <section
      id="about"
      className="relative w-full py-24 md:py-36 bg-cinema-canvas border-t border-[var(--border-hairline)] overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-14 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left: Oversized Manifesto Typography */}
          <RevealSection className="lg:col-span-8 space-y-8">
            <div className="flex items-center gap-3">
              <span className="w-6 h-[1.5px] bg-cinema-gold" />
              <span className="text-[11px] font-semibold tracking-[0.3em] uppercase text-cinema-gold">
                WHO WE ARE
              </span>
            </div>

            <h2 className="font-editorial-display italic font-black uppercase text-[clamp(2.6rem,5.8vw,5.2rem)] leading-[0.94] tracking-[-0.015em] text-cinema-ink">
              THE OFFICIAL FILMMAKING &amp; <br className="hidden sm:inline" />
              <span className="font-editorial-serif font-medium lowercase text-cinema-violet">
                visual storytelling
              </span>{" "}
              <br className="hidden sm:inline" />
              COMMUNITY OF VIT CHENNAI.
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4 max-w-2xl">
              <p className="text-sm text-cinema-muted font-light leading-relaxed">
                VITSION Movie Makers Club brings together passionate students interested in cinema,
                short films, screenwriting, direction, cinematography, editing, and production.
              </p>
              <div className="space-y-5">
                <p className="text-sm text-cinema-muted font-light leading-relaxed">
                  {vitsionBrand.aboutOverview}
                </p>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.24em] uppercase text-cinema-gold hover:text-cinema-ink transition-colors duration-250 group"
                >
                  <span>READ FULL STORY</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-250" />
                </Link>
              </div>
            </div>
          </RevealSection>

          {/* Right: Offset Vertical Still with Generous Margin */}
          <RevealSection delay={0.12} className="lg:col-span-4 lg:pt-14">
            <div className="relative aspect-[4/5] w-full max-w-sm lg:ml-auto overflow-hidden bg-cinema-surface border border-[var(--border-hairline)] group">
              <img
                src="/Gallery/Screening2.webp"
                alt="VITSION Movie Makers Collective Screening"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-450 ease-cinema group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cinema-canvas/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[10px] font-semibold tracking-[0.24em] uppercase">
                <span className="text-cinema-gold">WRITE / SHOOT / EDIT</span>
                <span className="text-cinema-ink/80">CAMPUS CINEMA</span>
              </div>
            </div>
          </RevealSection>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
