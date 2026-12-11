import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import homeData from "@/data/home.json";

const EventAnnouncement = () => {
  const data = homeData.eventAnnouncement;

  return (
    <article className="relative w-full min-h-[420px] md:min-h-[480px] bg-[#141414] border border-[var(--border-hairline)] hover:border-[#B92A2A]/60 transition-colors duration-300 ease-cinema overflow-hidden group">
      {/* Background Image */}
      <img
        src={data.backgroundImage}
        alt={data.title}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-40 transition-transform duration-450 ease-cinema group-hover:scale-[1.03]"
      />

      {/* Editorial Dark Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]/45 opacity-95 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-black/50" />

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-end min-h-[420px] md:min-h-[480px] p-6 sm:p-10 md:p-14 max-w-3xl space-y-5">
        <div className="flex items-center gap-2.5">
          <span className="w-5 h-[2px] bg-[#B92A2A]" />
          <span className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#B5AFA6]">
            FLAGSHIP FESTIVAL
          </span>
        </div>

        <h2 className="font-editorial-display italic font-black uppercase text-[clamp(2.8rem,7vw,5.4rem)] leading-[0.9] text-[#F2EEE8]">
          {data.title}
        </h2>

        <p className="text-sm sm:text-base text-[#B5AFA6] leading-relaxed font-light max-w-xl">
          {data.description}
        </p>

        <div className="pt-2 flex flex-wrap gap-3">
          <Link to={data.buttonLink} className="editorial-btn-primary group/btn">
            <span>{data.buttonText}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform duration-250 ease-cinema" />
          </Link>
          <Link to="/events/2025-26" className="editorial-btn-outline">
            <span>2025-26 ARCHIVE</span>
          </Link>
        </div>
      </div>
    </article>
  );
};

export default EventAnnouncement;
