import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { CINEMA_EASE, DURATION_SECTION, VIEWPORT_ONCE } from "@/lib/motion";
import { vitsionBrand } from "@/lib/vitsionData";

/**
 * Editorial closing footer anchored by a monumental full-width VITSION wordmark.
 */
const Footer = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { label: "Home", to: "/" },
    { label: "About", to: "/about" },
    { label: "Our Work", to: "/films" },
    { label: "Events", to: "/events" },
    { label: "Globus '26", to: "/globus" },
    { label: "Gallery", to: "/gallery" },
    { label: "Team", to: "/team" },
    { label: "Contact", to: "/contact" },
  ];

  return (
    <footer className="relative w-full bg-cinema-canvas border-t border-[var(--border-hairline)] pt-20 overflow-hidden z-40 text-cinema-ink">
      <div className="absolute inset-0 film-grain-overlay pointer-events-none opacity-45" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: DURATION_SECTION, ease: CINEMA_EASE }}
        className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-14 lg:px-20"
      >
        {/* Top Metadata Strip */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[var(--border-hairline)]">
          <div className="space-y-3 max-w-md">
            <div className="flex items-center gap-2.5">
              <span className="w-5 h-[1.5px] bg-cinema-gold" />
              <span className="text-[10px] font-semibold tracking-[0.28em] uppercase text-cinema-gold">
                VIT CHENNAI &bull; FILM COLLECTIVE
              </span>
            </div>
            <p className="font-editorial-serif italic text-xl sm:text-2xl text-cinema-ink/90 leading-snug">
              Stories crafted from script to campus premiere.
            </p>
          </div>

          <Link to="/contact" className="editorial-btn-primary self-start md:self-auto group">
            <span>GET IN TOUCH</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-250" />
          </Link>
        </div>

        {/* Middle Directory: Navigation / Channels / Studio Desk */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 py-14 border-b border-[var(--border-hairline)]">
          {/* Navigation Index */}
          <div className="lg:col-span-5 space-y-5">
            <h3 className="text-[10px] font-semibold tracking-[0.28em] uppercase text-cinema-violet">
              01 / DIRECTORY
            </h3>
            <ul className="grid grid-cols-2 gap-y-3 gap-x-6">
              {navItems.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-cinema-muted hover:text-cinema-ink transition-colors duration-250 inline-flex items-center gap-2 group"
                  >
                    <span className="w-2 h-[1px] bg-cinema-purple/60 group-hover:w-4 group-hover:bg-cinema-gold transition-all duration-250" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div className="lg:col-span-3 space-y-5">
            <h3 className="text-[10px] font-semibold tracking-[0.28em] uppercase text-cinema-violet">
              02 / CHANNELS
            </h3>
            <ul className="space-y-3">
              {vitsionBrand.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-cinema-muted hover:text-cinema-gold transition-colors duration-250 inline-flex items-center gap-1.5 group"
                  >
                    <span>{s.label}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-250" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Real Club Contact Info */}
          <div className="lg:col-span-4 space-y-5">
            <h3 className="text-[10px] font-semibold tracking-[0.28em] uppercase text-cinema-violet">
              03 / PRODUCTION DESK
            </h3>
            <div className="space-y-3 text-sm text-cinema-muted font-light">
              <p className="text-cinema-ink/90">{vitsionBrand.address}</p>
              <p>
                <a
                  href={`mailto:${vitsionBrand.email}`}
                  className="hover:text-cinema-gold transition-colors duration-250 break-all"
                >
                  {vitsionBrand.email}
                </a>
              </p>
              <p className="tabular-nums">{vitsionBrand.phone}</p>
            </div>
          </div>
        </div>

        {/* Subtle Legal & Hidden Double-Click Admin Gate */}
        <div className="py-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-[11px] text-cinema-muted/75 tracking-wider">
          <p
            className="select-none"
            onDoubleClick={() => {
              if (location.pathname === "/contact") {
                sessionStorage.setItem("admin_access_unlocked", "true");
                navigate("/admin");
              }
            }}
          >
            &copy; {new Date().getFullYear()} {vitsionBrand.name}. All rights reserved.
          </p>
          <p className="uppercase text-[10px] tracking-[0.26em] text-cinema-gold/75">
            VITSION MOVIE MAKERS CLUB
          </p>
        </div>
      </motion.div>

      {/* Final Monumental Wordmark Frame */}
      <div
        aria-hidden="true"
        className="relative z-10 w-full overflow-hidden select-none pt-2 pb-1 border-t border-white/[0.04]"
      >
        <div className="max-w-[1440px] mx-auto px-4 md:px-10 text-center">
          <span className="block font-editorial-display italic font-black uppercase text-[21vw] sm:text-[18vw] lg:text-[15.5rem] leading-[0.78] tracking-[-0.03em] text-cinema-ink/[0.92]">
            VITSION
          </span>
        </div>
      </div>
    </footer>
  );
};

export type FooterSlot = ReactNode;
export default Footer;
