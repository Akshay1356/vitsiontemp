import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import EventAnnouncement from "@/components/EventAnnouncement";
import EditorialPageHeader from "@/components/editorial/EditorialPageHeader";
import SectionHeader from "@/components/editorial/SectionHeader";
import EventProgrammeList from "@/components/editorial/EventProgrammeList";
import { RevealSection } from "@/components/editorial/MotionPrimitives";
import { vitsionEvents } from "@/lib/vitsionData";

const Events = () => {
  const featuredSeasonEvents = [...vitsionEvents]
    .sort((a, b) => (b.date || "").localeCompare(a.date || ""))
    .slice(0, 6);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-cinema-canvas text-cinema-ink">
      <div className="fixed inset-0 film-grain-overlay pointer-events-none z-50 opacity-45" />

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-14 lg:px-20 pt-28 md:pt-36 pb-24 space-y-24">
        <EditorialPageHeader
          eyebrow="CLUB PROGRAMME & ARCHIVE"
          title="OUR EVENTS"
          subtitle="From flagship campus film festivals to hands-on camera, editing, and colour grading workshops."
          metaRight={`${vitsionEvents.length} SESSIONS LOGGED`}
        />

        {/* 01: UPCOMING / FLAGSHIP FESTIVAL */}
        <section className="space-y-10">
          <SectionHeader
            index="01 /"
            label="UPCOMING FLAGSHIP"
            title="GLOBUS '26 FESTIVAL"
            action={{ label: "OPEN FESTIVAL HUB", to: "/globus" }}
          />
          <RevealSection>
            <EventAnnouncement />
          </RevealSection>
        </section>

        {/* 02: PAST EVENTS PROGRAMME */}
        <section className="space-y-10">
          <SectionHeader
            index="02 /"
            label="PAST SESSIONS"
            title="2025–26 PROGRAMME"
            action={{ label: `ALL ${vitsionEvents.length} EVENTS`, to: "/events/2025-26" }}
          />

          <EventProgrammeList events={featuredSeasonEvents} />

          <div className="pt-4 flex justify-end">
            <Link to="/events/2025-26" className="editorial-btn-primary group">
              <span>VIEW COMPLETE 2025–26 ARCHIVE</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-250" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Events;
