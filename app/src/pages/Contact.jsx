import { Send, Globe, Github } from "lucide-react";
import { profile, socials } from "../data/profile";
import { socialIconMap } from "../components/icons";
import GithubPicker from "../components/GithubPicker";

export default function Contact() {
  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <div className="section-kicker"><span className="dash" />Contact</div>
          <h1>Let's get in touch</h1>
          <p>I'm always open to discussing robot learning, humanoid control, and research collaboration.</p>
        </div>
      </section>

      <section>
        <div className="container" style={{ maxWidth: 820 }}>
          <div className="card" style={{ padding: 40 }}>
            <div className="skill-label" style={{ marginBottom: 18 }}>
              <span className="sk-ic"><Globe size={14} strokeWidth={1.6} /></span> Channels
            </div>
            <div className="social-grid">
              <GithubPicker className="social-pill">
                <span className="sp-ic"><Github size={15} strokeWidth={1.6} /></span>
                <span>
                  <div style={{ fontSize: 11, color: "var(--muted)", fontFamily: "var(--mono)", letterSpacing: "0.04em", textTransform: "uppercase" }}>GitHub</div>
                  <div>Choose an account</div>
                </span>
              </GithubPicker>
              {socials.map((s) => {
                const Icon = socialIconMap[s.icon];
                const content = (
                  <>
                    <span className="sp-ic"><Icon size={15} strokeWidth={1.6} /></span>
                    <span>
                      <div style={{ fontSize: 11, color: "var(--muted)", fontFamily: "var(--mono)", letterSpacing: "0.04em", textTransform: "uppercase" }}>{s.label}</div>
                      <div>{s.value}</div>
                    </span>
                  </>
                );
                return s.href ? (
                  <a key={s.key} className="social-pill" href={s.href} target="_blank" rel="noreferrer">
                    {content}
                  </a>
                ) : (
                  <div key={s.key} className="social-pill" style={{ cursor: "default" }}>
                    {content}
                  </div>
                );
              })}
            </div>

            <div style={{ marginTop: 34 }}>
              <a className="btn btn-primary" href={`mailto:${profile.email}`}>
                <Send size={15} strokeWidth={1.7} /> Email me
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
