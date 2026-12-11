import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { TITLES } from "../data/site";
import Footer from "./Footer";
import Header from "./Header";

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
