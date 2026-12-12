import EditorialPageHeader from "@/components/editorial/EditorialPageHeader";
import SectionHeader from "@/components/editorial/SectionHeader";
import CrewPortraitSpread from "@/components/editorial/CrewPortraitSpread";
import JoinCtaBand from "@/components/editorial/JoinCtaBand";
import { RevealSection } from "@/components/editorial/MotionPrimitives";
import { coreTeamMembers, facultyCoordinator } from "@/lib/vitsionData";

export default function Team() {
  return (
    <div className="relative w-full min-h-screen bg-cinema-canvas text-cinema-ink overflow-x-hidden">
      <div className="fixed inset-0 film-grain-overlay pointer-events-none z-50 opacity-45" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-14 lg:px-20 pt-28 md:pt-36 pb-20 space-y-28">
        <EditorialPageHeader
          eyebrow="CLUB LEADERSHIP"
          title="TEAM"
          subtitle="The dedicated members leading our club's creative journey."
          metaRight={`${coreTeamMembers.length + 1} CREDITED LEADS`}
        />

        {/* 01: FACULTY MENTORSHIP MONOGRAPH */}
        <section className="space-y-12">
          <SectionHeader index="01 /" label="FACULTY COORDINATOR" title="MENTORSHIP" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <RevealSection className="lg:col-span-5">
              <div className="aspect-[3/4] max-w-md w-full overflow-hidden bg-cinema-surface border-b border-cinema-violet/45 group">
                <img
                  src={facultyCoordinator.image}
                  alt={facultyCoordinator.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top grayscale-[15%] group-hover:grayscale-0 transition-transform duration-450 ease-cinema group-hover:scale-[1.025]"
                />
              </div>
            </RevealSection>

            <RevealSection delay={0.1} className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <span className="text-[10px] font-semibold tracking-[0.28em] uppercase text-cinema-gold">
                  {facultyCoordinator.role}
                </span>
                <h2 className="font-editorial-display italic font-black uppercase text-4xl sm:text-6xl leading-[0.88] text-cinema-ink">
                  {facultyCoordinator.name}
                </h2>
              </div>

              <div className="h-px bg-[var(--border-hairline)] max-w-md" />

              <p className="font-editorial-serif italic text-2xl sm:text-3xl text-cinema-ink/90 leading-snug max-w-xl">
                Guiding student filmmakers from script to campus premiere.
              </p>

              <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-cinema-muted">
                Favorite Film:{" "}
                <span className="font-editorial-serif italic normal-case tracking-normal text-base text-cinema-gold ml-1">
                  {facultyCoordinator.favoriteFilm}
                </span>
              </p>
            </RevealSection>
          </div>
        </section>

        {/* 02: CORE COMMITTEE */}
        <section className="space-y-12">
          <SectionHeader index="02 /" label="EXECUTIVE BOARD" title="CORE COMMITTEE" />

          <CrewPortraitSpread members={coreTeamMembers} emphasizeFirst showFavoriteFilm />
        </section>
      </div>

      <JoinCtaBand />
    </div>
  );
}
