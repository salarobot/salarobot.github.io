import { Github, Linkedin, Youtube, Mail, ArrowUp } from "lucide-react";
import { profile, socials } from "../data/profile";
import GithubPicker from "./GithubPicker";

export default function Footer() {
  const links = socials.filter((s) => s.href && s.key !== "email");
  const icons = { linkedin: Linkedin, youtube: Youtube };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-links">
          <GithubPicker><Github size={14} strokeWidth={1.5} />GitHub</GithubPicker>
          {links.map((s) => {
            const Icon = icons[s.key];
            return (
              <a key={s.key} href={s.href} target="_blank" rel="noreferrer">
                {Icon && <Icon size={14} strokeWidth={1.5} />}{s.label}
              </a>
            );
          })}
          <a href={`mailto:${profile.email}`}><Mail size={14} strokeWidth={1.5} />Email</a>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}><ArrowUp size={14} strokeWidth={1.5} />Back to top</button>
        </div>
        <div>© {new Date().getFullYear()} {profile.name}</div>
      </div>
    </footer>
  );
}
