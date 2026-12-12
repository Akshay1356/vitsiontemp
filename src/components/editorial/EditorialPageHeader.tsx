import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { CINEMA_EASE, DURATION_REVEAL } from "@/lib/motion";

interface EditorialPageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  showBack?: boolean;
  backTo?: string;
  metaRight?: string;
  className?: string;
}

/**
 * Film-magazine cover header with high-contrast scale between muted-gold index eyebrow,
 * oversized condensed title, and right-aligned editorial intro copy.
 */
const EditorialPageHeader = ({
  eyebrow,
  title,
  subtitle,
  showBack = false,
  backTo,
  metaRight,
  className,
}: EditorialPageHeaderProps) => {
  const navigate = useNavigate();

  const handleBack = () => {
    if (backTo) {
      navigate(backTo);
    } else {
      navigate(-1);
    }
  };

  return (
    <header
      className={cn(
        "pb-12 mb-16 border-b border-[var(--border-hairline)]",
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-4">
          {showBack && (
            <button
              type="button"
              onClick={handleBack}
              aria-label="Go back"
              className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-cinema-muted hover:text-cinema-gold transition-colors duration-250 group"
            >
              <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-250 group-hover:-translate-x-1" />
              <span>Back</span>
            </button>
          )}
          <div className="flex items-center gap-2.5">
            <span className="w-6 h-[1.5px] bg-cinema-violet" />
            <span className="text-[11px] font-semibold tracking-[0.3em] uppercase text-cinema-gold">
              {eyebrow}
            </span>
          </div>
        </div>

        {metaRight && (
          <span className="text-[10px] font-semibold tracking-[0.26em] uppercase text-cinema-muted">
            {metaRight}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DURATION_REVEAL, ease: CINEMA_EASE }}
          className="lg:col-span-8"
        >
          <h1 className="font-editorial-display italic font-black uppercase text-[clamp(3.6rem,9.5vw,7.4rem)] leading-[0.84] tracking-[-0.025em] text-cinema-ink">
            {title}
          </h1>
        </motion.div>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: DURATION_REVEAL, delay: 0.1, ease: CINEMA_EASE }}
            className="lg:col-span-4 text-sm text-cinema-muted font-light leading-relaxed lg:pb-1.5"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </header>
  );
};

export default EditorialPageHeader;
