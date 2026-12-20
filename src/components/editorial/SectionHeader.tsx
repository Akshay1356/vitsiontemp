import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { CINEMA_EASE, DURATION_REVEAL, VIEWPORT_ONCE } from "@/lib/motion";

interface SectionHeaderProps {
  index?: string;
  label: string;
  title?: string;
  action?: {
    label: string;
    to: string;
  };
  className?: string;
}

const SectionHeader = ({ index, label, title, action, className }: SectionHeaderProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: DURATION_REVEAL, ease: CINEMA_EASE }}
      className={cn(
        "flex flex-col md:flex-row md:items-end justify-between gap-5 pb-6 border-b border-[var(--border-hairline)]",
        className
      )}
    >
      <div className="space-y-2.5">
        <div className="flex items-center gap-2.5">
          {index && (
            <span className="text-[10px] font-semibold tracking-[0.26em] text-cinema-gold">
              {index}
            </span>
          )}
          <span className="w-5 h-[1.5px] bg-cinema-violet" />
          <h2 className="text-[11px] font-semibold tracking-[0.28em] uppercase text-cinema-gold">
            {label}
          </h2>
        </div>

        {title && (
          <p className="font-editorial-display italic font-black uppercase text-3xl sm:text-4xl lg:text-5xl leading-[0.9] text-cinema-ink">
            {title}
          </p>
        )}
      </div>

      {action && (
        <Link
          to={action.to}
          className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] uppercase text-cinema-muted hover:text-cinema-ink transition-colors duration-250 group shrink-0"
        >
          <span>{action.label}</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-250 text-cinema-muted group-hover:text-cinema-gold" />
        </Link>
      )}
    </motion.div>
  );
};

export default SectionHeader;
