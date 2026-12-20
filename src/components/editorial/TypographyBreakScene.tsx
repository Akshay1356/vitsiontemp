import { motion } from "framer-motion";
import { CINEMA_EASE, DURATION_SECTION, VIEWPORT_ONCE } from "@/lib/motion";

const words = [
  { text: "WRITE", tag: "01 / SCRIPT", outline: false },
  { text: "SHOOT", tag: "02 / FRAME", outline: true },
  { text: "EDIT", tag: "03 / RHYTHM", outline: false },
  { text: "SCREEN", tag: "04 / PREMIERE", outline: true },
];

/**
 * Pure full-viewport typographic visual reset separating content scenes.
 */
const TypographyBreakScene = () => {
  return (
    <section className="relative w-full min-h-[100dvh] bg-cinema-canvas border-y border-[var(--border-hairline)] flex flex-col justify-center py-20 px-5 sm:px-10 lg:px-16 overflow-hidden select-none">
      <div
        aria-hidden="true"
        className="absolute right-1/4 top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full pointer-events-none blur-[150px]"
        style={{
          background: "radial-gradient(circle, rgba(91, 33, 182, 0.14) 0%, transparent 72%)",
        }}
      />

      <div className="relative z-10 w-full max-w-[1440px] mx-auto space-y-2 sm:space-y-4">
        {words.map((item, idx) => (
          <motion.div
            key={item.text}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{
              duration: DURATION_SECTION,
              delay: idx * 0.08,
              ease: CINEMA_EASE,
            }}
            className="flex items-baseline justify-between gap-4 border-b border-white/[0.06] pb-2 sm:pb-3"
          >
            <span
              className={`font-editorial-display italic font-black uppercase text-[clamp(4rem,15.5vw,13.5rem)] leading-[0.82] tracking-[-0.03em] ${
                item.outline ? "text-stroke-violet" : "text-cinema-ink"
              }`}
            >
              {item.text}
            </span>

            <span className="text-[9px] sm:text-[10px] font-semibold tracking-[0.28em] uppercase text-cinema-gold shrink-0">
              {item.tag}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default TypographyBreakScene;
