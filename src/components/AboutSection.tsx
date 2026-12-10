import React, { useState } from "react";
import { ArrowRight, ChevronUp } from "lucide-react";

const AboutSection = () => {
    const [expanded, setExpanded] = useState(false);

    return (
        <section
            id="about"
            className="relative w-full bg-[#111010] border-y border-white/10 overflow-hidden"
        >
            {/* Subtle dark paper/film grain texture */}
            <div className="absolute inset-0 film-grain-overlay pointer-events-none opacity-80" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/50 pointer-events-none" />

            <div className="relative z-10 max-w-[1360px] mx-auto px-6 md:px-14 lg:px-20 py-14 md:py-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
                    {/* Left: Tilted Taped Clapperboard */}
                    <div className="lg:col-span-4 flex justify-center lg:justify-start">
                        <div className="relative w-64 sm:w-72 -rotate-6 transition-transform duration-500 hover:-rotate-3 select-none">
                            {/* Masking tape corners */}
                            <span className="paper-tape absolute -top-2.5 -left-4 w-14 h-5 -rotate-12 z-20" />
                            <span className="paper-tape absolute -bottom-2.5 -right-3 w-14 h-5 -rotate-12 z-20" />

                            <div className="relative bg-[#d9d4cb] text-[#141312] rounded-sm shadow-[0_22px_45px_rgba(0,0,0,0.75)] overflow-hidden border border-black/30">
                                {/* Top angled clapper stick */}
                                <div className="h-7 bg-[#171615] border-b-2 border-[#0a0a0a] relative overflow-hidden flex items-center">
                                    <div
                                        className="w-full h-full opacity-90"
                                        style={{
                                            backgroundImage:
                                                "repeating-linear-gradient(125deg, #e5e0d7 0px, #e5e0d7 14px, #171615 14px, #171615 28px)",
                                        }}
                                    />
                                </div>
                                {/* Lower stationary stick */}
                                <div className="h-5 bg-[#1b1a18] border-b border-black/40 relative overflow-hidden">
                                    <div
                                        className="w-full h-full opacity-90"
                                        style={{
                                            backgroundImage:
                                                "repeating-linear-gradient(55deg, #e5e0d7 0px, #e5e0d7 14px, #171615 14px, #171615 28px)",
                                        }}
                                    />
                                </div>

                                {/* Slate body */}
                                <div className="px-4 py-3 space-y-2.5">
                                    <div className="border-b-2 border-[#1b1a18] pb-1.5 text-center">
                                        <span className="font-editorial-display text-2xl font-black tracking-[0.18em] text-[#141312] uppercase">
                                            VITSION
                                        </span>
                                    </div>
                                    <div className="grid grid-cols-3 divide-x-2 divide-[#1b1a18] text-center pt-0.5">
                                        <div className="px-1">
                                            <div className="text-[9px] font-bold tracking-[0.18em] uppercase text-[#403d39]">
                                                SCENE
                                            </div>
                                            <div className="font-editorial-serif text-lg font-bold leading-tight">
                                                1
                                            </div>
                                        </div>
                                        <div className="px-1">
                                            <div className="text-[9px] font-bold tracking-[0.18em] uppercase text-[#403d39]">
                                                TAKE
                                            </div>
                                            <div className="font-editorial-serif text-lg font-bold leading-tight">
                                                1
                                            </div>
                                        </div>
                                        <div className="px-1">
                                            <div className="text-[9px] font-bold tracking-[0.18em] uppercase text-[#403d39]">
                                                ROLL
                                            </div>
                                            <div className="font-editorial-serif text-lg font-bold leading-tight">
                                                A
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Center: Editorial Heading */}
                    <div className="lg:col-span-4 space-y-3 text-left">
                        <div className="flex items-center gap-2.5">
                            <span className="w-5 h-[2px] bg-[#d92b2b]" />
                            <span className="text-[11px] font-semibold tracking-[0.26em] uppercase text-white/75">
                                ABOUT US
                            </span>
                        </div>
                        <h2 className="font-editorial-serif text-3xl sm:text-4xl font-semibold text-white leading-[1.18] tracking-tight">
                            More Than a Club
                            <br />
                            A <span className="italic text-[#d92b2b] font-medium">Creative</span> Collective.
                        </h2>
                    </div>

                    {/* Right: Existing VITSION Copy + Expand CTA */}
                    <div className="lg:col-span-4 space-y-5 text-left">
                        <p className="text-sm leading-relaxed text-[#cfcac3] font-light">
                            VITSION Movie Makers Club is the official filmmaking and visual storytelling community of VIT Chennai.
                            The club brings together passionate students interested in cinema, short films, screenwriting, direction,
                            cinematography, editing, and production.
                        </p>

                        <button
                            type="button"
                            onClick={() => setExpanded((prev) => !prev)}
                            aria-expanded={expanded}
                            className="inline-flex items-center gap-3 px-5 py-2.5 border border-white/30 bg-black/30 hover:border-[#d92b2b] hover:bg-[#d92b2b]/10 text-white text-[11px] font-semibold uppercase tracking-[0.22em] transition-all duration-200"
                        >
                            <span>{expanded ? "SHOW LESS" : "KNOW MORE"}</span>
                            {expanded ? (
                                <ChevronUp className="w-3.5 h-3.5 text-white/80" />
                            ) : (
                                <ArrowRight className="w-3.5 h-3.5 text-white/80" />
                            )}
                        </button>
                    </div>
                </div>

                {/* Expandable Full Club & VIT Chennai Details (preserves all existing AboutSection content & logos) */}
                {expanded && (
                    <div className="mt-12 pt-10 border-t border-white/10 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                        <div className="flex items-start gap-5">
                            <img
                                src="/vitsion white.webp"
                                alt="Vitsion Logo"
                                width={80}
                                height={80}
                                loading="lazy"
                                decoding="async"
                                className="w-16 h-16 md:w-20 md:h-20 object-contain opacity-90 shrink-0"
                            />
                            <div className="space-y-2">
                                <h3 className="text-lg font-bold tracking-[0.2em] text-[#d92b2b] uppercase">
                                    VITSION
                                </h3>
                                <p className="text-sm text-[#cfcac3] leading-relaxed font-light">
                                    VITSION serves as a creative platform where ideas turn into stories and stories into films through
                                    hands-on projects, workshops, collaborations, and screenings. The club aims to nurture talent,
                                    encourage original storytelling, and build a strong filmmaking culture on campus.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-5">
                            <img
                                src="/Home/VIT15 White Logo.webp"
                                alt="VIT Chennai Logo"
                                loading="lazy"
                                decoding="async"
                                className="w-24 md:w-32 object-contain opacity-90 shrink-0 mt-1"
                            />
                            <div className="space-y-2">
                                <h3 className="text-lg font-bold tracking-[0.2em] text-[#d92b2b] uppercase">
                                    VIT CHENNAI
                                </h3>
                                <p className="text-sm text-[#cfcac3] leading-relaxed font-light">
                                    For over 15 years, VIT Chennai has built a strong record of academic excellence, offering students the
                                    freedom to tailor their education through the Fully Flexible Credit System (FFCS). Supported by
                                    state-of-the-art infrastructure and a vibrant student community, VIT Chennai continues to promote
                                    holistic development and high academic standards.
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default AboutSection;
