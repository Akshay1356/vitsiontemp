import React, { lazy, Suspense } from "react";
import { useLocation } from "react-router-dom";
import Footer from "./Footer";
import { vitsionBrand } from "@/lib/vitsionData";

const StaggeredMenu = lazy(() => import("./StaggeredMenu"));

interface LayoutProps {
  children: React.ReactNode;
}

const menuItems = [
  {
    label: "Home",
    ariaLabel: "Go to home page",
    link: "/",
    previewImage: "/Gallery/Screening1.webp",
  },
  {
    label: "About",
    ariaLabel: "About VITSION",
    link: "/about",
    previewImage: "/Gallery/Curtain1.webp",
  },
  {
    label: "Our Work",
    ariaLabel: "View our films",
    link: "/films",
    previewImage: "/uploads/file-1767253094787-802762435.webp",
  },
  {
    label: "Events",
    ariaLabel: "View our events",
    link: "/events",
    previewImage: "/Events 2k25-26/Camera Handling Workshop .webp",
  },
  {
    label: "Gallery",
    ariaLabel: "Browse gallery",
    link: "/gallery",
    previewImage: "/Gallery/workshop1.webp",
  },
  {
    label: "Team",
    ariaLabel: "Meet the team",
    link: "/team",
    previewImage: "/teams/Guru_sreeram.webp",
  },
  {
    label: "Contact",
    ariaLabel: "Get in touch",
    link: "/contact",
    previewImage: "/Gallery/Screening2.webp",
  },
];

const socialItems = vitsionBrand.socials.map((s) => ({
  label: s.label,
  link: s.href,
}));

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();

  const hideFooterPaths = ["/admin", "/globus", "/workshop", "/main-events", "/online-events"];
  const shouldHideFooter = hideFooterPaths.some((path) => location.pathname.startsWith(path));

  return (
    <div className="flex flex-col min-h-screen bg-cinema-canvas text-cinema-ink">
      {/* Universal Top Bar (VITSION mark + MENU) on both Desktop and Mobile */}
      <Suspense fallback={null}>
        <StaggeredMenu
          items={menuItems}
          socialItems={socialItems}
          displaySocials={true}
          logoUrl="/vitsion white.webp"
        />
      </Suspense>

      <main className="flex-grow">{children}</main>
      {!shouldHideFooter && <Footer />}
    </div>
  );
};

export default Layout;
