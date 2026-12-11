import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

const TITLES = {
  "/": "Home",
  "/resort": "Resort",
  "/resort/restaurants": "Restaurants",
  "/resort/bar-lounges": "Bars and Lounges",
  "/resort/spa": "SPA",
  "/resort/golff": "GOLF",
  "/playa-del-carmen": "Around",
  "/excursion-day-tours": "Excursion Day Options",
  "/optional-tours": "Optional Tours",
  "/faq": "FAQ",
  "/passport": "Passport Requirements",
  "/passport/add-info": "Additional Information",
  "/trip-grid": "View Trip Grid",
};

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = TITLES[pathname] || "Page not found";
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="page">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
