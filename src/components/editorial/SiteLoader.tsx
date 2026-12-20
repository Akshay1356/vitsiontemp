import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CINEMA_EASE } from "@/lib/motion";

const MIN_DURATION_MS = 2150;
const REDUCED_MIN_DURATION_MS = 600;
const MAX_WAIT_MS = 3200;

const SiteLoader = () => {
  const [visible, setVisible] = useState(true);
  const [prefersReduced] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  useEffect(() => {
    let cancelled = false;

    const minDelay = new Promise<void>((resolve) => {
      window.setTimeout(
        resolve,
        prefersReduced ? REDUCED_MIN_DURATION_MS : MIN_DURATION_MS
      );
    });

    const pageLoad = new Promise<void>((resolve) => {
      if (document.readyState === "complete") {
        resolve();
        return;
      }
      const onLoad = () => {
        window.removeEventListener("load", onLoad);
        resolve();
      };
      window.addEventListener("load", onLoad, { once: true });
    });

    const fontsReady =
      typeof document !== "undefined" && "fonts" in document
        ? Promise.race([
            document.fonts.ready.then(() => undefined).catch(() => undefined),
            new Promise<void>((resolve) => window.setTimeout(resolve, 1200)),
          ])
        : Promise.resolve();

    const safetyCap = new Promise<void>((resolve) => {
      window.setTimeout(resolve, MAX_WAIT_MS);
    });

    Promise.all([
      minDelay,
      Promise.race([Promise.all([pageLoad, fontsReady]).then(() => undefined), safetyCap]),
    ]).then(() => {
      if (!cancelled) {
        setVisible(false);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="vitsion-site-loader"
          role="status"
          aria-live="polite"
          aria-label="Loading VITSION"
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          exit={
            prefersReduced
              ? {
                  opacity: 0,
                  pointerEvents: "none",
                  transition: { duration: 0.35, ease: CINEMA_EASE },
                }
              : {
                  opacity: 0,
                  y: -20,
                  pointerEvents: "none",
                  transition: { duration: 0.6, ease: CINEMA_EASE },
                }
          }
          className="fixed inset-0 z-[9999] bg-cinema-canvas flex items-center justify-center px-6 overflow-hidden select-none"
        >
          {/* Subtle static film grain & ambient deep-purple wash */}
          <div className="absolute inset-0 film-grain-overlay pointer-events-none opacity-55" />
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(circle at 50% 48%, rgba(91, 33, 182, 0.14) 0%, transparent 60%)",
            }}
          />

          <div className="relative z-10 flex flex-col items-center max-w-full">
            {/* Stage 1: Intro Eyebrow */}
            <motion.p
              initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                prefersReduced
                  ? { duration: 0 }
                  : { duration: 0.45, delay: 0.18, ease: CINEMA_EASE }
              }
              className="text-[10px] sm:text-[11px] font-semibold tracking-[0.34em] uppercase text-cinema-muted mb-3 text-center"
            >
              A VITSION PRODUCTION
            </motion.p>

            {/* Stage 2 & 3: Wordmark + Purple Sweep Line */}
            <div className="inline-flex flex-col items-stretch max-w-full">
              <motion.span
                initial={
                  prefersReduced
                    ? { opacity: 1, y: 0, filter: "blur(0px)" }
                    : { opacity: 0, y: 18, filter: "blur(4px)" }
                }
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={
                  prefersReduced
                    ? { duration: 0 }
                    : { duration: 0.75, delay: 0.42, ease: CINEMA_EASE }
                }
                className="font-editorial-display italic font-black uppercase text-[clamp(3.25rem,8vw,8rem)] leading-[0.88] tracking-[-0.02em] text-cinema-ink px-1.5 text-center"
              >
                VITSION
              </motion.span>

              <motion.div
                initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={
                  prefersReduced
                    ? { duration: 0 }
                    : { duration: 0.65, delay: 0.9, ease: CINEMA_EASE }
                }
                style={{ transformOrigin: "left" }}
                className="h-[2px] w-full bg-gradient-to-r from-cinema-purple via-cinema-violet to-cinema-purple mt-3"
              />
            </div>

            {/* Stage 4: Subtle Secondary Detail (Muted Gold) */}
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={
                prefersReduced
                  ? { duration: 0 }
                  : { duration: 0.4, delay: 1.4, ease: CINEMA_EASE }
              }
              className="flex items-center gap-2 mt-4 text-[10px] font-semibold tracking-[0.32em] uppercase text-cinema-gold/90"
            >
              <span>FRAME 001</span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SiteLoader;
