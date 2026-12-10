import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import { X } from 'lucide-react';
import './Masonry.css';

interface MasonryProps {
    items: { id: string; img: string; height: number; url?: string }[];
    ease?: string;
    duration?: number;
    stagger?: number;
    animateFrom?: string;
    scaleOnHover?: boolean;
    hoverScale?: number;
    blurToFocus?: boolean;
    colorShiftOnHover?: boolean;
}

const Masonry = ({
    items,
    scaleOnHover = true,
    hoverScale = 1.06,
    colorShiftOnHover = false
}: MasonryProps) => {
    const [selectedItem, setSelectedItem] = useState<{ id: string; img: string } | null>(null);

    useEffect(() => {
        if (!selectedItem) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setSelectedItem(null);
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [selectedItem]);

    return (
        <>
            <div
                className="masonry-grid pb-16"
                style={{ '--hover-scale': hoverScale } as CSSProperties}
            >
                {items.map((item) => (
                    <div
                        key={item.id}
                        className={`masonry-item ${scaleOnHover ? 'masonry-item--zoom' : ''}`}
                        onClick={() => setSelectedItem(item)}
                    >
                        <div className="masonry-clipper">
                            <img
                                src={item.img}
                                alt=""
                                loading="lazy"
                                decoding="async"
                                className="masonry-img"
                            />
                            {colorShiftOnHover && <div className="masonry-color-overlay" />}
                        </div>
                    </div>
                ))}
            </div>

            {selectedItem && (
                <div
                    className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 backdrop-blur-sm cursor-zoom-out p-4"
                    onClick={() => setSelectedItem(null)}
                >
                    <button
                        type="button"
                        onClick={() => setSelectedItem(null)}
                        aria-label="Close image preview"
                        className="absolute top-4 right-4 p-2 rounded-full bg-black/60 hover:bg-black text-white border border-white/15 transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                    <div className="relative max-w-[90vw] max-h-[90vh]">
                        <img
                            src={selectedItem.img}
                            alt="Selected"
                            decoding="async"
                            className="w-full h-full object-contain max-h-[85vh] rounded-lg shadow-2xl"
                        />
                    </div>
                </div>
            )}
        </>
    );
};

export default Masonry;
