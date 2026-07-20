"use client";

import { usePathname } from "next/navigation";
import Navigation from "./Navigation";
import Footer from "./Footer";
import CartDrawer from "./CartDrawer";
import WaterTransition from "./WaterTransition";
import LeftThemeCable from "./LeftThemeCable";

const PORTAL_ROUTE_PREFIXES = ["/login", "/signup", "/admin", "/dashboard"];

function isPortalRoute(pathname: string) {
  return PORTAL_ROUTE_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}

export default function RouteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const hideSiteChrome = isPortalRoute(pathname);

  if (hideSiteChrome) {
    return <>{children}</>;
  }

  return (
    <>
      <WaterTransition />
      <Navigation />
      <LeftThemeCable />
      <CartDrawer />
      {children}
      <Footer />
    </>
  );
}
