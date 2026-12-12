import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import { X, ArrowUpRight } from "lucide-react";
import { CINEMA_EASE, DURATION_FAST } from "@/lib/motion";
import { routeLoaders } from "@/lib/routeLoaders";

export interface StaggeredMenuItem {
  label: string;
  ariaLabel: string;
  link: string;
}

export interface StaggeredMenuSocialItem {
  label: string;
  link: string;
}

export interface StaggeredMenuProps {
  position?: "left" | "right";
  colors?: string[];
  items?: StaggeredMenuItem[];
  socialItems?: StaggeredMenuSocialItem[];
  displaySocials?: boolean;
  displayItemNumbering?: boolean;
  className?: string;
  logoUrl?: string;
  menuButtonColor?: string;
  openMenuButtonColor?: string;
  accentColor?: string;
  changeMenuColorOnOpen?: boolean;
  isFixed?: boolean;
  hideLogo?: boolean;
  onMenuOpen?: () => void;
  onMenuClose?: () => void;
}

/**
 * Full-screen mobile cinema navigation overlay using large numbered editorial links,
 * subtle oversized VITSION lettering in the background, and restrained gold/purple accents.
 */
export const StaggeredMenu: React.FC<StaggeredMenuProps> = ({
  items = [],
  socialItems = [],
  displaySocials = true,
  logoUrl = "/vitsion white.webp",
  hideLogo = false,
  onMenuOpen,
  onMenuClose,
}) => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const triggerBtnRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  const closeMenu = useCallback(() => {
    setOpen(false);
    onMenuClose?.();
  }, [onMenuClose]);

  const toggleMenu = () => {
    setOpen((prev) => {
      const next = !prev;
      if (next) onMenuOpen?.();
      else onMenuClose?.();
      return next;
    });
  };

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") closeMenu();
      };
      window.addEventListener("keydown", onKeyDown);
      const timer = window.setTimeout(() => closeBtnRef.current?.focus(), 60);

      return () => {
        window.clearTimeout(timer);
        window.removeEventListener("keydown", onKeyDown);
        document.body.style.overflow = prevOverflow;
      };
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerBtnRef.current?.focus();
    }
  }, [open, closeMenu]);

  const handleNavigate = (link: string) => {
    closeMenu();
    navigate(link);
  };

  return (
    <>
      {/* Minimal Fixed Mobile Top Bar */}
      <header className="fixed top-0 left-0 right-0 z-50 h-16 px-5 flex items-center justify-between bg-cinema-canvas/90 backdrop-blur-md border-b border-[var(--border-hairline)]">
        {!hideLogo ? (
          <button
            type="button"
            onClick={() => handleNavigate("/")}
            aria-label="VITSION Home"
            className="flex items-center gap-2.5 text-left"
          >
            <img
              src={logoUrl}
              alt="VITSION"
              className="w-7 h-7 object-contain"
              draggable={false}
            />
            <span className="font-editorial-display italic font-black text-lg tracking-[0.2em] text-cinema-ink uppercase">
              VITSION
            </span>
          </button>
        ) : (
          <div />
        )}

        <button
          ref={triggerBtnRef}
          type="button"
          onClick={toggleMenu}
          aria-label="Open navigation menu"
          aria-expanded={open}
          aria-controls="vitsion-mobile-menu"
          className="inline-flex items-center gap-3 py-2 px-1 text-cinema-ink hover:text-cinema-gold transition-colors duration-250 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cinema-violet"
        >
          <span className="text-[10px] font-semibold tracking-[0.28em] uppercase text-cinema-gold">
            INDEX
          </span>
          <span className="flex flex-col gap-[5px] w-6" aria-hidden="true">
            <span className="block h-[1.5px] w-full bg-cinema-ink" />
            <span className="block h-[1.5px] w-4 bg-cinema-violet ml-auto" />
          </span>
        </button>
      </header>

      {/* Full-Screen 100dvh Cinema Navigation Screen */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="vitsion-mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: CINEMA_EASE }}
            className="fixed inset-0 z-[100] w-screen h-[100dvh] bg-cinema-canvas text-cinema-ink flex flex-col overflow-hidden"
            style={{
              paddingTop: "env(safe-area-inset-top)",
              paddingBottom: "env(safe-area-inset-bottom)",
            }}
          >
            <div className="absolute inset-0 film-grain-overlay pointer-events-none opacity-60" />

            {/* Subtle Oversized Background Lettering */}
            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute inset-x-0 bottom-12 flex justify-center overflow-hidden"
            >
              <span className="font-editorial-display italic font-black uppercase text-[30vw] leading-[0.8] tracking-[-0.04em] text-cinema-purple/[0.08]">
                VITSION
              </span>
            </div>

            {/* Header Row */}
            <div className="relative z-10 h-16 px-5 flex items-center justify-between border-b border-[var(--border-hairline)] shrink-0">
              <button
                type="button"
                onClick={() => handleNavigate("/")}
                className="flex items-center gap-2.5 text-left"
              >
                <img src={logoUrl} alt="VITSION" className="w-7 h-7 object-contain" />
                <span className="font-editorial-display italic font-black text-lg tracking-[0.2em] text-cinema-ink uppercase">
                  VITSION
                </span>
              </button>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeMenu}
                aria-label="Close navigation menu"
                className="w-10 h-10 flex items-center justify-center text-cinema-ink hover:text-cinema-violet transition-colors duration-250 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cinema-violet"
              >
                <X className="w-5 h-5 stroke-[1.5]" />
              </button>
            </div>

            {/* Main Vertical Numbered Menu */}
            <nav
              aria-label="Mobile site navigation"
              className="relative z-10 flex-1 overflow-y-auto px-6 py-7 flex flex-col justify-center"
            >
              <ul className="divide-y divide-[var(--border-hairline)]">
                {items.map((item, idx) => {
                  const isActive =
                    item.link === "/"
                      ? location.pathname === "/"
                      : location.pathname.startsWith(item.link);
                  const loader = routeLoaders[item.link as keyof typeof routeLoaders];

                  return (
                    <motion.li
                      key={item.link}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{
                        duration: DURATION_FAST,
                        delay: 0.05 + idx * 0.045,
                        ease: CINEMA_EASE,
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => handleNavigate(item.link)}
                        onFocus={() => loader?.().catch(() => {})}
                        className="w-full py-3.5 flex items-baseline justify-between gap-4 text-left group focus-visible:outline-none focus-visible:text-cinema-violet"
                      >
                        <span className="flex items-baseline gap-4 min-w-0">
                          <span className="text-[11px] font-semibold tracking-[0.22em] text-cinema-gold tabular-nums shrink-0">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span
                            className={`font-editorial-display italic font-black uppercase text-[1.95rem] leading-none tracking-[-0.01em] transition-colors duration-250 ${
                              isActive
                                ? "text-cinema-violet"
                                : "text-cinema-ink group-hover:text-cinema-violet"
                            }`}
                          >
                            {item.label}
                          </span>
                        </span>

                        {isActive && (
                          <span className="w-5 h-[1.5px] bg-cinema-violet shrink-0 self-center" />
                        )}
                      </button>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            {/* Bottom CTA & Social Row */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.25, ease: CINEMA_EASE }}
              className="relative z-10 px-6 pb-7 pt-4 border-t border-[var(--border-hairline)] space-y-5 shrink-0"
            >
              <button
                type="button"
                onClick={() => handleNavigate("/contact")}
                className="editorial-btn-primary w-full justify-between"
              >
                <span>Join / Get In Touch</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              {displaySocials && socialItems.length > 0 && (
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-cinema-muted">
                  {socialItems.map((social) => (
                    <a
                      key={social.label}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-cinema-gold transition-colors duration-250"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default StaggeredMenu;
