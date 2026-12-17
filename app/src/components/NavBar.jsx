import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Menu, X, Home as HomeIcon, FlaskConical, FolderGit2, BookOpen, FileText, Mail } from "lucide-react";
import { profile } from "../data/profile";

const links = [
  { to: "/", label: "Home", icon: HomeIcon },
  { to: "/research", label: "Research", icon: FlaskConical },
  { to: "/projects", label: "Projects", icon: FolderGit2 },
  { to: "/publications", label: "Publications", icon: BookOpen },
  { to: "/resume", label: "CV", icon: FileText },
  { to: "/contact", label: "Contact", icon: Mail },
];

function NavItems() {
  return links.map((l) => (
    <NavLink key={l.to} to={l.to} end={l.to === "/"}>
      <l.icon size={15} strokeWidth={1.5} />{l.label}
    </NavLink>
  ));
}

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const bar = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      setScrolled(y > 8);
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [location.pathname]);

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
    <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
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

      <div className="scroll-progress" ref={bar} aria-hidden="true" />

      <div className={`nav-mobile-panel ${open ? "open" : ""}`}>
        <nav className="nav-mobile-links" aria-label="Mobile">
          <NavItems />
        </nav>
      </div>
    </header>
  );
}
