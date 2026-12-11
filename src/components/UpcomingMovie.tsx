import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { CINEMA_EASE, DURATION_REVEAL } from "@/lib/motion";
import homeData from "@/data/home.json";

const UpcomingMovie = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const images: string[] = homeData.upcomingMovie.images || [];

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
      className="group relative block w-full max-w-sm bg-[#141414] border border-[var(--border-hairline)] hover:border-[#B92A2A]/75 transition-colors duration-300 ease-cinema overflow-hidden"
    >
      {/* Aspect spacer */}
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

      {/* Editorial Dark Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/35 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300 z-10" />

      {/* Caption Bar */}
      <div className="absolute inset-x-0 bottom-0 p-5 z-20 flex items-end justify-between gap-3">
        <div className="transition-transform duration-300 ease-cinema group-hover:-translate-y-[3px]">
          <span className="inline-block text-[10px] font-semibold tracking-[0.26em] uppercase text-[#B92A2A] mb-1">
            UPCOMING PROJECT
          </span>
          <h3 className="font-editorial-serif text-2xl font-semibold text-[#F2EEE8] leading-tight">
            Coming SOON !!
          </h3>
        </div>
        <ArrowRight className="w-4 h-4 text-[#F2EEE8]/80 group-hover:text-[#B92A2A] group-hover:translate-x-1 transition-all duration-250 ease-cinema shrink-0 mb-1" />
      </div>
    </Link>
  );
};

export default UpcomingMovie;
