import { NavLink } from "react-router-dom";
import { profile } from "../data/profile";

const links = [
  { to: "/", label: "Home" },
  { to: "/research", label: "Research" },
  { to: "/projects", label: "Projects" },
  { to: "/publications", label: "Publications" },
  { to: "/cv", label: "CV" },
  { to: "/contact", label: "Contact" },
];

export default function NavBar() {
  return (
    <header className="site-header">
      <div className="nav-inner">
        <NavLink to="/" className="brand">
          <span className="brand-mark">SM</span>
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
              {l.label}
            </NavLink>
          ))}
          <a
            href={profile.cvPath}
            target="_blank"
            rel="noreferrer"
            className="nav-cta"
            style={{ marginLeft: 6 }}
          >
            Download CV ↓
          </a>
        </nav>
      </div>
    </header>
  );
}
