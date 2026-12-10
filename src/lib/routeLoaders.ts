export const routeLoaders = {
  '/events': () => import("@/pages/Events"),
  '/gallery': () => import("@/pages/Gallery"),
  '/globus': () => import("@/pages/Globus"),
  '/team': () => import("@/pages/Team"),
  '/events/2025-26': () => import("@/pages/Events/Events25-26"),
  '/films': () => import("@/pages/Films"),
  '/contact': () => import("@/pages/Contact"),
  '/admin': () => import("@/pages/Admin"),
  '/workshop': () => import("@/pages/GlobusEvents/Workshop"),
  '/main-events': () => import("@/pages/GlobusEvents/FlagshipEvents"),
  '/online-events': () => import("@/pages/GlobusEvents/OnlineEvents"),
};
