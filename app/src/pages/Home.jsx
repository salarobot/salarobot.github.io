import { Link } from "react-router-dom";
import BlueprintBot from "../components/BlueprintBot";
import ProjectCard from "../components/ProjectCard";
import { profile, researchInterests, featuredProjects } from "../data/profile";

export default function Home() {
  return (
    <div id="top">
      <section className="hero" style={{ padding: 0 }}>
        <div className="hero-inner">
          <div>
            <div className="eyebrow-row">
              <span className="eyebrow">Reinforcement Learning</span>
              <span className="eyebrow">Humanoid Robotics</span>
              <span className="eyebrow">Embodied AI</span>
            </div>
            <h1>
              Intelligence<br />in <em>motion</em>.
            </h1>
            <p className="hero-sub">{profile.summary}</p>
            <p className="hero-name-tag">— {profile.name}, M.Sc. Researcher, National Taiwan Normal University</p>

            <div className="hero-actions">
              <a className="btn btn-primary" href={profile.cvPath} target="_blank" rel="noreferrer">Download CV ↓</a>
              <Link className="btn btn-ghost" to="/research">Research profile →</Link>
            </div>

            <div className="hero-stats">
              {profile.stats.map((s) => (
                <div className="stat" key={s.label}>
                  <div className="num">{s.num}</div>
                  <div className="label">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="hero-status">
              <span className="dot" />
              <div>
                <div className="t1">{profile.status.label}</div>
                <div className="t2">{profile.status.title} · {profile.status.org}</div>
              </div>
            </div>
          </div>

          <BlueprintBot />
        </div>
      </section>

      <section>
        <div className="container about-grid">
          <div>
            <div className="about-photo">
              <img src={profile.photo} alt={profile.name} />
            </div>
            <p className="about-caption">{profile.location} · {profile.phone}</p>
          </div>
          <div>
            <div className="section-kicker">About me</div>
            <h2 className="section-title">A researcher at the intersection of learning and control</h2>
            <p className="lede" style={{ marginTop: 18 }}>{profile.summary}</p>
            <div className="card" style={{ marginTop: 26, padding: "18px 22px" }}>
              <div className="project-tagline">Master's Thesis</div>
              <p style={{ marginTop: 8, fontSize: 15, fontWeight: 500 }}>{profile.thesis}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-tight" style={{ background: "var(--paper-dim)" }}>
        <div className="container">
          <div className="section-head">
            <div>
              <div className="section-kicker">What I work on</div>
              <h2 className="section-title">Research interests</h2>
            </div>
          </div>
          <div className="grid-3">
            {researchInterests.map((r, i) => (
              <div className="card interest-card" key={r.title}>
                <div className="idx">{String(i + 1).padStart(2, "0")}</div>
                <h4>{r.title}</h4>
                <p>{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head">
            <div>
              <div className="section-kicker">Selected work</div>
              <h2 className="section-title">Featured research projects</h2>
            </div>
            <Link className="section-link" to="/projects">All projects on GitHub →</Link>
          </div>
          <div className="grid-3">
            {featuredProjects.slice(0, 3).map((p, i) => (
              <ProjectCard
                key={p.title}
                title={p.title}
                tagline={p.tagline}
                desc={p.desc}
                tags={p.tags}
                seed={i}
                url={p.slug ? `https://github.com/${p.owner}/${p.slug}` : `https://github.com/${p.owner}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="contact-band">
            <div className="contact-band-inner">
              <div>
                <h2 style={{ color: "#fff", fontSize: 28 }}>Let's connect.</h2>
                <p style={{ color: "rgba(255,255,255,0.65)", marginTop: 10, maxWidth: "50ch" }}>
                  I welcome conversations about robot learning, humanoid control, and sim-to-real transfer.
                </p>
              </div>
              <div className="contact-links">
                <Link className="btn btn-primary" to="/contact">Get in touch</Link>
                <a className="btn btn-ghost" href="https://github.com/salarrobot" target="_blank" rel="noreferrer">GitHub ↗</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
