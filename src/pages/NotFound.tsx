import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F2EEE8] flex items-center justify-center px-6 relative overflow-hidden">
      <div className="absolute inset-0 film-grain-overlay pointer-events-none opacity-60" />

      <div className="relative z-10 max-w-lg w-full bg-[#141414] border border-[var(--border-hairline)] p-8 sm:p-12 text-center space-y-5">
        <div className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.28em] uppercase text-[#B92A2A]">
          <span>MISSING REEL</span>
        </div>

        <h1 className="font-editorial-display italic font-black text-7xl sm:text-8xl leading-none text-[#F2EEE8]">
          404
        </h1>

        <p className="font-editorial-serif text-xl text-[#F2EEE8]">
          Oops! Page not found
        </p>

        <p className="text-sm text-[#B5AFA6] font-light">
          The frame you&apos;re looking for doesn&apos;t exist in this cut.
        </p>

        <div className="pt-2">
          <Link to="/" className="editorial-btn-primary">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
