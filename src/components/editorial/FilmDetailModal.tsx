import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Play, X } from "lucide-react";
import { CINEMA_EASE, DURATION_FAST } from "@/lib/motion";

export interface EditorialFilm {
  title: string;
  desc: string;
  poster: string;
  director: string;
  link: string;
  banner?: string;
  year?: string;
  certificate?: string;
  duration?: string;
  language?: string;
  genre?: string;
  tags?: string[];
}

interface FilmDetailModalProps {
  film: EditorialFilm | null;
  onClose: () => void;
  showAllFilmsLink?: boolean;
}

const FilmDetailModal = ({
  film,
  onClose,
  showAllFilmsLink = false,
}: FilmDetailModalProps) => {
  useEffect(() => {
    if (!film) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [film, onClose]);

  const openFilmUrl = (rawLink: string) => {
    const raw = rawLink.trim();
    const url = /^https?:\/\//i.test(raw) ? raw : `https://${raw.replace(/^\/+/, "")}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <AnimatePresence>
      {film && (
        <motion.div
          key="film-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: DURATION_FAST, ease: CINEMA_EASE }}
          className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={film.title}
        >
          <motion.div
            key={film.title}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: DURATION_FAST, ease: CINEMA_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl bg-cinema-surface border border-[var(--border-hairline-strong)] overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2 max-h-[90vh]"
          >
            {/* Poster */}
            <div className="bg-cinema-canvas flex items-center justify-center border-b md:border-b-0 md:border-r border-[var(--border-hairline)] max-h-[45vh] md:max-h-[85vh]">
              <img
                src={film.poster}
                alt={film.title}
                className="w-full h-full object-contain max-h-[45vh] md:max-h-[85vh]"
              />
            </div>

            {/* Details */}
            <div className="p-6 md:p-10 flex flex-col justify-center gap-5 overflow-y-auto">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.26em] uppercase text-cinema-gold mb-1.5">
                  SHORT FILM
                </p>
                <h3 className="font-editorial-serif text-2xl md:text-3xl font-semibold text-cinema-ink leading-tight">
                  {film.title}
                </h3>
                <p className="text-xs uppercase tracking-[0.2em] text-cinema-muted mt-2">
                  Director: {film.director.trim()}
                </p>
              </div>

              <div className="h-px bg-[var(--border-hairline)]" />

              <p className="text-sm text-cinema-ink/85 leading-relaxed font-light">
                {film.desc}
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => openFilmUrl(film.link)}
                  className="editorial-btn-primary"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Watch Now</span>
                </button>

                {showAllFilmsLink && (
                  <Link to="/films" onClick={onClose} className="editorial-btn-outline">
                    <span>All Films</span>
                  </Link>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-3 right-3 p-2 bg-cinema-canvas/85 hover:bg-cinema-purple hover:border-cinema-violet text-cinema-ink border border-[var(--border-hairline-strong)] transition-colors duration-250"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default FilmDetailModal;
