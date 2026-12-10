
import Masonry from "@/components/Masonry";
import galleryData from "@/data/gallery.json";

interface GalleryItem {
    id: string;
    img: string;
    height: number;
    url: string;
}

const galleryItems: GalleryItem[] = galleryData.map((item: { img: string; height: number }, index: number) => ({
    ...item,
    id: String(index + 1),
    url: "#",
}));

const Gallery = () => {

    return (
        <div className="relative min-h-screen w-full overflow-x-hidden bg-black">

            <main className="relative z-10 pt-24 px-4 container mx-auto flex flex-col items-center w-full">
                <h1 className="text-4xl md:text-6xl font-black tracking-widest text-white mb-8 text-center uppercase">
                    GALLERY
                </h1>

                <div className="w-full h-full px-2 md:px-0">
                    <Masonry
                        items={galleryItems}
                        ease="power3.out"
                        duration={0.5}
                        stagger={0.04}
                        animateFrom="fade"
                        scaleOnHover={true}
                        blurToFocus={false}
                        colorShiftOnHover={false}
                    />
                </div>
            </main>
        </div>
    );
};

export default Gallery;
