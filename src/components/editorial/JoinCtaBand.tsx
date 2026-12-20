import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { RevealSection } from "@/components/editorial/MotionPrimitives";

/**
 * Full-viewport closing CTA scene with subtle ambient purple orb and understated gold action.
 */
const JoinCtaBand = () => {
  return (
    <section className="relative w-full min-h-[100dvh] flex items-center justify-center px-6 md:px-14 lg:px-20 overflow-hidden border-t border-[var(--border-hairline)] bg-cinema-canvas">
      {/* Large Faint Ambient Deep-Purple Orb */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[72vw] max-w-[780px] h-[72vw] max-h-[780px] rounded-full pointer-events-none blur-[150px]"
        style={{
          background:
            "radial-gradient(circle, rgba(124, 58, 237, 0.16) 0%, rgba(91, 33, 182, 0.06) 46%, transparent 72%)",
        }}
      />

      <div className="absolute inset-0 film-grain-overlay pointer-events-none opacity-45" />

      <RevealSection className="relative z-10 w-full max-w-[1400px] mx-auto space-y-12 text-left sm:text-center">
        <span className="inline-block text-[10px] font-semibold tracking-[0.32em] uppercase text-cinema-gold">
          08 / OPEN CALL
        </span>

        <h2 className="font-editorial-display italic font-black uppercase text-[clamp(3.6rem,11vw,10rem)] leading-[0.84] tracking-[-0.025em] text-cinema-ink">
          MAKE <br />
          SOMETHING <br />
          <span className="font-editorial-serif font-medium lowercase text-cinema-violet">
            worth
          </span>{" "}
          WATCHING.
        </h2>

        <div className="pt-4">
          <Link
            to="/contact"
            className="editorial-btn-primary px-9 py-4 text-xs tracking-[0.28em] group"
          >
            <span>JOIN VITSION</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-250" />
          </Link>
        </div>
      </RevealSection>
    </section>
  );
};

export default JoinCtaBand;
