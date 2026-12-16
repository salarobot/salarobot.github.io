import { profile, socials } from "../data/profile";
import GithubPicker from "./GithubPicker";

export default function Footer() {
  const links = socials.filter((s) => s.href && s.key !== "email");

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-links">
          <GithubPicker>GitHub</GithubPicker>
          {links.map((s) => (
            <a key={s.key} href={s.href} target="_blank" rel="noreferrer">{s.label}</a>
          ))}
          <a href={`mailto:${profile.email}`}>Email</a>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Back to top ↑</button>
        </div>
        <div>© {new Date().getFullYear()} {profile.name}</div>
      </div>
    </footer>
  );
}
