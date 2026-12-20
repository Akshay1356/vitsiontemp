import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { CINEMA_EASE, DURATION_SECTION, VIEWPORT_ONCE } from "@/lib/motion";
import Footer from "./Footer";

const GlobusFooter = () => {
  const navigate = useNavigate();

  const links = [
    { name: "Festival Hub", path: "/globus" },
    { name: "01 Create", path: "/online-events" },
    { name: "02 Compete", path: "/main-events" },
    { name: "03 Conquer", path: "/workshop" },
  ];

  return (
    <div className="w-full relative z-10 mt-auto flex flex-col bg-cinema-canvas">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: DURATION_SECTION, ease: CINEMA_EASE }}
        className="w-full border-t border-[var(--border-hairline)] bg-cinema-surface/80"
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-14 lg:px-20 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => {
                navigate("/globus");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="inline-flex items-center gap-3 group"
            >
              <span className="w-5 h-[1.5px] bg-cinema-gold" />
              <span className="font-editorial-display italic font-black text-3xl tracking-[0.14em] text-cinema-ink uppercase group-hover:text-cinema-gold transition-colors duration-250">
                GLOBUS &apos;26
              </span>
            </button>
            <p className="text-cinema-muted text-xs sm:text-sm leading-relaxed max-w-lg font-light">
              A global platform for innovation, collaboration, workshops, events, and networking — powered by VITSION.
            </p>
          </div>

          <ul className="flex flex-wrap items-center gap-6 sm:gap-8">
            {links.map((link) => (
              <li key={link.name}>
                <button
                  type="button"
                  onClick={() => {
                    navigate(link.path);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="text-cinema-muted hover:text-cinema-ink text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors duration-250 border-b border-transparent hover:border-cinema-gold pb-1"
                >
                  {link.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>

      <Footer />
    </div>
  );
};

export default GlobusFooter;
