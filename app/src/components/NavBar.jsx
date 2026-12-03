import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Home as HomeIcon, FlaskConical, FolderGit2, BookOpen, FileText, Mail, ArrowDown, Menu, X } from "lucide-react";
import { profile } from "../data/profile";
import Logo from "./Logo";

const links = [
  { to: "/", label: "Home", icon: HomeIcon },
  { to: "/research", label: "Research", icon: FlaskConical },
  { to: "/projects", label: "Projects", icon: FolderGit2 },
  { to: "/publications", label: "Publications", icon: BookOpen },
  { to: "/cv", label: "CV", icon: FileText },
  { to: "/contact", label: "Contact", icon: Mail },
];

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
        <NavLink to="/" className="brand">
          <span className="brand-mark">
            <Logo size={19} strokeWidth={1.7} />
          </span>
          <span className="brand-text">
            <div className="name">{profile.name}</div>
            <div className="role">{profile.tagline}</div>
          </span>
        </NavLink>

        <nav className="nav-links">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              <l.icon size={14} strokeWidth={1.6} />
              {l.label}
            </NavLink>
          ))}
          <a href={profile.cvPath} target="_blank" rel="noreferrer" className="btn nav-cta">
            <ArrowDown size={14} strokeWidth={1.8} /> CV
          </a>
        </nav>

        <button
          type="button"
          className="nav-burger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} strokeWidth={1.8} /> : <Menu size={22} strokeWidth={1.8} />}
        </button>
      </div>

      <div className={`nav-mobile-panel ${open ? "open" : ""}`}>
        <nav className="nav-mobile-links">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              <l.icon size={18} strokeWidth={1.6} />
              {l.label}
            </NavLink>
          ))}
          <a href={profile.cvPath} target="_blank" rel="noreferrer" className="btn btn-primary" style={{ marginTop: 10 }}>
            <ArrowDown size={15} strokeWidth={1.8} /> Download CV
          </a>
        </nav>
      </div>
    </header>
  );
}
