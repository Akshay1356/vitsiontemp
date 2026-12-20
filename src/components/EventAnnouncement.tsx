import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { vitsionHomeData } from "@/lib/vitsionData";

/**
 * Editorial split feature banner for the flagship Globus '26 festival.
 */
const EventAnnouncement = () => {
  const data = vitsionHomeData.eventAnnouncement;

  return (
    <article className="grid grid-cols-1 lg:grid-cols-12 border border-[var(--border-hairline)] bg-cinema-surface/40 overflow-hidden group">
      {/* Left: Editorial Copy & Track Index */}
      <div className="lg:col-span-6 p-8 sm:p-12 lg:p-14 flex flex-col justify-between gap-10">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="w-5 h-[1.5px] bg-cinema-violet" />
            <span className="text-[10px] font-semibold tracking-[0.28em] uppercase text-cinema-gold">
              FLAGSHIP FESTIVAL
            </span>
          </div>

          <h2 className="font-editorial-display italic font-black uppercase text-[clamp(3.2rem,6vw,5.4rem)] leading-[0.86] text-cinema-ink">
            {data.title}
          </h2>

          <p className="text-sm sm:text-base text-cinema-muted font-light leading-relaxed max-w-md pt-2">
            {data.description}
          </p>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-3 gap-4 pt-5 border-t border-[var(--border-hairline)] text-[10px] font-semibold uppercase tracking-[0.22em]">
            <Link to="/online-events" className="text-cinema-muted hover:text-cinema-gold transition-colors">
              <span className="block text-cinema-gold mb-1">01</span>
              Create
            </Link>
            <Link to="/main-events" className="text-cinema-muted hover:text-cinema-gold transition-colors">
              <span className="block text-cinema-gold mb-1">02</span>
              Compete
            </Link>
            <Link to="/workshop" className="text-cinema-muted hover:text-cinema-gold transition-colors">
              <span className="block text-cinema-gold mb-1">03</span>
              Conquer
            </Link>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link to={data.buttonLink} className="editorial-btn-primary group/btn">
              <span>{data.buttonText} GLOBUS</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform duration-250" />
            </Link>
            <Link to="/events/2025-26" className="editorial-btn-outline">
              <span>2025–26 PROGRAMME</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Right: Widescreen Photographic Lead */}
      <div className="lg:col-span-6 relative min-h-[320px] lg:min-h-[480px] overflow-hidden border-t lg:border-t-0 lg:border-l border-[var(--border-hairline)] bg-cinema-canvas">
        <img
          src={data.backgroundImage}
          alt={data.title}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-450 ease-cinema group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-cinema-canvas/70 via-cinema-purple/15 to-transparent" />
      </div>
    </article>
  );
};

export default EventAnnouncement;
