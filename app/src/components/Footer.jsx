import { profile, socials } from "../data/profile";
import { socialIconMap } from "./icons";

export default function Footer() {
  const iconLinks = socials.filter((s) => s.href);

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} {profile.name}. Built with React.</span>
        <div className="footer-socials">
          {iconLinks.map((s) => {
            const Icon = socialIconMap[s.icon];
            return (
              <a key={s.key} className="icon-btn" href={s.href} target="_blank" rel="noreferrer" title={`${s.label} · ${s.value}`}>
                <Icon size={16} strokeWidth={1.6} />
              </a>
            );
          })}
        </div>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
