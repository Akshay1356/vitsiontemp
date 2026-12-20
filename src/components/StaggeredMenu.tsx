import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowUpRight, X } from "lucide-react";
import { CINEMA_EASE, DURATION_FAST } from "@/lib/motion";
import { routeLoaders } from "@/lib/routeLoaders";

export interface StaggeredMenuItem {
  label: string;
  ariaLabel: string;
  link: string;
  previewImage?: string;
}

export interface StaggeredMenuSocialItem {
  label: string;
  link: string;
}

export interface StaggeredMenuProps {
  items?: StaggeredMenuItem[];
  socialItems?: StaggeredMenuSocialItem[];
  displaySocials?: boolean;
  logoUrl?: string;
  hideLogo?: boolean;
  onMenuOpen?: () => void;
  onMenuClose?: () => void;
}

/**
 * Universal minimal top bar (VITSION mark left + MENU trigger right) across
 * desktop and mobile, opening a full-viewport 01–07 cinema index with hover image previews.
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
  const [hoveredPreview, setHoveredPreview] = useState<string | null>(
    items[0]?.previewImage || "/Gallery/Screening1.webp"
  );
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
      const activeMatch = items.find((item) =>
        item.link === "/" ? location.pathname === "/" : location.pathname.startsWith(item.link)
      );
      setHoveredPreview(activeMatch?.previewImage || items[0]?.previewImage || "/Gallery/Screening1.webp");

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
  }, [open, closeMenu, items, location.pathname]);

  const handleNavigate = (link: string) => {
    closeMenu();
    navigate(link);
  };

  return (
    <>
      {/* Minimal Universal Top Chrome (no horizontal navbar links) */}
      <header className="fixed top-0 left-0 right-0 z-50 px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between pointer-events-none">
        {!hideLogo ? (
          <button
            type="button"
            onClick={() => handleNavigate("/")}
            aria-label="VITSION Home"
            className="pointer-events-auto inline-flex items-center gap-2.5 py-2 text-left group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cinema-gold"
          >
            <img
              src={logoUrl}
              alt="VITSION"
              className="w-7 h-7 sm:w-8 sm:h-8 object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-250"
              draggable={false}
            />
            <span className="font-editorial-display italic font-black text-lg sm:text-xl tracking-[0.22em] text-cinema-ink uppercase">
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
          aria-controls="vitsion-cinema-menu"
          className="pointer-events-auto inline-flex items-center gap-3 px-4 py-2 bg-cinema-canvas/70 backdrop-blur-sm border border-[var(--border-hairline-strong)] hover:border-cinema-gold text-cinema-ink transition-colors duration-250 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cinema-violet group"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-cinema-gold" aria-hidden="true" />
          <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.28em] uppercase group-hover:text-cinema-gold transition-colors duration-250">
            MENU
          </span>
        </button>
      </header>

      {/* Full-Screen 100dvh Navigation Screen */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="vitsion-cinema-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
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
            {/* Dynamic Hover Background Image Preview */}
            <AnimatePresence mode="wait">
              {hoveredPreview && (
                <motion.div
                  key={hoveredPreview}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.22 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: CINEMA_EASE }}
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                >
                  <img
                    src={hoveredPreview}
                    alt=""
                    className="w-full h-full object-cover object-center scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-cinema-canvas via-cinema-canvas/85 to-cinema-purple/30" />
                  <div className="absolute inset-0 bg-gradient-to-t from-cinema-canvas via-transparent to-cinema-canvas/85" />
                </motion.div>
              )}
            </AnimatePresence>

            <div className="absolute inset-0 film-grain-overlay pointer-events-none opacity-55" />

            {/* Top Bar Inside Overlay */}
            <div className="relative z-10 h-20 px-5 sm:px-8 lg:px-12 flex items-center justify-between border-b border-[var(--border-hairline)] shrink-0">
              <button
                type="button"
                onClick={() => handleNavigate("/")}
                className="inline-flex items-center gap-2.5 text-left"
              >
                <img src={logoUrl} alt="VITSION" className="w-7 h-7 sm:w-8 sm:h-8 object-contain" />
                <span className="font-editorial-display italic font-black text-lg sm:text-xl tracking-[0.22em] text-cinema-ink uppercase">
                  VITSION
                </span>
              </button>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeMenu}
                aria-label="Close navigation menu"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-white/15 hover:border-cinema-violet text-cinema-ink/85 hover:text-cinema-ink transition-colors duration-300 ease-cinema"
              >
                <span className="text-[10px] font-medium tracking-[0.26em] uppercase">CLOSE</span>
                <X className="w-3.5 h-3.5 stroke-[1.5]" />
              </button>
            </div>

            {/* Scoped Viewport-Height Safety Rules for Proportions */}
            <style>{`
              .vitsion-menu-body {
                padding-top: 2rem;
                padding-bottom: 2rem;
              }
              .vitsion-menu-row {
                padding-top: 0.9rem;
                padding-bottom: 0.9rem;
              }
              .vitsion-menu-title {
                font-size: clamp(1.85rem, 3.2vw, 3.65rem);
                line-height: 0.98;
              }
              @media (max-height: 850px) {
                .vitsion-menu-body {
                  padding-top: 1rem;
                  padding-bottom: 1rem;
                }
                .vitsion-menu-row {
                  padding-top: 0.62rem;
                  padding-bottom: 0.62rem;
                }
                .vitsion-menu-title {
                  font-size: clamp(1.65rem, min(3vw, 5dvh), 3.1rem);
                  line-height: 0.98;
                }
              }
              @media (max-height: 680px) {
                .vitsion-menu-body {
                  padding-top: 0.5rem;
                  padding-bottom: 0.5rem;
                }
                .vitsion-menu-row {
                  padding-top: 0.42rem;
                  padding-bottom: 0.42rem;
                }
                .vitsion-menu-title {
                  font-size: clamp(1.35rem, 4.2dvh, 2.2rem);
                }
              }
            `}</style>

            {/* Center Split: Clean Editorial Programme 01–07 Index + Preview Frame (Desktop) */}
            <div className="vitsion-menu-body relative z-10 flex-1 overflow-y-auto px-5 sm:px-8 lg:px-12 flex items-center">
              <div className="w-full max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                <nav aria-label="Full screen navigation" className="lg:col-span-7 lg:max-w-xl w-full">
                  <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                    {items.map((item, idx) => {
                      const isActive =
                        item.link === "/"
                          ? location.pathname === "/"
                          : location.pathname.startsWith(item.link);
                      const loader = routeLoaders[item.link as keyof typeof routeLoaders];

                      return (
                        <motion.li
                          key={item.link}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{
                            duration: DURATION_FAST,
                            delay: 0.04 + idx * 0.035,
                            ease: CINEMA_EASE,
                          }}
                        >
                          <button
                            type="button"
                            onClick={() => handleNavigate(item.link)}
                            onMouseEnter={() => {
                              loader?.().catch(() => {});
                              if (item.previewImage) setHoveredPreview(item.previewImage);
                            }}
                            onFocus={() => {
                              loader?.().catch(() => {});
                              if (item.previewImage) setHoveredPreview(item.previewImage);
                            }}
                            className="vitsion-menu-row w-full px-1 sm:px-2 flex items-center justify-between gap-6 text-left transition-colors duration-300 ease-cinema group focus-visible:outline-none"
                          >
                            <span className="flex items-baseline gap-5 sm:gap-7 min-w-0">
                              <span
                                className={`w-6 text-[0.8rem] sm:text-[0.875rem] font-semibold tracking-[0.22em] tabular-nums shrink-0 transition-colors duration-300 ease-cinema ${
                                  isActive
                                    ? "text-cinema-gold"
                                    : "text-cinema-gold/75 group-hover:text-cinema-gold-warm"
                                }`}
                              >
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                              <span
                                className={`vitsion-menu-title font-editorial-display italic font-bold uppercase tracking-[0.01em] transition-all duration-300 ease-cinema group-hover:translate-x-[5px] ${
                                  isActive
                                    ? "text-cinema-violet"
                                    : "text-cinema-ink/95 group-hover:text-cinema-violet"
                                }`}
                              >
                                {item.label}
                              </span>
                            </span>

                            {isActive && (
                              <span
                                aria-hidden="true"
                                className="w-1.5 h-1.5 rounded-full bg-cinema-violet shrink-0"
                              />
                            )}
                          </button>
                        </motion.li>
                      );
                    })}
                  </ul>
                </nav>

                {/* Desktop Right Live Preview Plate */}
                <div className="hidden lg:flex lg:col-span-5 flex-col gap-4 justify-center">
                  <div className="relative aspect-[4/3] w-full overflow-hidden border border-[var(--border-hairline)] bg-cinema-surface">
                    <AnimatePresence mode="wait">
                      {hoveredPreview && (
                        <motion.img
                          key={hoveredPreview}
                          src={hoveredPreview}
                          alt="Selected scene preview"
                          initial={{ opacity: 0, scale: 1.03 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.35, ease: CINEMA_EASE }}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </AnimatePresence>
                    <div className="absolute inset-0 bg-gradient-to-tr from-cinema-purple/25 via-transparent to-black/40 pointer-events-none" />
                  </div>
                  <div className="flex items-center justify-between text-[10px] font-semibold tracking-[0.28em] uppercase text-cinema-muted">
                    <span className="text-cinema-gold">VIT CHENNAI &bull; FILM COLLECTIVE</span>
                    <Link
                      to="/globus"
                      onClick={closeMenu}
                      className="text-cinema-ink hover:text-cinema-gold inline-flex items-center gap-1 transition-colors"
                    >
                      <span>GLOBUS &apos;26 FESTIVAL</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Social & Festival Bar */}
            <div className="relative z-10 px-5 sm:px-8 lg:px-12 py-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-cinema-muted shrink-0">
              <Link
                to="/globus"
                onClick={closeMenu}
                className="text-cinema-gold hover:text-cinema-ink inline-flex items-center gap-1 transition-colors"
              >
                <span>GLOBUS &apos;26</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>

              {displaySocials && socialItems.length > 0 && (
                <div className="flex flex-wrap items-center gap-5 sm:gap-7">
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
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default StaggeredMenu;
