import GlobusEventGrid, { type GlobusEventItem } from "@/components/editorial/GlobusEventGrid";

const events: GlobusEventItem[] = [
  {
    id: 1,
    title: "FRAME BY FRAME",
    desc: "Add your magic (edit) to a given movie. Let every cut, beat, and transition speak your vision.",
    date: "23 MAR",
    time: "12:00 PM",
    venue: "Online",
    poster: "/Globus/globus_posters/1.png",
    infoImages: ["/Globus/globus_posters/2.png", "/Globus/globus_posters/3.png"],
  },
  {
    id: 2,
    title: "SHUTTER SHOWDOWN",
    desc: "Capture a moment that speaks without words. Frame your vision and let your lens tell the story.",
    date: "23 MAR",
    time: "12:00 PM",
    venue: "Online",
    poster: "/Globus/globus_posters/4.png",
    infoImages: ["/Globus/globus_posters/5.png", "/Globus/globus_posters/6.png"],
  },
  {
    id: 3,
    title: "REFRAME",
    desc: "Reimagine a classic with bold creativity. Design a poster that demands a second look.",
    date: "23 MAR",
    time: "12:00 PM",
    venue: "Online",
    poster: "/Globus/globus_posters/7.png",
    infoImages: ["/Globus/globus_posters/8.png", "/Globus/globus_posters/9.png"],
  },
  {
    id: 4,
    title: "THE WRITER'S ROOM",
    desc: "Turn imagination into a gripping screenplay. Create characters and stories that feel real and unforgettable.",
    date: "23 MAR",
    time: "12:00 PM",
    venue: "Online",
    poster: "/Globus/globus_posters/10.png",
    infoImages: ["/Globus/globus_posters/11.png", "/Globus/globus_posters/12.png"],
  },
  {
    id: 5,
    title: "DIALOGUE SHOWCASE",
    desc: "Write conversations that spark emotion and tension. Make every line powerful, natural, and memorable.",
    date: "23 MAR",
    time: "12:00 PM",
    venue: "Online",
    poster: "/Globus/globus_posters/13.png",
    infoImages: ["/Globus/globus_posters/14.png", "/Globus/globus_posters/15.png"],
  },
  {
    id: 6,
    title: "FINAL CUT",
    desc: "Tell a powerful story in just a few minutes. Make every frame count.",
    date: "26 MAR",
    time: "10:00 AM",
    venue: "Netaji Audi",
    poster: "/Globus/globus_posters/16.png",
    infoImages: [
      "/Globus/globus_posters/17.png",
      "/Globus/globus_posters/18.png",
      "/Globus/globus_posters/19.png",
      "/Globus/globus_posters/20.png",
    ],
  },
];

const OnlineEvents = () => {
  return (
    <GlobusEventGrid
      eyebrow="GLOBUS '26 — TRACK 01"
      title="CREATE"
      subtitle="Where ideas go live — online creative showcases, editing challenges, screenwriting rooms, and Final Cut screenings."
      items={events}
      columns={3}
    />
  );
};

export default OnlineEvents;
