import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-cinema-canvas text-cinema-ink flex items-center justify-center px-6 relative overflow-hidden">
      <div className="fixed inset-0 film-grain-overlay pointer-events-none opacity-45" />

      <div className="relative z-10 max-w-xl w-full text-center space-y-6">
        <span className="inline-block text-[10px] font-semibold tracking-[0.3em] uppercase text-cinema-gold">
          SCENE MISSING
        </span>

        <h1 className="font-editorial-display italic font-black text-[clamp(5.5rem,18vw,11rem)] leading-[0.82] text-cinema-ink">
          404
        </h1>

        <div className="w-12 h-[1.5px] bg-cinema-violet mx-auto" />

        <p className="font-editorial-serif italic text-2xl text-cinema-ink">
          Oops! Page not found
        </p>

        <p className="text-sm text-cinema-muted font-light">
          The frame you&apos;re looking for doesn&apos;t exist in this cut.
        </p>

        <div className="pt-4">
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
