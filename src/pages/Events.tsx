import FlowingMenu from "@/components/FlowingMenu";
import EventAnnouncement from "@/components/EventAnnouncement";
import EditorialPageHeader from "@/components/editorial/EditorialPageHeader";
import SectionHeader from "@/components/editorial/SectionHeader";
import { RevealSection } from "@/components/editorial/MotionPrimitives";

const Events = () => {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#0A0A0A] text-[#F2EEE8]">
      <div className="absolute inset-0 film-grain-overlay pointer-events-none opacity-60" />

      <div className="relative z-10 w-full max-w-[1360px] mx-auto px-6 md:px-14 lg:px-20 pt-28 md:pt-36 pb-24">
        <EditorialPageHeader
          eyebrow="CLUB CALENDAR & ARCHIVES"
          title="OUR EVENTS"
          subtitle="From flagship campus film festivals to hands-on camera, editing, and colour grading workshops."
        />

        {/* Upcoming Spotlight */}
        <section className="mb-20">
          <SectionHeader
            label="UPCOMING SPOTLIGHT"
            action={{ label: "EXPLORE GLOBUS", to: "/globus" }}
            className="mb-8"
          />
          <RevealSection>
            <EventAnnouncement />
          </RevealSection>
        </section>

        {/* Season Archives */}
        <section>
          <SectionHeader
            label="SEASON ARCHIVES — SELECT TO OPEN"
            action={{ label: "VIEW 2025-26 EVENTS", to: "/events/2025-26" }}
            className="mb-8"
          />
          <RevealSection delay={0.06}>
            <FlowingMenu
              items={[
                {
                  link: "/events/2025-26",
                  text: "2025-26",
                  image: "/Events/Shortfilm.webp",
                },
              ]}
            />
          </RevealSection>
        </section>
      </div>
    </div>
  );
};

export default Events;
