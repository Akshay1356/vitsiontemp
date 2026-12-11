import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { CINEMA_EASE, DURATION_REVEAL, VIEWPORT_ONCE } from "@/lib/motion";

interface SectionHeaderProps {
  label: string;
  action?: {
    label: string;
    to: string;
  };
  className?: string;
}

const SectionHeader = ({ label, action, className }: SectionHeaderProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: DURATION_REVEAL, ease: CINEMA_EASE }}
      className={cn(
        "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-[var(--border-hairline)]",
        className
      )}
    >
      <div className="flex items-center gap-2.5">
        <span className="w-5 h-[2px] bg-[#B92A2A]" />
        <h2 className="text-xs font-semibold tracking-[0.26em] uppercase text-[#F2EEE8]/90">
          {label}
        </h2>
      </div>

      {action && (
        <Link
          to={action.to}
          className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] uppercase text-[#B5AFA6] hover:text-[#F2EEE8] transition-colors duration-250 group"
        >
          <span>{action.label}</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-250 text-[#B5AFA6] group-hover:text-[#B92A2A]" />
        </Link>
      )}
    </motion.div>
  );
};

export default SectionHeader;
