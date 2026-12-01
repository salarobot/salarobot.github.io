import { NavLink } from "react-router-dom";
import { Home as HomeIcon, FlaskConical, FolderGit2, BookOpen, FileText, Youtube, Mail, ArrowDown } from "lucide-react";
import { profile } from "../data/profile";
import Logo from "./Logo";

const links = [
  { to: "/", label: "Home", icon: HomeIcon },
  { to: "/research", label: "Research", icon: FlaskConical },
  { to: "/projects", label: "Projects", icon: FolderGit2 },
  { to: "/publications", label: "Publications", icon: BookOpen },
  { to: "/videos", label: "Videos", icon: Youtube },
  { to: "/cv", label: "CV", icon: FileText },
  { to: "/contact", label: "Contact", icon: Mail },
];

export default function NavBar() {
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
          <a
            href={profile.cvPath}
            target="_blank"
            rel="noreferrer"
            className="btn nav-cta"
          >
            <ArrowDown size={14} strokeWidth={1.8} /> CV
          </a>
        </nav>
      </div>
    </header>
  );
}
