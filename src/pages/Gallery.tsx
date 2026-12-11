import Masonry from "@/components/Masonry";
import EditorialPageHeader from "@/components/editorial/EditorialPageHeader";
import SectionHeader from "@/components/editorial/SectionHeader";
import galleryData from "@/data/gallery.json";

interface GalleryItem {
  id: string;
  img: string;
  height: number;
  url: string;
}

const galleryItems: GalleryItem[] = galleryData.map(
  (item: { img: string; height: number }, index: number) => ({
    ...item,
    id: String(index + 1),
    url: "#",
  })
);

const Gallery = () => {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#0A0A0A] text-[#F2EEE8]">
      <div className="absolute inset-0 film-grain-overlay pointer-events-none opacity-60" />

      <main className="relative z-10 max-w-[1360px] mx-auto px-6 md:px-14 lg:px-20 pt-28 md:pt-36 pb-20">
        <EditorialPageHeader
          eyebrow="CONTACT SHEET &amp; ARCHIVE"
          title="GALLERY"
          subtitle="Behind-the-scenes frames, workshops, screenings, and moments captured across VITSION productions."
        />

        <SectionHeader label="ARCHIVAL STILLS" className="mb-10" />

        <Masonry
          items={galleryItems}
          scaleOnHover={true}
          hoverScale={1.02}
          colorShiftOnHover={false}
        />
      </main>
    </div>
  );
};

export default Gallery;
