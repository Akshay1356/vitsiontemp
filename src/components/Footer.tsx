import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { CINEMA_EASE, DURATION_SECTION, VIEWPORT_ONCE } from "@/lib/motion";
import { vitsionBrand } from "@/lib/vitsionData";

/**
 * Giant final-frame footer: top metadata strip with socials, contact, and route links,
 * anchored by an oversized edge-to-edge VITSION wordmark cropped at the bottom frame.
 */
const Footer = () => {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <footer
      className="relative w-full h-auto bg-cinema-canvas border-t border-[var(--border-hairline)] pt-16 overflow-x-clip z-40 text-cinema-ink"
      style={{ paddingBottom: "clamp(2rem, 4vw, 5rem)" }}
    >
      <div className="absolute inset-0 film-grain-overlay pointer-events-none opacity-45" />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: DURATION_SECTION, ease: CINEMA_EASE }}
        className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-14 lg:px-20 space-y-12"
      >
        {/* Top Social, Quick Index & Contact Strip */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[var(--border-hairline)]">
          <div className="md:col-span-5 space-y-4">
            <span className="block text-[10px] font-semibold tracking-[0.3em] uppercase text-cinema-gold">
              VIT CHENNAI
            </span>
            <p className="text-sm text-cinema-muted font-light leading-relaxed max-w-sm">
              {vitsionBrand.address}
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-cinema-ink/85 pt-1">
              <a
                href={`mailto:${vitsionBrand.email}`}
                className="hover:text-cinema-gold transition-colors"
              >
                {vitsionBrand.email}
              </a>
              <span className="text-cinema-muted tabular-nums">{vitsionBrand.phone}</span>
            </div>
          </div>

          <div className="md:col-span-4 space-y-3">
            <span className="block text-[10px] font-semibold tracking-[0.28em] uppercase text-cinema-violet">
              ARCHIVE &amp; PROGRAMME
            </span>
            <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-xs uppercase tracking-[0.2em]">
              <Link to="/about" className="text-cinema-muted hover:text-cinema-ink transition-colors">
                About
              </Link>
              <Link to="/films" className="text-cinema-muted hover:text-cinema-ink transition-colors">
                Our Work
              </Link>
              <Link to="/events" className="text-cinema-muted hover:text-cinema-ink transition-colors">
                Events
              </Link>
              <Link to="/globus" className="text-cinema-gold hover:text-cinema-ink transition-colors">
                Globus &apos;26
              </Link>
              <Link to="/gallery" className="text-cinema-muted hover:text-cinema-ink transition-colors">
                Gallery
              </Link>
              <Link to="/team" className="text-cinema-muted hover:text-cinema-ink transition-colors">
                Team
              </Link>
              <Link to="/contact" className="text-cinema-muted hover:text-cinema-ink transition-colors">
                Contact
              </Link>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3 md:text-right">
            <span className="block text-[10px] font-semibold tracking-[0.28em] uppercase text-cinema-violet">
              SOCIAL CHANNELS
            </span>
            <ul className="space-y-2 text-xs uppercase tracking-[0.2em]">
              {vitsionBrand.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-cinema-muted hover:text-cinema-gold transition-colors"
                  >
                    <span>{s.label}</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Minimal Legal Row (preserves hidden /contact double-click -> /admin gate) */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 text-[10px] uppercase tracking-[0.26em] text-cinema-muted/75">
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
          <span className="text-cinema-gold/80">VIT CHENNAI</span>
        </div>
      </motion.div>

      {/* Enormous Edge-to-Edge VITSION Final Frame Wordmark */}
      <div aria-hidden="true" className="relative z-10 w-full overflow-x-clip select-none pt-8 sm:pt-10">
        <span className="block w-full text-center font-editorial-display italic font-black uppercase text-[clamp(3.6rem,21vw,21rem)] leading-[0.94] tracking-[-0.03em] text-cinema-ink px-3 py-[0.04em]">
          VITSION
        </span>
      </div>
    </footer>
  );
};

export default Footer;
