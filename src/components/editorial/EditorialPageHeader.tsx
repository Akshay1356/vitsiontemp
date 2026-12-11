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
  className?: string;
}

const EditorialPageHeader = ({
  eyebrow,
  title,
  subtitle,
  showBack = false,
  backTo,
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
        "pb-10 mb-12 border-b border-[var(--border-hairline)]",
        className
      )}
    >
      <div className="flex items-start gap-4 sm:gap-6">
        {showBack && (
          <button
            type="button"
            onClick={handleBack}
            aria-label="Go back"
            className="mt-1 w-10 h-10 border border-[var(--border-hairline-strong)] bg-[#141414] hover:border-[#B92A2A] hover:bg-[#B92A2A]/15 flex items-center justify-center text-[#F2EEE8] transition-colors duration-250 shrink-0 group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform duration-250 group-hover:-translate-x-0.5" />
          </button>
        )}

        <div className="space-y-3 min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DURATION_REVEAL, ease: CINEMA_EASE }}
            className="space-y-3"
          >
            <div className="flex items-center gap-2.5">
              <span className="w-5 h-[2px] bg-[#B92A2A]" />
              <span className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#B5AFA6]">
                {eyebrow}
              </span>
            </div>

            <h1 className="font-editorial-display italic font-black uppercase text-[clamp(2.8rem,7vw,5.2rem)] leading-[0.9] tracking-[-0.015em] text-[#F2EEE8]">
              {title}
            </h1>
          </motion.div>

          {subtitle && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: DURATION_REVEAL, delay: 0.08, ease: CINEMA_EASE }}
              className="text-sm sm:text-base text-[#B5AFA6] font-light leading-relaxed max-w-2xl pt-1"
            >
              {subtitle}
            </motion.p>
          )}
        </div>
      </div>
    </header>
  );
};

export default EditorialPageHeader;
