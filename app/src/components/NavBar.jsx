import { NavLink } from "react-router-dom";
import { Bot, Home as HomeIcon, FlaskConical, FolderGit2, BookOpen, FileText, Mail, ArrowDown } from "lucide-react";
import { profile } from "../data/profile";

const links = [
  { to: "/", label: "Home", icon: HomeIcon },
  { to: "/research", label: "Research", icon: FlaskConical },
  { to: "/projects", label: "Projects", icon: FolderGit2 },
  { to: "/publications", label: "Publications", icon: BookOpen },
  { to: "/cv", label: "CV", icon: FileText },
  { to: "/contact", label: "Contact", icon: Mail },
];

export default function NavBar() {
  return (
    <header className="site-header">
      <div className="nav-inner">
        <NavLink to="/" className="brand">
          <span className="brand-mark">
            <Bot size={20} strokeWidth={2.4} />
          </span>
          <span className="brand-text">
            <div className="name">Salar Mokhtari Laleh</div>
            <div className="role">Robotics &amp; RL Researcher</div>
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
              <l.icon size={14} strokeWidth={2.2} />
              {l.label}
            </NavLink>
          ))}
          <a
            href={profile.cvPath}
            target="_blank"
            rel="noreferrer"
            className="btn nav-cta"
          >
            <ArrowDown size={14} strokeWidth={2.4} /> CV
          </a>
        </nav>
      </div>
    </header>
  );
}
