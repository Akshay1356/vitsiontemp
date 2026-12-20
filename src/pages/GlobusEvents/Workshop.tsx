import GlobusEventGrid, { type GlobusEventItem } from "@/components/editorial/GlobusEventGrid";

const workshops: GlobusEventItem[] = [
  {
    id: 1,
    title: "SCRIPT WRITING WORKSHOP",
    desc: "Learn the subtle art of Script Writing in this workshop with industry experts from Kollywood Cine Industry.",
    date: "25 MAR",
    time: "2:00 PM",
    venue: "Netaji Audi",
    poster: "/Globus/globus_posters/33.png",
    infoImages: ["/Globus/globus_posters/34.png", "/Globus/globus_posters/35.png"],
  },
  {
    id: 2,
    title: "ART OF DIRECTION WORKSHOP",
    desc: "Learn the subtle art of Film Direction in this workshop with industry experts from Kollywood Cine Industry.",
    date: "27 MAR",
    time: "9:00 AM",
    venue: "Netaji Audi",
    poster: "/Globus/globus_posters/36.png",
    infoImages: ["/Globus/globus_posters/37.png", "/Globus/globus_posters/38.png"],
  },
];

const Workshop = () => {
  return (
    <GlobusEventGrid
      eyebrow="GLOBUS '26 — TRACK 03"
      title="CONQUER"
      subtitle="Prime time masterclasses — hands-on script writing and film direction workshops with Kollywood industry experts."
      items={workshops}
      columns={2}
    />
  );
};

export default Workshop;
