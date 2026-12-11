import { useState } from "react";
import { motion } from "framer-motion";
import { Film } from "lucide-react";
import EditorialPageHeader from "@/components/editorial/EditorialPageHeader";
import SectionHeader from "@/components/editorial/SectionHeader";
import { RevealSection } from "@/components/editorial/MotionPrimitives";
import {
  CINEMA_EASE,
  DURATION_REVEAL,
  VIEWPORT_ONCE,
} from "@/lib/motion";

interface TeamMember {
  id: number;
  name: string;
  role: string;
  initial: string;
  favoriteFilm: string;
  image: string;
}

const facultyCoordinator: TeamMember = {
  id: 0,
  name: "Vineeth Radhakrishnan",
  role: "Faculty Coordinator",
  initial: "V",
  favoriteFilm: "Manichitratazhu",
  image: "/teams/IMG_20250521_114651 - Vineeth Radhakrishnan.webp",
};

const teamMembers: TeamMember[] = [
  {
    id: 5,
    name: "Srivathsan",
    role: "Secretary",
    initial: "S",
    favoriteFilm: "Meiyazhagan",
    image: "/teams/Srivathsan.webp",
  },
  {
    id: 4,
    name: "Mohana Ramanan",
    role: "Vice Chairperson",
    initial: "M",
    favoriteFilm: "Ante Sundaraniki",
    image: "/teams/Mohana_Ramanan_D.webp",
  },
  {
    id: 3,
    name: "Gurusreeram",
    role: "Chairperson",
    initial: "G",
    favoriteFilm: "Vinnaithaandi Varuvaayaa",
    image: "/teams/Guru_sreeram.webp",
  },
  {
    id: 2,
    name: "Rashmi",
    role: "Vice Chairperson",
    initial: "R",
    favoriteFilm: "Hi Nanna",
    image: "/teams/rashmi.webp",
  },
  {
    id: 1,
    name: "Thanmayya Vinod",
    role: "Joint Secretary",
    initial: "T",
    favoriteFilm: "Black Swan",
    image: "/teams/Thanmayya_Vinod.webp",
  },
];

function TeamPortraitCard({
  member,
  isActive,
  onToggle,
  index,
}: {
  member: TeamMember;
  isActive: boolean;
  onToggle: () => void;
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: DURATION_REVEAL,
        delay: Math.min(index * 0.08, 0.24),
        ease: CINEMA_EASE,
      }}
      onClick={onToggle}
      className="group cursor-pointer flex flex-col"
    >
      {/* Portrait Frame */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#141414] border border-[var(--border-hairline)] group-hover:border-[#B92A2A]/75 transition-colors duration-300 ease-cinema">
        {member.image ? (
          <img
            src={member.image}
            alt={member.name}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-top transition-transform duration-450 ease-cinema group-hover:scale-[1.025] grayscale-[15%] group-hover:grayscale-0"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="font-editorial-serif text-5xl text-[#F2EEE8]">
              {member.initial}
            </span>
          </div>
        )}

        {/* Favorite Film Overlay on Hover / Tap */}
        {member.favoriteFilm && (
          <div
            className={`absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/90 to-transparent transition-opacity duration-250 ease-cinema ${
              isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
            }`}
          >
            <div className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.22em] text-[#B92A2A]">
              <Film className="w-3 h-3" />
              <span>FAVORITE FILM</span>
            </div>
            <p className="font-editorial-serif italic text-sm text-[#F2EEE8] mt-0.5 leading-snug">
              {member.favoriteFilm}
            </p>
          </div>
        )}
      </div>

      {/* Name & Role */}
      <div className="pt-4 space-y-1">
        <h3 className="font-editorial-serif text-xl font-semibold text-[#F2EEE8] leading-snug transition-transform duration-300 ease-cinema group-hover:-translate-y-[2px]">
          {member.name}
        </h3>
        <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#B92A2A]">
          {member.role}
        </p>
      </div>
    </motion.article>
  );
}

export default function Team() {
  const [activeId, setActiveId] = useState<number | null>(null);

  return (
    <div className="relative w-full min-h-screen bg-[#0A0A0A] text-[#F2EEE8] overflow-x-hidden">
      <div className="absolute inset-0 film-grain-overlay pointer-events-none opacity-60" />

      <div className="relative z-10 max-w-[1360px] mx-auto px-6 md:px-14 lg:px-20 pt-28 md:pt-36 pb-24">
        <EditorialPageHeader
          eyebrow="CLUB LEADERSHIP"
          title="TEAM"
          subtitle="The dedicated members leading our club's creative journey."
        />

        {/* Faculty Coordinator */}
        <section className="mb-20">
          <SectionHeader label="FACULTY COORDINATOR" className="mb-10" />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-4 lg:col-span-3">
              <TeamPortraitCard
                member={facultyCoordinator}
                isActive={activeId === facultyCoordinator.id}
                onToggle={() =>
                  setActiveId(activeId === facultyCoordinator.id ? null : facultyCoordinator.id)
                }
                index={0}
              />
            </div>

            <RevealSection
              delay={0.08}
              className="md:col-span-8 lg:col-span-6 space-y-3 border-l border-[var(--border-hairline)] pl-6 md:pl-8"
            >
              <span className="text-[10px] font-semibold tracking-[0.26em] uppercase text-[#B92A2A]">
                MENTORSHIP &amp; GUIDANCE
              </span>
              <p className="font-editorial-serif italic text-2xl sm:text-3xl text-[#F2EEE8] leading-snug">
                Guiding student filmmakers from script to campus premiere.
              </p>
              <p className="text-sm text-[#B5AFA6] font-light leading-relaxed">
                Favorite Film:{" "}
                <span className="text-[#F2EEE8] italic font-editorial-serif">
                  {facultyCoordinator.favoriteFilm}
                </span>
              </p>
            </RevealSection>
          </div>
        </section>

        {/* Core Committee */}
        <section>
          <SectionHeader label="CORE COMMITTEE" className="mb-10" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {teamMembers.map((member, idx) => (
              <TeamPortraitCard
                key={member.id}
                member={member}
                isActive={activeId === member.id}
                onToggle={() => setActiveId(activeId === member.id ? null : member.id)}
                index={idx}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
