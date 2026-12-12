import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { routeLoaders } from "@/lib/routeLoaders";

const prefetchedRoutes = new Set<string>();
function prefetchRoute(path: string) {
  if (prefetchedRoutes.has(path)) return;
  const loader = routeLoaders[path as keyof typeof routeLoaders];
  if (loader) {
    prefetchedRoutes.add(path);
    loader().catch(() => prefetchedRoutes.delete(path));
  }
}

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Our Work", path: "/films", matchPaths: ["/films"] },
  { label: "Events", path: "/events", matchPaths: ["/events", "/globus", "/online-events", "/main-events", "/workshop"] },
  { label: "Gallery", path: "/gallery" },
  { label: "Team", path: "/team" },
];

/**
 * Editorial desktop top navigation: minimal translucent strip over hero that shifts
 * to dark obsidian with subtle hairline rule on scroll.
 */
const FloatingDockNav = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 hidden md:block border-b transition-colors duration-300 ease-cinema",
        scrolled
          ? "bg-cinema-canvas/94 backdrop-blur-md border-[var(--border-hairline)]"
          : "bg-gradient-to-b from-cinema-canvas/75 via-cinema-canvas/30 to-transparent border-transparent"
      )}
    >
      <div className="max-w-[1440px] mx-auto px-10 lg:px-16 h-[76px] flex items-center justify-between gap-8">
        {/* Left: VITSION Wordmark */}
        <button
          type="button"
          onClick={() => navigate("/")}
          className="flex items-center gap-3 text-left group shrink-0"
        >
          <img
            src="/vitsion%20white.webp"
            alt="Vitsion Logo"
            className="w-8 h-8 object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-250"
          />
          <span className="font-editorial-display italic font-black text-xl tracking-[0.18em] text-cinema-ink uppercase">
            VITSION
          </span>
        </button>

        {/* Center-Right Editorial Links */}
        <nav className="flex items-center gap-7 lg:gap-10" aria-label="Primary navigation">
          {navLinks.map((link) => {
            const isActive =
              link.path === "/"
                ? location.pathname === "/"
                : link.matchPaths
                  ? link.matchPaths.some((p) => location.pathname.startsWith(p))
                  : location.pathname.startsWith(link.path);

            return (
              <button
                key={link.label}
                type="button"
                onClick={() => navigate(link.path)}
                onMouseEnter={() => prefetchRoute(link.path)}
                onFocus={() => prefetchRoute(link.path)}
                className={cn(
                  "relative py-1.5 text-[11px] font-medium uppercase tracking-[0.22em] transition-colors duration-250 group",
                  isActive ? "text-cinema-ink" : "text-cinema-muted hover:text-cinema-ink"
                )}
              >
                <span>{link.label}</span>
                <span
                  className={cn(
                    "absolute left-0 right-0 -bottom-0.5 h-[1.5px] transition-all duration-300 ease-cinema origin-left",
                    isActive
                      ? "scale-x-100 bg-cinema-gold"
                      : "scale-x-0 bg-cinema-violet group-hover:scale-x-100"
                  )}
                />
              </button>
            );
          })}
        </nav>

        {/* Final Action: Join / Contact */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={() => navigate("/contact")}
            onMouseEnter={() => prefetchRoute("/contact")}
            className={cn(
              "px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.24em] border transition-colors duration-250 ease-cinema",
              location.pathname === "/contact"
                ? "bg-cinema-gold border-cinema-gold text-cinema-canvas"
                : "border-cinema-gold/75 text-cinema-ink hover:bg-cinema-gold hover:border-cinema-gold hover:text-cinema-canvas"
            )}
          >
            Join / Contact
          </button>
        </div>
      </div>
    </header>
  );
};

export default FloatingDockNav;
