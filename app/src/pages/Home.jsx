import { Link } from "react-router-dom";
import {
  Brain, Bot, ShieldCheck, Hand, Sparkles, Compass,
  Cpu, Timer, Activity, ArrowRight, ArrowUpRight, Download, Github,
} from "lucide-react";
import ProjectCard from "../components/ProjectCard";
import { profile, researchInterests, featuredProjects } from "../data/profile";

const interestIcons = [Brain, Bot, ShieldCheck, Hand, Sparkles, Compass];
const statIcons = [Cpu, Activity, Timer];

export default function Home() {
  return (
    <div id="top">
      <section className="hero">
        <div className="hero-inner">
          <div>
            <div className="eyebrow-row">
              <span className="eyebrow">Reinforcement Learning</span>
              <span className="eyebrow">Humanoid Robotics</span>
              <span className="eyebrow">Embodied AI</span>
            </div>
            <h1>
              Teaching machines to <em>move &amp; think.</em>
            </h1>
            <p className="hero-sub">{profile.summary}</p>

            <div className="hero-actions">
              <a className="btn btn-primary" href={profile.cvPath} target="_blank" rel="noreferrer">
                <Download size={15} strokeWidth={1.8} /> Download CV
              </a>
              <Link className="btn btn-ghost" to="/research">
                Research profile <ArrowRight size={15} strokeWidth={1.8} />
              </Link>
              <a className="btn btn-outline-dark" href="https://github.com/salarrobot" target="_blank" rel="noreferrer">
                <Github size={15} strokeWidth={1.8} /> GitHub
              </a>
            </div>

            <div className="hero-stats">
              {profile.stats.map((s, i) => {
                const Icon = statIcons[i % statIcons.length];
                return (
                  <div className="stat" key={s.label}>
                    <Icon size={15} strokeWidth={1.6} color="var(--navy)" style={{ marginBottom: 8 }} />
                    <div className="num">{s.num}</div>
                    <div className="label">{s.label}</div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="hero-portrait">
            <div className="portrait-frame">
              <div className="portrait-frame-inner">
                <img src={profile.photo} alt={profile.name} />
              </div>
            </div>
            <p className="portrait-caption">{profile.location}</p>
            <div className="float-badge badge-top-left">
              <span className="ic"><Bot size={15} strokeWidth={1.6} /></span>
              <div>
                <div className="tt">Status</div>
                <div className="tv">{profile.status.title}</div>
              </div>
            </div>
            <div className="float-badge badge-bottom-right">
              <span className="ic"><Cpu size={15} strokeWidth={1.6} /></span>
              <div>
                <div className="tt">Based in</div>
                <div className="tv">{profile.location}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="section-kicker"><span className="dash" />What I work on</div>
              <h2 className="section-title">Research interests</h2>
            </div>
          </div>
          <div className="grid-3">
            {researchInterests.map((r, i) => {
              const Icon = interestIcons[i % interestIcons.length];
              return (
                <div className="card interest-card" key={r.title}>
                  <div className="icon-wrap"><Icon size={18} strokeWidth={1.6} /></div>
                  <h4>{r.title}</h4>
                  <p>{r.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head">
            <div>
              <div className="section-kicker"><span className="dash" />Selected work</div>
              <h2 className="section-title">Featured research projects</h2>
            </div>
            <Link className="section-link" to="/projects">All projects on GitHub <ArrowUpRight size={14} strokeWidth={1.8} /></Link>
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
                <h2 style={{ fontSize: 28 }}>Let's build something.</h2>
                <p style={{ marginTop: 12, maxWidth: "50ch" }}>
                  I welcome conversations about robot learning, humanoid control, and sim-to-real transfer.
                </p>
              </div>
              <div className="contact-links">
                <Link className="btn btn-primary" to="/contact">Get in touch <ArrowRight size={15} strokeWidth={1.8} /></Link>
                <a className="btn btn-ghost" href="https://github.com/salarrobot" target="_blank" rel="noreferrer">
                  <Github size={15} strokeWidth={1.8} /> GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
