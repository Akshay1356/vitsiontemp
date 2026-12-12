import EditorialPageHeader from "@/components/editorial/EditorialPageHeader";
import SectionHeader from "@/components/editorial/SectionHeader";
import CrewPortraitSpread from "@/components/editorial/CrewPortraitSpread";
import JoinCtaBand from "@/components/editorial/JoinCtaBand";
import { coreTeamMembers, facultyCoordinator } from "@/lib/vitsionData";

export default function Team() {
  const allCrew = [facultyCoordinator, ...coreTeamMembers];

  return (
    <div className="relative w-full min-h-screen bg-cinema-canvas text-cinema-ink overflow-x-hidden">
      <div className="fixed inset-0 film-grain-overlay pointer-events-none z-50 opacity-45" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-14 lg:px-20 pt-28 md:pt-36 pb-20 space-y-24">
        <EditorialPageHeader
          eyebrow="CLUB LEADERSHIP & CREDITS"
          title="THE CREW"
          subtitle="The dedicated members leading our club's creative journey."
          metaRight={`${allCrew.length} CREDITED LEADS`}
        />

        <section className="space-y-14">
          <SectionHeader
            index="01 /"
            label="FILM CREDIT SEQUENCE"
            title="HOVER TO INSPECT PORTRAIT"
          />

          <CrewPortraitSpread members={allCrew} showFavoriteFilm />
        </section>
      </div>

      <JoinCtaBand />
    </div>
  );
}
