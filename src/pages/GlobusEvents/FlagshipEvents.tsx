import GlobusEventGrid, { type GlobusEventItem } from "@/components/editorial/GlobusEventGrid";

const events: GlobusEventItem[] = [
  {
    id: 1,
    title: "RETAKE",
    desc: "Relive iconic moments with precision and passion. Bring the screen to life with your performance.",
    date: "25 MAR",
    time: "11:40 AM",
    venue: "Netaji Audi",
    poster: "/Globus/globus_posters/30.png",
    infoImages: ["/Globus/globus_posters/31.png", "/Globus/globus_posters/32.png"],
  },
  {
    id: 2,
    title: "CODEFLIX",
    desc: "Innovate for 24 hours without limits. Build the future of filmmaking from scratch.",
    date: "23 & 24 MAR",
    time: "4:00 PM (24 hrs)",
    venue: "Kasthurba Hall",
    poster: "/Globus/globus_posters/21.png",
    infoImages: ["/Globus/globus_posters/22.png", "/Globus/globus_posters/23.png"],
  },
  {
    id: 3,
    title: "WHAT IF ?",
    desc: "Flip the script and rewrite the rules. Dare to imagine the unexpected and own the stage.",
    date: "25 MAR",
    time: "11:40 AM",
    venue: "AB-1 701",
    poster: "/Globus/globus_posters/24.png",
    infoImages: ["/Globus/globus_posters/25.png", "/Globus/globus_posters/26.png"],
  },
  {
    id: 4,
    title: "MOVIE MINDS",
    desc: "Test your cinematic knowledge under pressure. Only the fastest and sharpest minds will win.",
    date: "25 MAR",
    time: "11:40 AM",
    venue: "AB-1 702",
    poster: "/Globus/globus_posters/27.png",
    infoImages: ["/Globus/globus_posters/28.png", "/Globus/globus_posters/29.png"],
  },
];

const FlagshipEvents = () => {
  return (
    <GlobusEventGrid
      eyebrow="GLOBUS '26 — TRACK 02"
      title="COMPETE"
      subtitle="Where pressure meets passion — flagship on-campus competitions, 24-hour film tech sprints, and live stage events."
      items={events}
      columns={2}
    />
  );
};

export default FlagshipEvents;
