import React, { useCallback, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Instagram, Youtube, Facebook, Twitter, Clapperboard, Linkedin, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { CINEMA_EASE } from "@/lib/motion";
import { routeLoaders } from "@/lib/routeLoaders";
import "./StaggeredMenu.css";

interface MenuItem {
  label: string;
  ariaLabel?: string;
  link: string;
}

interface SocialItem {
  label: string;
  link: string;
}

interface StaggeredMenuProps {
  position?: "left" | "right";
  colors?: string[];
  items?: MenuItem[];
  socialItems?: SocialItem[];
  displaySocials?: boolean;
  displayItemNumbering?: boolean;
  className?: string;
  logoUrl?: string;
  hideLogo?: boolean;
  menuButtonColor?: string;
  openMenuButtonColor?: string;
  accentColor?: string;
  changeMenuColorOnOpen?: boolean;
  isFixed?: boolean;
  closeOnClickAway?: boolean;
  onMenuOpen?: () => void;
  onMenuClose?: () => void;
}

const prefetchedRoutes = new Set<string>();
function prefetchRoute(path: string) {
  if (prefetchedRoutes.has(path)) return;
  const loader = routeLoaders[path as keyof typeof routeLoaders];
  if (loader) {
    prefetchedRoutes.add(path);
    loader().catch(() => prefetchedRoutes.delete(path));
  }
}

function getSocialIcon(label: string) {
  switch (label.toLowerCase()) {
    case "instagram":
      return Instagram;
    case "facebook":
      return Facebook;
    case "youtube":
      return Youtube;
    case "twitter":
    case "x":
      return Twitter;
    case "letterbox":
    case "letterboxd":
      return Clapperboard;
    case "linkedin":
    case "linked in":
      return Linkedin;
    default:
      return null;
  }
}

function isRouteActive(pathname: string, link: string) {
  if (link === "/") return pathname === "/";
  if (link === "/globus") {
    return ["/globus", "/online-events", "/main-events", "/workshop"].some((p) =>
      pathname.startsWith(p)
    );
  }
  return pathname.startsWith(link);
}

export const StaggeredMenu: React.FC<StaggeredMenuProps> = ({
  items = [],
  socialItems = [],
  displaySocials = true,
  className = "",
  logoUrl = "/vitsion white.webp",
  hideLogo = false,
  onMenuOpen,
  onMenuClose,
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = useCallback(
    (restoreFocus = false) => {
      setOpen((prev) => {
        if (!prev) return prev;
        onMenuClose?.();
        return false;
      });
      if (restoreFocus) {
        window.setTimeout(() => toggleBtnRef.current?.focus(), 20);
      }
    },
    [onMenuClose]
  );

  const openMenu = useCallback(() => {
    setOpen(true);
    onMenuOpen?.();
  }, [onMenuOpen]);

  // Close menu if route changes externally
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // Lock body scroll & manage Escape + focus trap while open
  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 40);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeMenu(true);
        return;
      }

      if (e.key === "Tab" && overlayRef.current) {
        const focusable = Array.from(
          overlayRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, closeMenu]);

  const handleNavigate = (link: string) => {
    if (link.startsWith("#")) {
      closeMenu();
      return;
    }
    navigate(link);
    closeMenu();
  };

  return (
    <div className={cn("md:hidden", className)}>
      {/* Fixed Mobile Header Bar */}
      <header
        aria-label="Mobile navigation header"
        className={cn(
          "pointer-events-auto fixed top-0 left-0 right-0 z-50 h-[74px] px-5 flex items-center justify-between border-b transition-colors duration-300 ease-cinema pt-[env(safe-area-inset-top)]",
          scrolled
            ? "bg-[#0A0A0A]/92 backdrop-blur-md border-[var(--border-hairline)]"
            : "bg-transparent border-transparent"
        )}
      >
        <button
          type="button"
          onClick={() => {
            if (!hideLogo) navigate("/");
          }}
          aria-label="VITSION Home"
          className={cn(
            "flex items-center gap-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B92A2A]",
            hideLogo && "pointer-events-none opacity-0"
          )}
        >
          <img
            src={logoUrl || "/vitsion white.webp"}
            alt="Vitsion Logo"
            className="w-8 h-8 object-contain"
            draggable={false}
          />
          <div className="flex flex-col leading-none">
            <span className="text-sm font-extrabold tracking-[0.24em] text-[#F2EEE8] uppercase">
              VITSION
            </span>
            <span className="text-[8px] font-medium tracking-[0.26em] text-[#B5AFA6] uppercase mt-1">
              VIT CHENNAI
            </span>
          </div>
        </button>

        {/* Minimal Custom Hamburger Button */}
        <button
          ref={toggleBtnRef}
          type="button"
          onClick={openMenu}
          aria-label="Open navigation menu"
          aria-expanded={open}
          aria-controls="mobile-nav-overlay"
          className="group p-2 -mr-2 text-[#F2EEE8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B92A2A]"
        >
          <span className="flex flex-col items-end justify-center gap-[6px] w-6 h-5">
            <span className="block w-6 h-[1.5px] bg-[#F2EEE8] transition-colors duration-250 group-hover:bg-[#B92A2A]" />
            <span className="block w-4 h-[1.5px] bg-[#F2EEE8] transition-all duration-250 group-hover:w-6 group-hover:bg-[#B92A2A]" />
          </span>
        </button>
      </header>

      {/* Full-Screen Editorial Mobile Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav-overlay"
            ref={overlayRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.3, ease: CINEMA_EASE } }}
            transition={{ duration: 0.4, ease: CINEMA_EASE }}
            className="pointer-events-auto fixed inset-0 z-[1000] w-full h-[100dvh] bg-[#0A0A0A] text-[#F2EEE8] flex flex-col overflow-y-auto overflow-x-hidden pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]"
          >
            {/* Subtle film grain texture matching the website */}
            <div className="absolute inset-0 film-grain-overlay pointer-events-none opacity-55" />

            {/* Top Row: Aligned with Navbar Spacing */}
            <div className="relative z-10 h-[74px] px-5 flex items-center justify-between border-b border-[var(--border-hairline)] shrink-0">
              <button
                type="button"
                onClick={() => handleNavigate("/")}
                aria-label="VITSION Home"
                className="flex items-center gap-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B92A2A]"
              >
                <img
                  src={logoUrl || "/vitsion white.webp"}
                  alt="Vitsion Logo"
                  className="w-8 h-8 object-contain"
                  draggable={false}
                />
                <div className="flex flex-col leading-none">
                  <span className="text-sm font-extrabold tracking-[0.24em] text-[#F2EEE8] uppercase">
                    VITSION
                  </span>
                  <span className="text-[8px] font-medium tracking-[0.26em] text-[#B5AFA6] uppercase mt-1">
                    VIT CHENNAI
                  </span>
                </div>
              </button>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => closeMenu(true)}
                aria-label="Close navigation menu"
                className="p-2 -mr-2 text-[#F2EEE8] hover:text-[#B92A2A] transition-colors duration-250 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B92A2A]"
              >
                <X className="w-6 h-6 stroke-[1.5]" />
              </button>
            </div>

            {/* Vertical Navigation Links */}
            <nav
              aria-label="Mobile primary navigation"
              className="relative z-10 flex-1 flex flex-col justify-center px-6 py-6"
            >
              <ul className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                {items.map((item, idx) => {
                  const active = isRouteActive(location.pathname, item.link);
                  return (
                    <motion.li
                      key={item.link}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{
                        duration: 0.45,
                        delay: Math.min(idx * 0.06, 0.36),
                        ease: CINEMA_EASE,
                      }}
                    >
                      <a
                        href={item.link}
                        aria-label={item.ariaLabel || item.label}
                        aria-current={active ? "page" : undefined}
                        onMouseEnter={() => prefetchRoute(item.link)}
                        onFocus={() => prefetchRoute(item.link)}
                        onClick={(e) => {
                          if (item.link.startsWith("#")) return;
                          e.preventDefault();
                          handleNavigate(item.link);
                        }}
                        className={cn(
                          "group flex items-center justify-between py-3.5 transition-colors duration-250 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B92A2A]",
                          active ? "text-[#F2EEE8]" : "text-[#B5AFA6] hover:text-[#F2EEE8]"
                        )}
                      >
                        <span className="flex items-center gap-3.5">
                          <span
                            aria-hidden="true"
                            className={cn(
                              "h-[2px] transition-all duration-250",
                              active
                                ? "w-5 bg-[#B92A2A]"
                                : "w-0 bg-[#B92A2A] group-hover:w-3"
                            )}
                          />
                          <span className="font-editorial-display italic font-black uppercase text-3xl sm:text-4xl tracking-[0.06em] leading-none">
                            {item.label}
                          </span>
                        </span>

                        {active && (
                          <span className="text-[9px] font-semibold tracking-[0.26em] uppercase text-[#B92A2A]">
                            CURRENT
                          </span>
                        )}
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            {/* Bottom Section: Socials */}
            {displaySocials && socialItems.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, delay: 0.28, ease: CINEMA_EASE }}
                className="relative z-10 px-6 py-6 border-t border-[var(--border-hairline)] shrink-0"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <ul className="flex flex-wrap items-center gap-x-5 gap-y-3" role="list">
                    {socialItems.map((s) => {
                      const Icon = getSocialIcon(s.label);
                      return (
                        <li key={s.label}>
                          <a
                            href={s.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B5AFA6] hover:text-[#F2EEE8] transition-colors duration-250 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B92A2A]"
                          >
                            {Icon && <Icon className="w-3.5 h-3.5 text-[#B92A2A]" />}
                            <span>{s.label}</span>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default StaggeredMenu;
