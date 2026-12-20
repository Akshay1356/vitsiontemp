import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import EditorialPageHeader from "@/components/editorial/EditorialPageHeader";
import BtsExperienceSection from "@/components/editorial/BtsExperienceSection";
import JoinCtaBand from "@/components/editorial/JoinCtaBand";
import { RevealSection } from "@/components/editorial/MotionPrimitives";
import { vitsionBrand } from "@/lib/vitsionData";

const disciplines = [
  { code: "01", title: "WRITE", detail: "Original scripts, visual treatments, and narrative structure." },
  { code: "02", title: "SHOOT", detail: "Campus productions, camera workshops, and collaborative sets." },
  { code: "03", title: "EDIT", detail: "Rhythm, pacing, sound design, and DaVinci Resolve colour grading." },
  { code: "04", title: "SCREEN", detail: "Campus premieres, curated screenings, and Globus film festival." },
];

export default function About() {
  return (
    <div className="relative min-h-screen w-full bg-cinema-canvas text-cinema-ink overflow-x-hidden">
      <div className="fixed inset-0 film-grain-overlay pointer-events-none z-50 opacity-45" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-14 lg:px-20 pt-28 md:pt-36 pb-20">
        <EditorialPageHeader
          eyebrow="CLUB MANIFESTO"
          title="ABOUT VITSION"
          subtitle={vitsionBrand.heroSummary}
          metaRight="VIT CHENNAI"
        />

        {/* Editorial Lead Spread */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-24">
          <RevealSection className="lg:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-cinema-surface border border-[var(--border-hairline)]">
              <img
                src="/Gallery/Screening1.webp"
                alt="VITSION Campus Film Screening Audience"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-cinema-canvas/70 via-cinema-purple/15 to-transparent" />
            </div>
          </RevealSection>

          <RevealSection delay={0.1} className="lg:col-span-5 space-y-6 lg:pt-4">
            <span className="text-[10px] font-semibold tracking-[0.28em] uppercase text-cinema-gold">
              MORE THAN A CLUB
            </span>
            <h2 className="font-editorial-serif text-3xl sm:text-4xl font-semibold text-cinema-ink leading-[1.15]">
              A <span className="italic text-cinema-violet">Creative</span> Collective at VIT Chennai.
            </h2>
            <p className="text-sm sm:text-base text-cinema-muted font-light leading-relaxed">
              VITSION Movie Makers Club is the official filmmaking and visual storytelling community of VIT Chennai. The
              club brings together passionate students interested in cinema, short films, screenwriting, direction,
              cinematography, editing, and production.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link to="/films" className="editorial-btn-primary group">
                <span>WATCH OUR FILMS</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-250" />
              </Link>
              <Link to="/team" className="editorial-btn-outline">
                <span>MEET THE TEAM</span>
              </Link>
            </div>
          </RevealSection>
        </section>

        {/* Club & Campus Story Columns */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 py-16 border-y border-[var(--border-hairline)] mb-24">
          <RevealSection className="lg:col-span-6 space-y-5 lg:pr-10 lg:border-r lg:border-[var(--border-hairline)]">
            <div className="flex items-center gap-4">
              <img
                src="/vitsion white.webp"
                alt="Vitsion Logo"
                loading="lazy"
                className="w-12 h-12 object-contain"
              />
              <div>
                <span className="block text-[10px] font-semibold tracking-[0.26em] uppercase text-cinema-gold">
                  01 / THE COLLECTIVE
                </span>
                <h3 className="font-editorial-display italic font-black uppercase text-3xl text-cinema-ink">
                  VITSION
                </h3>
              </div>
            </div>
            <p className="text-sm sm:text-base text-cinema-muted font-light leading-relaxed">
              {vitsionBrand.aboutOverview}
            </p>
          </RevealSection>

          <RevealSection delay={0.08} className="lg:col-span-6 space-y-5 lg:pl-4">
            <div className="flex items-center gap-4">
              <img
                src="/Home/VIT15 White Logo.webp"
                alt="VIT Chennai Logo"
                loading="lazy"
                className="h-10 w-auto object-contain"
              />
              <div>
                <span className="block text-[10px] font-semibold tracking-[0.26em] uppercase text-cinema-gold">
                  02 / THE CAMPUS
                </span>
                <h3 className="font-editorial-display italic font-black uppercase text-3xl text-cinema-ink">
                  VIT CHENNAI
                </h3>
              </div>
            </div>
            <p className="text-sm sm:text-base text-cinema-muted font-light leading-relaxed">
              {vitsionBrand.vitOverview}
            </p>
          </RevealSection>
        </section>

        {/* Four Craft Pillars */}
        <section className="space-y-10">
          <div className="flex items-center gap-3">
            <span className="w-5 h-[1.5px] bg-cinema-violet" />
            <span className="text-[11px] font-semibold tracking-[0.28em] uppercase text-cinema-gold">
              HOW WE CREATE
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-[var(--border-hairline)]">
            {disciplines.map((d, i) => (
              <RevealSection
                key={d.code}
                delay={i * 0.06}
                className="py-8 sm:pr-6 border-b border-[var(--border-hairline)] space-y-3"
              >
                <span className="text-[10px] font-semibold tracking-[0.26em] text-cinema-gold">
                  {d.code}
                </span>
                <h4 className="font-editorial-display italic font-black uppercase text-4xl text-cinema-ink">
                  {d.title}
                </h4>
                <p className="text-xs sm:text-sm text-cinema-muted font-light leading-relaxed">
                  {d.detail}
                </p>
              </RevealSection>
            ))}
          </div>
        </section>
      </div>

      <BtsExperienceSection />
      <JoinCtaBand />
    </div>
  );
}
