import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { CINEMA_EASE, DURATION_REVEAL } from "@/lib/motion";
import { vitsionHomeData } from "@/lib/vitsionData";

const UpcomingMovie = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const images: string[] = vitsionHomeData.upcomingMovie.images || [];

  useEffect(() => {
    if (images.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 10000);
    return () => clearInterval(interval);
  }, [images.length]);

  if (images.length === 0) return null;

  return (
    <Link
      to="/films"
      className="group relative block w-full max-w-md bg-cinema-surface border border-[var(--border-hairline)] hover:border-cinema-violet/75 transition-colors duration-300 ease-cinema overflow-hidden"
    >
      <img
        src={images[0]}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="w-full h-auto opacity-0 pointer-events-none invisible"
      />

      <AnimatePresence mode="wait">
        <motion.img
          key={currentIndex}
          src={images[currentIndex]}
          alt="Upcoming Movie"
          loading="lazy"
          decoding="async"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: DURATION_REVEAL, ease: CINEMA_EASE }}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-450 ease-cinema group-hover:scale-[1.03]"
        />
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-t from-cinema-canvas via-cinema-canvas/35 to-cinema-purple/10 opacity-90 z-10" />

      <div className="absolute inset-x-0 bottom-0 p-6 z-20 flex items-end justify-between gap-4">
        <div className="transition-transform duration-300 ease-cinema group-hover:-translate-y-0.5">
          <span className="inline-block text-[10px] font-semibold tracking-[0.26em] uppercase text-cinema-gold mb-1">
            IN PRODUCTION
          </span>
          <h3 className="font-editorial-serif italic text-2xl sm:text-3xl font-semibold text-cinema-ink leading-tight">
            Coming SOON !!
          </h3>
        </div>
        <ArrowRight className="w-4 h-4 text-cinema-ink/80 group-hover:text-cinema-gold group-hover:translate-x-1 transition-all duration-250 shrink-0 mb-1" />
      </div>
    </Link>
  );
};

export default UpcomingMovie;
