import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { profile } from "../data/profile";

const links = [
  { to: "/", label: "Home" },
  { to: "/research", label: "Research" },
  { to: "/projects", label: "Projects" },
  { to: "/publications", label: "Publications" },
  { to: "/resume", label: "CV" },
  { to: "/contact", label: "Contact" },
];

function NavItems() {
  return links.map((l) => (
    <NavLink key={l.to} to={l.to} end={l.to === "/"}>
      {l.label}
    </NavLink>
  ));
}

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="nav-inner">
        <NavLink to="/" className="brand">{profile.name}</NavLink>

        <nav className="nav-links" aria-label="Main">
          <NavItems />
        </nav>

        <button
          type="button"
          className="nav-burger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} strokeWidth={1.6} /> : <Menu size={22} strokeWidth={1.6} />}
        </button>
      </div>

      <div className={`nav-mobile-panel ${open ? "open" : ""}`}>
        <nav className="nav-mobile-links" aria-label="Mobile">
          <NavItems />
        </nav>
      </div>
    </header>
  );
}
