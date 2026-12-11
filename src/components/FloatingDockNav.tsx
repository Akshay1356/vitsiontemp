import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Youtube, Instagram, Linkedin, Clapperboard } from 'lucide-react';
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
    { label: "Globus", path: "/globus", matchPaths: ["/globus", "/online-events", "/main-events", "/workshop"] },
    { label: "Events", path: "/events", matchPaths: ["/events"] },
    { label: "Films", path: "/films" },
    { label: "Gallery", path: "/gallery" },
    { label: "Team", path: "/team" },
    { label: "Contact", path: "/contact" },
];

const socialLinks = [
    { label: "YouTube", href: "https://www.youtube.com/@VITSIONMovieMakers", icon: Youtube },
    { label: "Instagram", href: "https://www.instagram.com/vitsionmoviemakers", icon: Instagram },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/vitsionmoviemakersclub/", icon: Linkedin },
    { label: "Letterboxd", href: "https://letterboxd.com/vitsion/", icon: Clapperboard },
];

const FloatingDockNav = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 hidden md:block border-b transition-colors duration-300 ease-cinema",
                scrolled
                    ? "bg-[#0A0A0A]/92 backdrop-blur-md border-[var(--border-hairline)]"
                    : "bg-transparent border-transparent"
            )}
        >
            <div className="max-w-[1440px] mx-auto px-10 lg:px-16 h-[74px] flex items-center justify-between">
                {/* Left: Brand */}
                <button
                    type="button"
                    onClick={() => navigate('/')}
                    className="flex items-center gap-3 text-left group"
                >
                    <img
                        src="/vitsion%20white.webp"
                        alt="Vitsion Logo"
                        className="w-9 h-9 object-contain opacity-95 group-hover:opacity-100 transition-opacity duration-250"
                    />
                    <div className="flex flex-col leading-none">
                        <span className="text-sm font-extrabold tracking-[0.24em] text-[#F2EEE8] uppercase">
                            VITSION
                        </span>
                        <span className="text-[9px] font-medium tracking-[0.28em] text-[#B5AFA6] uppercase mt-1">
                            VIT CHENNAI
                        </span>
                    </div>
                </button>

                {/* Center: Editorial Navigation */}
                <nav className="flex items-center gap-6 lg:gap-8" aria-label="Primary navigation">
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
                                    "relative py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors duration-250 group",
                                    isActive
                                        ? "text-[#F2EEE8]"
                                        : "text-[#B5AFA6] hover:text-[#F2EEE8]"
                                )}
                            >
                                {link.label}
                                <span
                                    className={cn(
                                        "absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#B92A2A] transition-opacity duration-250",
                                        isActive ? "opacity-100" : "opacity-0 group-hover:opacity-60"
                                    )}
                                />
                            </button>
                        );
                    })}
                </nav>

                {/* Right: Social Icons */}
                <div className="flex items-center gap-2">
                    {socialLinks.map(({ label, href, icon: Icon }) => (
                        <a
                            key={label}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={label}
                            title={label}
                            className="w-7 h-7 border border-[var(--border-hairline-strong)] bg-[#141414]/80 flex items-center justify-center text-[#B5AFA6] hover:text-[#F2EEE8] hover:border-[#B92A2A] hover:bg-[#B92A2A]/15 transition-colors duration-250"
                        >
                            <Icon className="w-3.5 h-3.5" />
                        </a>
                    ))}
                </div>
            </div>
        </header>
    );
};

export default FloatingDockNav;
