import { ArrowUp, Copyright } from "lucide-react";
import { profile } from "../data/profile";
import SocialRow from "./SocialRow";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <SocialRow className="social-row-center" />
        <div className="footer-meta">
          <span className="with-ico"><Copyright size={13} strokeWidth={1.5} />{new Date().getFullYear()} {profile.name}</span>
          <button type="button" className="footer-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}><ArrowUp size={14} strokeWidth={1.5} />Back to top</button>
        </div>
      </div>
    </footer>
  );
}
