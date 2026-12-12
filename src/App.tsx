import { lazy, Suspense } from "react";
import { MotionConfig } from "framer-motion";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import SmoothScroll from "./components/SmoothScroll";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Layout from "./components/Layout";
import ScrollToTop from "./components/ScrollToTop";
import SiteLoader from "./components/editorial/SiteLoader";
import { routeLoaders } from "./lib/routeLoaders";

const About = lazy(routeLoaders["/about"]);
const Events = lazy(routeLoaders["/events"]);
const Gallery = lazy(routeLoaders["/gallery"]);
const Globus = lazy(routeLoaders["/globus"]);
const Team = lazy(routeLoaders["/team"]);
const Events25_26 = lazy(routeLoaders["/events/2025-26"]);
const EventDetail = lazy(routeLoaders["/events/detail"]);
const Films = lazy(routeLoaders["/films"]);
const FilmDetail = lazy(routeLoaders["/films/detail"]);
const Contact = lazy(routeLoaders["/contact"]);
const Admin = lazy(routeLoaders["/admin"]);

const Workshop = lazy(routeLoaders["/workshop"]);
const FlagshipEvents = lazy(routeLoaders["/main-events"]);
const OnlineEvents = lazy(routeLoaders["/online-events"]);

const App = () => {
  return (
    <MotionConfig reducedMotion="user" transition={{ ease: [0.22, 1, 0.36, 1], duration: 0.55 }}>
      <SiteLoader />
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <SmoothScroll />
          <ScrollToTop />
          <Layout>
            <Suspense fallback={<div className="min-h-screen bg-cinema-canvas" />}>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/about" element={<About />} />
                <Route path="/globus" element={<Globus />} />
                <Route path="/events" element={<Events />} />
                <Route path="/events/2025-26" element={<Events25_26 />} />
                <Route path="/events/2025-26/:id" element={<EventDetail />} />
                <Route path="/films" element={<Films />} />
                <Route path="/films/:slug" element={<FilmDetail />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/team" element={<Team />} />

                <Route path="/workshop" element={<Workshop />} />
                <Route path="/main-events" element={<FlagshipEvents />} />
                <Route path="/online-events" element={<OnlineEvents />} />

                <Route path="/contact" element={<Contact />} />
                <Route path="/admin" element={<Admin />} />

                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </Layout>
        </BrowserRouter>
      </TooltipProvider>
    </MotionConfig>
  );
};

export default App;
