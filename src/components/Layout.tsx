import React, { lazy, Suspense, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Footer from "./Footer";
import FloatingDockNav from "./FloatingDockNav";
import { vitsionBrand } from "@/lib/vitsionData";

const StaggeredMenu = lazy(() => import("./StaggeredMenu"));

interface LayoutProps {
  children: React.ReactNode;
}

const menuItems = [
  { label: "Home", ariaLabel: "Go to home page", link: "/" },
  { label: "About", ariaLabel: "About VITSION", link: "/about" },
  { label: "Our Work", ariaLabel: "View our films", link: "/films" },
  { label: "Events", ariaLabel: "View our events", link: "/events" },
  { label: "Globus", ariaLabel: "Globus festival", link: "/globus" },
  { label: "Gallery", ariaLabel: "Browse gallery", link: "/gallery" },
  { label: "Team", ariaLabel: "Meet the team", link: "/team" },
  { label: "Contact", ariaLabel: "Get in touch", link: "/contact" },
];

const socialItems = vitsionBrand.socials.map((s) => ({
  label: s.label,
  link: s.href,
}));

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(max-width: 767px)").matches : false
  );

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Paths where GlobusFooter or standalone layout renders instead of main Footer
  const hideFooterPaths = ["/admin", "/globus", "/workshop", "/main-events", "/online-events"];
  const shouldHideFooter = hideFooterPaths.some((path) => location.pathname.startsWith(path));

  return (
    <div className="flex flex-col min-h-screen bg-cinema-canvas text-cinema-ink">
      {!isMobile && <FloatingDockNav />}

      {isMobile && (
        <div style={{ position: "fixed", inset: 0, zIndex: 999, pointerEvents: "none" }}>
          <div style={{ pointerEvents: "auto" }}>
            <Suspense fallback={null}>
              <StaggeredMenu
                items={menuItems}
                socialItems={socialItems}
                displaySocials={true}
                logoUrl="/vitsion white.webp"
              />
            </Suspense>
          </div>
        </div>
      )}

      <main className="flex-grow">{children}</main>
      {!shouldHideFooter && <Footer />}
    </div>
  );
};

export default Layout;
