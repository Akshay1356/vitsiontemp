import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowRight, ChevronDown } from "lucide-react";
import GlobusFooter from "@/components/GlobusFooter";
import SectionHeader from "@/components/editorial/SectionHeader";
import { RevealSection } from "@/components/editorial/MotionPrimitives";
import {
  CINEMA_EASE,
  DURATION_REVEAL,
  VIEWPORT_ONCE,
} from "@/lib/motion";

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
    <section className="min-h-screen w-full bg-[#0A0A0A] text-[#F2EEE8] relative overflow-x-hidden flex flex-col">
      {/* HERO SECTION */}
      <div className="relative w-full h-[90vh] min-h-[640px] flex flex-col items-center justify-end overflow-hidden bg-[#0A0A0A]">
        <div
          className="absolute inset-0 w-full h-full z-0 opacity-75"
          style={{
            backgroundImage: "url('/Globus/hero_tv_man.webp')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/45 to-black/75 z-10" />
        <div className="absolute inset-0 film-grain-overlay pointer-events-none z-10 opacity-65" />

        <div className="relative z-20 w-full max-w-[1360px] mx-auto px-6 md:px-14 lg:px-20 pb-14 pt-28 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: DURATION_REVEAL, ease: CINEMA_EASE }}
              className="space-y-3"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-5 h-[2px] bg-[#B92A2A]" />
                <span className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#B5AFA6]">
                  VITSION ANNUAL FESTIVAL
                </span>
              </div>
              <h1 className="font-editorial-display italic font-black uppercase text-[clamp(3.2rem,8vw,6.2rem)] leading-[0.88] text-[#F2EEE8]">
                GLOBUS &apos;26
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: DURATION_REVEAL, delay: 0.1, ease: CINEMA_EASE }}
              className="text-sm sm:text-base text-[#B5AFA6] font-light max-w-lg"
            >
              The ultimate convergence of cinematic art and student creativity.
            </motion.p>
          </div>

          <motion.a
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: DURATION_REVEAL, delay: 0.18, ease: CINEMA_EASE }}
            href="#tracks"
            className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] uppercase text-[#F2EEE8]/80 hover:text-[#B92A2A] transition-colors duration-250 group"
          >
            <span>EXPLORE TRACKS</span>
            <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform duration-250" />
          </motion.a>
        </div>
      </div>

      {/* SPONSORS SECTION */}
      <div
        id="sponsors"
        className="relative w-full z-20 border-y border-[var(--border-hairline)] bg-[#141414] py-20 md:py-24 overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: "url('/Globus/logo background.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 film-grain-overlay pointer-events-none opacity-65" />

        <div className="relative z-10 max-w-[1360px] mx-auto px-6 md:px-14 lg:px-20 space-y-16">
          <SectionHeader label="FESTIVAL SPONSORS & PARTNERS" />

          {/* Title Sponsors */}
          <RevealSection className="space-y-6 text-center">
            <h2 className="text-xs font-semibold tracking-[0.3em] uppercase text-[#B92A2A]">
              TITLE SPONSORS
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {[
                { src: "/Globus/t1.png", alt: "Title Sponsor 1" },
                { src: "/Globus/t2.webp", alt: "Title Sponsor 2" },
              ].map((logo) => (
                <div
                  key={logo.src}
                  className="group bg-[#0A0A0A] border border-[var(--border-hairline)] p-8 flex items-center justify-center min-h-[220px]"
                >
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    loading="lazy"
                    decoding="async"
                    className="max-h-44 w-auto object-contain transition-transform duration-450 ease-cinema group-hover:scale-[1.02]"
                  />
                </div>
              ))}
            </div>
          </RevealSection>

          {/* Gold & Silver Sponsors */}
          <RevealSection delay={0.08} className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="space-y-4 text-center">
              <h2 className="text-xs font-semibold tracking-[0.3em] uppercase text-[#F2EEE8]">
                GOLD SPONSOR
              </h2>
              <div className="group bg-[#0A0A0A] border border-[var(--border-hairline)] p-8 flex items-center justify-center min-h-[200px]">
                <img
                  src="/Globus/s2.png"
                  alt="Gold Sponsor"
                  loading="lazy"
                  decoding="async"
                  className="max-h-40 w-auto object-contain transition-transform duration-450 ease-cinema group-hover:scale-[1.02]"
                />
              </div>
            </div>

            <div className="space-y-4 text-center">
              <h2 className="text-xs font-semibold tracking-[0.3em] uppercase text-[#B5AFA6]">
                SILVER SPONSOR
              </h2>
              <div className="group bg-[#0A0A0A] border border-[var(--border-hairline)] p-8 flex items-center justify-center min-h-[200px]">
                <img
                  src="/Globus/s1.png"
                  alt="Silver Sponsor"
                  loading="lazy"
                  decoding="async"
                  className="max-h-36 w-auto object-contain transition-transform duration-450 ease-cinema group-hover:scale-[1.02]"
                />
              </div>
            </div>
          </RevealSection>
        </div>
      </div>

      {/* TRACKS / CARDS SECTION */}
      <div
        id="tracks"
        className="relative z-20 w-full py-20 md:py-24 bg-[#0A0A0A] overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-20 bg-center bg-cover pointer-events-none"
          style={{ backgroundImage: "url('/Globus/globus_bg.png')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-transparent to-[#0A0A0A] pointer-events-none" />

        <div className="relative z-10 max-w-[1360px] mx-auto px-6 md:px-14 lg:px-20 space-y-10">
          <SectionHeader label="FESTIVAL TRACKS" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {tracks.map((track, idx) => (
              <motion.button
                key={track.path}
                type="button"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: DURATION_REVEAL,
                  delay: idx * 0.08,
                  ease: CINEMA_EASE,
                }}
                onClick={() => navigate(track.path)}
                className="group text-left bg-[#141414] border border-[var(--border-hairline)] hover:border-[#B92A2A] p-8 min-h-[300px] flex flex-col justify-between transition-colors duration-300 ease-cinema"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#B92A2A]">
                    TRACK {track.code}
                  </span>
                  <span className="w-8 h-[1px] bg-[var(--border-hairline-strong)] group-hover:w-12 group-hover:bg-[#B92A2A] transition-all duration-250 ease-cinema" />
                </div>

                <div className="space-y-3 pt-10">
                  <h3 className="font-editorial-serif text-3xl font-semibold text-[#F2EEE8] transition-transform duration-300 ease-cinema group-hover:-translate-y-[3px]">
                    {track.title}
                  </h3>
                  <p className="text-sm text-[#B5AFA6] font-light leading-relaxed">
                    {track.description}
                  </p>
                  <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F2EEE8] pt-2 group-hover:text-[#B92A2A] transition-colors duration-250">
                    <span>Learn more</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-250 ease-cinema" />
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      <GlobusFooter />
    </section>
  );
};

export default Globus;
