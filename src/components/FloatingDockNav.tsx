import React from 'react';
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

const FloatingDockNav = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const navLinks = [
        { label: "Home", path: "/" },
        { label: "Globus", path: "/globus" },
        { label: "Events", path: "/events" },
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

    if (location.pathname === "/") {
        return (
            <header className="fixed top-0 left-0 right-0 z-50 hidden md:block bg-gradient-to-b from-black/90 via-black/60 to-transparent backdrop-blur-[2px]">
                <div className="max-w-[1440px] mx-auto px-10 lg:px-16 h-[76px] flex items-center justify-between">
                    {/* Left: Brand */}
                    <button
                        type="button"
                        onClick={() => navigate('/')}
                        className="flex items-center gap-3 text-left group"
                    >
                        <img
                            src="/vitsion%20white.webp"
                            alt="Vitsion Logo"
                            className="w-10 h-10 object-contain opacity-95 group-hover:opacity-100 transition-opacity"
                        />
                        <div className="flex flex-col leading-none">
                            <span className="text-base font-extrabold tracking-[0.22em] text-white uppercase">
                                VITSION
                            </span>
                            <span className="text-[9px] font-medium tracking-[0.28em] text-white/60 uppercase mt-1">
                                VIT CHENNAI
                            </span>
                        </div>
                    </button>

                    {/* Center: Clean Editorial Nav */}
                    <nav className="flex items-center gap-7 lg:gap-9" aria-label="Primary navigation">
                        {navLinks.map((link) => {
                            const isActive = location.pathname === link.path;
                            return (
                                <button
                                    key={link.label}
                                    type="button"
                                    onClick={() => navigate(link.path)}
                                    onMouseEnter={() => prefetchRoute(link.path)}
                                    onFocus={() => prefetchRoute(link.path)}
                                    className={cn(
                                        "relative py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors duration-200",
                                        isActive
                                            ? "text-white"
                                            : "text-white/65 hover:text-white"
                                    )}
                                >
                                    {link.label}
                                    {isActive && (
                                        <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#d92b2b]" />
                                    )}
                                </button>
                            );
                        })}
                    </nav>

                    {/* Right: Social Icons */}
                    <div className="flex items-center gap-2.5">
                        {socialLinks.map(({ label, href, icon: Icon }) => (
                            <a
                                key={label}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={label}
                                title={label}
                                className="w-7 h-7 rounded-[4px] border border-white/25 bg-white/[0.03] flex items-center justify-center text-white/80 hover:text-white hover:border-[#d92b2b] hover:bg-[#d92b2b]/15 transition-all duration-200"
                            >
                                <Icon className="w-3.5 h-3.5" />
                            </a>
                        ))}
                    </div>
                </div>
            </header>
        );
    }

    return (
        <div className="fixed top-0 left-0 w-full h-[60px] md:h-[80px] z-50 hidden md:flex items-center px-4 md:px-8 pointer-events-none">

            {/* Left: LOGO */}
            <div
                className="flex items-center gap-3 cursor-pointer pointer-events-auto mr-auto"
                onClick={() => navigate('/')}
            >
                <img
                    src="/vitsion%20white.webp"
                    alt="Logo"
                    className="object-contain w-12 h-12 md:w-14 md:h-14"
                />
                <span className="hidden md:block text-xl font-bold tracking-widest text-white">
                    VITSION
                </span>
            </div>

            {/* Center: NAVIGATION PILL */}
            <div
                className={cn(
                    "flex items-center overflow-x-auto no-scrollbar pointer-events-auto mx-auto shrink",
                    "bg-[#0f0f0f] border border-white/5 rounded-full px-2 py-1 md:py-1.5 shadow-[0_0_20px_rgba(0,0,0,0.5)] gap-0.5 md:gap-1"
                )}
            >
                {navLinks.map((link) => {
                    const isActive = location.pathname === link.path;
                    return (
                        <button
                            key={link.label}
                            onClick={() => navigate(link.path)}
                            onMouseEnter={() => prefetchRoute(link.path)}
                            onFocus={() => prefetchRoute(link.path)}
                            className={cn(
                                "rounded-full font-bold uppercase tracking-wider whitespace-nowrap",
                                "transition-all duration-200 shrink-0",
                                "px-3 py-1.5 md:px-5 md:py-1.5",
                                "text-[10px] md:text-sm",
                                isActive
                                    ? "text-white underline underline-offset-4 decoration-white/60"
                                    : "text-gray-400 active:text-white md:hover:text-white"
                            )}
                        >
                            {link.label}
                        </button>
                    );
                })}
            </div>

            {/* Right spacer to permanently mirror left logo space and keep dynamic pill universally centered */}
            <div className="hidden md:block w-8 md:w-[140px] shrink-0 ml-auto"></div>

        </div>
    );
};

export default FloatingDockNav;
