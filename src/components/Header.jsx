import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { NAV } from "../data/links";

function ItemLink({ item, onNavigate, className }) {
  return (
    <NavLink
      to={item.to}
      end={item.to === "/"}
      className={({ isActive }) =>
        [className, isActive ? "is-active" : ""].filter(Boolean).join(" ")
      }
      onClick={onNavigate}
    >
      {item.label}
    </NavLink>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.classList.toggle("nav-open", open);
    return () => document.body.classList.remove("nav-open");
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="site-top">
      <div className="toolbar">
        <div className="container container-expand">
          <p>Travel Dates: February 10-15, 2025</p>
        </div>
      </div>

      <header className="site-header">
        <div className="container container-expand header-bar">
          <NavLink to="/" className="logo" aria-label="Back to the homepage">
            <img src="/images/srs-mark.svg" alt="SRS Distribution Trip Site" />
          </NavLink>

          <nav className="desktop-nav" aria-label="Primary">
            <ul className="menu">
              {NAV.map((item) => (
                <li key={item.to} className={item.children ? "has-sub" : undefined}>
                  <ItemLink item={item} />
                  {item.children ? (
                    <ul className="dropdown">
                      {item.children.map((child) => (
                        <li key={child.to}>
                          <ItemLink item={child} />
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            className="menu-toggle"
            aria-label={open ? "Close Menu" : "Open Menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="menu-toggle-icon" aria-hidden="true" />
          </button>
        </div>
      </header>

      <div
        className={open ? "offcanvas is-open" : "offcanvas"}
        id="mobile-menu"
        hidden={!open}
      >
        <button type="button" className="offcanvas-backdrop" aria-label="Close Menu" onClick={() => setOpen(false)} />
        <div className="offcanvas-panel" role="dialog" aria-modal="true" aria-label="Menu">
          <button type="button" className="offcanvas-close" aria-label="Close Menu" onClick={() => setOpen(false)}>
            ×
          </button>
          <ul className="mobile-menu">
            {NAV.map((item) => (
              <li key={item.to}>
                <ItemLink item={item} onNavigate={() => setOpen(false)} />
                {item.children ? (
                  <ul>
                    {item.children.map((child) => (
                      <li key={child.to}>
                        <ItemLink item={child} onNavigate={() => setOpen(false)} />
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
