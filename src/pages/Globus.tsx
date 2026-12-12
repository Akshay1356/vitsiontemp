import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowRight, ChevronDown } from "lucide-react";
import GlobusFooter from "@/components/GlobusFooter";
import SectionHeader from "@/components/editorial/SectionHeader";
import { RevealSection } from "@/components/editorial/MotionPrimitives";
import { CINEMA_EASE, DURATION_REVEAL, VIEWPORT_ONCE } from "@/lib/motion";

const tracks = [
  {
    code: "01",
    title: "Create",
    path: "/online-events",
    description:
      "Join interactively from anywhere in the world with our virtual event platform",
  },
  {
    code: "02",
    title: "Compete",
    path: "/main-events",
    description:
      "Experience our flagship collaborative sessions and global networking gatherings",
  },
  {
    code: "03",
    title: "Conquer",
    path: "/workshop",
    description:
      "Enhance your professional skills with our exclusive hands on learning session",
  },
];

const Globus = () => {
  const navigate = useNavigate();

  return (
    <section className="min-h-screen w-full bg-cinema-canvas text-cinema-ink relative overflow-x-hidden flex flex-col">
      <div className="fixed inset-0 film-grain-overlay pointer-events-none z-50 opacity-45" />

      {/* ASYMMETRIC EDITORIAL FESTIVAL HERO */}
      <div className="relative w-full min-h-[680px] lg:min-h-[820px] pt-28 md:pt-36 pb-16 flex items-center overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute right-0 top-1/3 w-[520px] h-[520px] rounded-full pointer-events-none blur-[140px]"
          style={{
            background: "radial-gradient(circle, rgba(124, 58, 237, 0.16) 0%, transparent 72%)",
          }}
        />

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-14 lg:px-20 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Editorial Masthead */}
            <div className="lg:col-span-6 space-y-7">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: DURATION_REVEAL, ease: CINEMA_EASE }}
                className="space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="w-6 h-[1.5px] bg-cinema-gold" />
                  <span className="text-[11px] font-semibold tracking-[0.3em] uppercase text-cinema-gold">
                    VITSION ANNUAL FESTIVAL
                  </span>
                </div>
                <h1 className="font-editorial-display italic font-black uppercase text-[clamp(4rem,10vw,8.2rem)] leading-[0.82] tracking-[-0.025em] text-cinema-ink">
                  GLOBUS <br />
                  <span className="text-cinema-violet">&apos;26</span>
                </h1>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: DURATION_REVEAL, delay: 0.1, ease: CINEMA_EASE }}
                className="text-sm sm:text-base text-cinema-muted font-light leading-relaxed max-w-md"
              >
                The ultimate convergence of cinematic art and student creativity.
              </motion.p>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: DURATION_REVEAL, delay: 0.16, ease: CINEMA_EASE }}
                className="pt-2 flex flex-wrap items-center gap-6"
              >
                <a href="#tracks" className="editorial-btn-primary group">
                  <span>EXPLORE TRACKS</span>
                  <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform duration-250" />
                </a>
                <a
                  href="#sponsors"
                  className="text-[11px] font-semibold tracking-[0.24em] uppercase text-cinema-muted hover:text-cinema-gold transition-colors"
                >
                  SPONSORS &darr;
                </a>
              </motion.div>
            </div>

            {/* Right Asymmetric Hero Artwork */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: CINEMA_EASE }}
              className="lg:col-span-6 lg:-mr-16"
            >
              <div className="relative aspect-[16/11] w-full overflow-hidden border border-[var(--border-hairline)] bg-cinema-surface">
                <img
                  src="/Globus/hero_tv_man.webp"
                  alt="Globus '26 Annual Film Festival"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cinema-canvas/85 via-cinema-purple/15 to-transparent" />
                <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between text-[10px] font-semibold tracking-[0.26em] uppercase">
                  <span className="text-cinema-gold">01 CREATE / 02 COMPETE / 03 CONQUER</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* TRACKS AS FULL-WIDTH EDITORIAL INDEX STRIPS */}
      <div
        id="tracks"
        className="relative z-10 w-full py-24 md:py-32 border-t border-[var(--border-hairline)] bg-cinema-surface/35"
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-14 lg:px-20 space-y-12">
          <SectionHeader index="01 /" label="FESTIVAL TRACKS" title="THREE PILLARS" />

          <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
            {tracks.map((track, idx) => (
              <motion.button
                key={track.path}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: DURATION_REVEAL,
                  delay: idx * 0.08,
                  ease: CINEMA_EASE,
                }}
                onClick={() => navigate(track.path)}
                className="group w-full text-left grid grid-cols-1 md:grid-cols-12 items-center gap-6 py-9 px-3 sm:px-6 hover:bg-cinema-purple/15 transition-colors duration-300 ease-cinema"
              >
                <div className="md:col-span-2 flex items-baseline gap-3">
                  <span className="font-editorial-display italic font-black text-5xl sm:text-6xl text-cinema-gold/90 leading-none">
                    {track.code}
                  </span>
                </div>

                <div className="md:col-span-4">
                  <h2 className="font-editorial-serif italic text-3xl sm:text-4xl font-semibold text-cinema-ink group-hover:translate-x-1 transition-transform duration-300 ease-cinema">
                    {track.title}
                  </h2>
                </div>

                <div className="md:col-span-4">
                  <p className="text-sm text-cinema-muted font-light leading-relaxed">
                    {track.description}
                  </p>
                </div>

                <div className="md:col-span-2 flex md:justify-end">
                  <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-cinema-gold group-hover:text-cinema-ink transition-colors duration-250">
                    <span>ENTER TRACK</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-250" />
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* SPONSORS & PARTNERS UNBOXED ARCHITECTURAL DISPLAY */}
      <div
        id="sponsors"
        className="relative z-10 w-full py-24 md:py-32 border-t border-[var(--border-hairline)] bg-cinema-canvas overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage: "url('/Globus/logo background.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-14 lg:px-20 space-y-20">
          <SectionHeader index="02 /" label="PARTNERS & PATRONS" title="FESTIVAL SPONSORS" />

          {/* Title Sponsors */}
          <RevealSection className="space-y-8">
            <span className="block text-[10px] font-semibold tracking-[0.3em] uppercase text-cinema-gold">
              TITLE SPONSORS
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
              {[
                { src: "/Globus/t1.png", alt: "Title Sponsor 1" },
                { src: "/Globus/t2.webp", alt: "Title Sponsor 2" },
              ].map((logo) => (
                <div
                  key={logo.src}
                  className="py-12 px-8 flex items-center justify-center min-h-[210px] group"
                >
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    loading="lazy"
                    decoding="async"
                    className="max-h-40 w-auto object-contain transition-transform duration-450 ease-cinema group-hover:scale-[1.03]"
                  />
                </div>
              ))}
            </div>
          </RevealSection>

          {/* Gold & Silver Sponsors */}
          <RevealSection
            delay={0.08}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-4"
          >
            <div className="space-y-6 pb-8 border-b border-[var(--border-hairline)]">
              <span className="block text-[10px] font-semibold tracking-[0.3em] uppercase text-cinema-gold">
                GOLD SPONSOR
              </span>
              <div className="py-6 flex items-center justify-center min-h-[180px] group">
                <img
                  src="/Globus/s2.png"
                  alt="Gold Sponsor"
                  loading="lazy"
                  decoding="async"
                  className="max-h-36 w-auto object-contain transition-transform duration-450 ease-cinema group-hover:scale-[1.03]"
                />
              </div>
            </div>

            <div className="space-y-6 pb-8 border-b border-[var(--border-hairline)]">
              <span className="block text-[10px] font-semibold tracking-[0.3em] uppercase text-cinema-muted">
                SILVER SPONSOR
              </span>
              <div className="py-6 flex items-center justify-center min-h-[180px] group">
                <img
                  src="/Globus/s1.png"
                  alt="Silver Sponsor"
                  loading="lazy"
                  decoding="async"
                  className="max-h-32 w-auto object-contain transition-transform duration-450 ease-cinema group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </RevealSection>
        </div>
      </div>

      <GlobusFooter />
    </section>
  );
};

export default Globus;
