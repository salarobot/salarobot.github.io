import { Link } from "react-router-dom";
import {
  BrainCircuit, Bot, ShieldCheck, Hand, Boxes, Map,
  GraduationCap, ArrowRight, ArrowUpRight, Download, Github,
} from "lucide-react";
import ProjectCard from "../components/ProjectCard";
import GithubPicker from "../components/GithubPicker";
import { profile, researchInterests, featuredProjects, robots, videos } from "../data/profile";

const interestIcons = [BrainCircuit, Bot, ShieldCheck, Hand, Boxes, Map];

export default function Home() {
  return (
    <div id="top">
      <section className="hero">
        <div className="hero-inner">
          <div>
            <h3 className="hero-greeting">Hi, I'm</h3>
            <h1 className="hero-name">{profile.name}</h1>
            <p className="hero-sub">{profile.summary}</p>

            <div className="float-badge" style={{ position: "static", display: "inline-flex", marginTop: 22 }}>
              <span className="ic"><GraduationCap size={16} strokeWidth={1.6} /></span>
              <div>
                <div className="tt">Looking ahead</div>
                <div className="tv">{profile.seekingPhd}</div>
              </div>
            </div>

            <div className="hero-actions">
              <a className="btn btn-primary" href={profile.cvPath} target="_blank" rel="noreferrer">
                <Download size={15} strokeWidth={1.8} /> Download CV
              </a>
              <Link className="btn btn-ghost" to="/research">
                Research profile <ArrowRight size={15} strokeWidth={1.8} />
              </Link>
              <GithubPicker className="btn btn-outline-dark">
                <Github size={15} strokeWidth={1.8} /> GitHub
              </GithubPicker>
            </div>
          </div>

          <div className="hero-portrait">
            <div className="portrait-frame">
              <div className="portrait-frame-inner">
                <img src={profile.photo} alt={profile.name} />
              </div>
            </div>
            <p className="portrait-caption">Fig. 01 — Salar's research in RL &amp; Humanoids</p>
            <div className="float-badge badge-top-left">
              <span className="ic"><Bot size={15} strokeWidth={1.6} /></span>
              <div>
                <div className="tt">Status</div>
                <div className="tv">Graduate Researcher</div>
              </div>
            </div>
            <div className="float-badge badge-bottom-right">
              <span className="ic"><GraduationCap size={15} strokeWidth={1.6} /></span>
              <div>
                <div className="tt">Program</div>
                <div className="tv">M.Sc. · NTNU, ERC</div>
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
              <div className="section-kicker"><span className="dash" />In the lab</div>
              <h2 className="section-title">Robots I work with</h2>
            </div>
          </div>
          <div className="grid-robots">
            {robots.map((r) => (
              <div className="card robot-card" key={r.name}>
                <div className="robot-photo">
                  <img src={r.image} alt={r.name} />
                </div>
                <div className="robot-body">
                  <h4>{r.name}</h4>
                  <p>{r.note}</p>
                </div>
              </div>
            ))}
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
          <div className="section-head">
            <div>
              <div className="section-kicker"><span className="dash" />On YouTube</div>
              <h2 className="section-title">Latest videos</h2>
            </div>
            <Link className="section-link" to="/videos">All videos <ArrowUpRight size={14} strokeWidth={1.8} /></Link>
          </div>
          <div className="video-featured">
            {videos.slice(0, 1).map((v) => (
              <div className="card video-card" key={v.id}>
                <div className="video-frame">
                  <iframe
                    src={`https://www.youtube.com/embed/${v.id}`}
                    title={v.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
                <div className="video-body">
                  <div className="video-title">{v.title}</div>
                  <div className="video-date">{new Date(v.date).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" })}</div>
                </div>
              </div>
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
                  I welcome conversations about robot learning, humanoid control, sim-to-real transfer, and PhD opportunities.
                </p>
              </div>
              <div className="contact-links">
                <Link className="btn btn-primary" to="/contact">Get in touch <ArrowRight size={15} strokeWidth={1.8} /></Link>
                <GithubPicker className="btn btn-ghost">
                  <Github size={15} strokeWidth={1.8} /> GitHub
                </GithubPicker>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
