import EditorialPageHeader from "@/components/editorial/EditorialPageHeader";
import SectionHeader from "@/components/editorial/SectionHeader";
import EditorialGalleryWall from "@/components/editorial/EditorialGalleryWall";
import { vitsionGalleryStills } from "@/lib/vitsionData";

const Gallery = () => {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-cinema-canvas text-cinema-ink">
      <div className="fixed inset-0 film-grain-overlay pointer-events-none z-50 opacity-45" />

      <main className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-14 lg:px-20 pt-28 md:pt-36 pb-24 space-y-14">
        <EditorialPageHeader
          eyebrow="CONTACT SHEET & ARCHIVE"
          title="GALLERY"
          subtitle="Behind-the-scenes frames, workshops, screenings, and moments captured across VITSION productions."
          metaRight={`${vitsionGalleryStills.length} ARCHIVAL STILLS`}
        />

        <SectionHeader index="01 /" label="CURATED CONTACT SHEET" />

        <EditorialGalleryWall stills={vitsionGalleryStills} variant="full" />
      </main>
    </div>
  );
};

export default Gallery;
