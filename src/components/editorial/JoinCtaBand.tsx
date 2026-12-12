import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { RevealSection } from "@/components/editorial/MotionPrimitives";
import { vitsionBrand } from "@/lib/vitsionData";

/**
 * Dramatic closing full-width band inviting students to join or collaborate with VITSION.
 */
const JoinCtaBand = () => {
  return (
    <section className="relative w-full py-28 md:py-36 overflow-hidden border-t border-[var(--border-hairline)] bg-cinema-canvas">
      {/* Darkened Atmospheric Cinema Still */}
      <img
        src="/Gallery/Curtain1.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover opacity-20 grayscale"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-cinema-canvas via-cinema-canvas/75 to-cinema-canvas" />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[420px] rounded-full pointer-events-none blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, rgba(124, 58, 237, 0.16) 0%, rgba(91, 33, 182, 0.06) 45%, transparent 72%)",
        }}
      />

      <RevealSection className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-14 lg:px-20 text-center space-y-7">
        <div className="inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.32em] uppercase text-cinema-gold">
          <span className="w-6 h-[1px] bg-cinema-gold/60" />
          <span>OPEN COLLABORATION</span>
          <span className="w-6 h-[1px] bg-cinema-gold/60" />
        </div>

        <h2 className="font-editorial-display italic font-black uppercase text-[clamp(3.2rem,8.5vw,7rem)] leading-[0.86] tracking-[-0.02em] text-cinema-ink">
          YOUR STORY <br />
          <span className="font-editorial-serif font-medium lowercase text-cinema-ink">
            starts
          </span>{" "}
          HERE.
        </h2>

        <p className="text-sm sm:text-base text-cinema-muted font-light leading-relaxed max-w-xl mx-auto">
          {vitsionBrand.heroSummary}
        </p>

        <div className="pt-3">
          <Link to="/contact" className="editorial-btn-primary group">
            <span>JOIN OR CONNECT WITH US</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-250" />
          </Link>
        </div>
      </RevealSection>
    </section>
  );
};

export default JoinCtaBand;
