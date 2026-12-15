import { useState } from "react";
import { Link } from "react-router-dom";
import {
  BrainCircuit, Bot, ShieldCheck, Hand, Boxes, Map,
  GraduationCap, ArrowRight, ArrowUpRight, FileText, Github, Linkedin, Check, Briefcase,
} from "lucide-react";
import ProjectCard from "../components/ProjectCard";
import RobotCard from "../components/RobotCard";
import GithubPicker from "../components/GithubPicker";
import DiscordIcon from "../components/DiscordIcon";
import GithubProfileCard from "../components/GithubProfileCard";
import { useGithubProfiles } from "../hooks/useGithubProfiles";
import { profile, researchInterests, featuredProjects, robots, videos, socials, references, education } from "../data/profile";

const interestIcons = [BrainCircuit, Bot, ShieldCheck, Hand, Boxes, Map];

function DiscordButton({ className }) {
  const [copied, setCopied] = useState(false);
  const discord = socials.find((s) => s.key === "discord");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(discord.value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard unavailable; no-op
    }
  };

  return (
    <button type="button" className={className} onClick={copy} title="Click to copy Discord username">
      {copied ? <Check size={15} strokeWidth={1.8} /> : <DiscordIcon size={15} />}
      {copied ? "Copied!" : "Discord"}
    </button>
  );
}

export default function Home() {
  const { accounts: ghAccounts, loading: ghLoading } = useGithubProfiles(profile.githubAccounts);

  return (
    <div id="top">
      <section className="hero">
        <div className="hero-inner">
          <div>
            <h3 className="hero-greeting">Hi, I'm</h3>
            <h1 className="hero-name">{profile.name}</h1>
            <div className="hero-position">
              <Briefcase size={14} strokeWidth={1.8} />
              <span>{profile.status.title} <span className="hero-position-org">· {profile.status.org}</span></span>
            </div>
            <p className="hero-sub">{profile.summary}</p>

            <div className="phd-callout">
              <span className="phd-icon-badge"><GraduationCap size={20} strokeWidth={1.8} /></span>
              <div className="phd-copy">
                <div className="phd-kicker"><span className="phd-dot" />Looking Ahead</div>
                <p className="phd-text">{profile.seekingPhd}</p>
              </div>
            </div>

            <div className="hero-actions">
              <Link className="btn btn-primary" to="/resume">
                <FileText size={15} strokeWidth={1.8} /> View CV
              </Link>
              <Link className="btn btn-ghost" to="/research">
                Research profile <ArrowRight size={15} strokeWidth={1.8} />
              </Link>
              <GithubPicker className="btn btn-outline-dark">
                <Github size={15} strokeWidth={1.8} /> GitHub
              </GithubPicker>
              <DiscordButton className="btn btn-outline-dark" />
            </div>
          </div>

          <div className="hero-portrait">
            <div className="portrait-frame">
              <div className="portrait-frame-inner">
                <img src={profile.photo} alt={profile.name} />
              </div>
            </div>
            <p className="portrait-caption">Fig. 01 — Salar's research in RL &amp; Humanoids</p>
            <div className="float-badge float-badge-sm badge-top-left">
              <span className="ic"><Bot size={13} strokeWidth={1.6} /></span>
              <div>
                <div className="tt">Status</div>
                <div className="tv">Graduate Researcher</div>
              </div>
            </div>
            <div className="float-badge badge-bottom-right">
              <span className="ic"><Boxes size={15} strokeWidth={1.6} /></span>
              <div>
                <div className="tt">Works with</div>
                <div className="tv">{robots.length} robot platforms</div>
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

      <section className="section-tight">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="section-kicker"><span className="dash" />Academic record</div>
              <h2 className="section-title">Education</h2>
            </div>
          </div>
          <div className="timeline">
            {education.map((e) => (
              <div className="t-item" key={e.degree}>
                <div className="t-icon"><GraduationCap size={15} strokeWidth={1.6} /></div>
                <div className="t-row">
                  <div className="t-role">{e.degree}</div>
                  <div className="t-date">{e.date}</div>
                </div>
                <div className="t-org">{e.org}</div>
                <ul className="t-list">
                  {e.details.map((d) => <li key={d}>{d}</li>)}
                </ul>
              </div>
            ))}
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
              <RobotCard key={r.name} name={r.name} image={r.image} note={r.note} detail={r.detail} tags={r.tags} />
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
          <div className="grid-3">
            {videos.slice(0, 3).map((v) => (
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
          <div className="section-head">
            <div>
              <div className="section-kicker"><span className="dash" />Connect &amp; collaborate</div>
              <h2 className="section-title">Where to find me</h2>
            </div>
          </div>
          <div className="grid-3">
            {profile.githubAccounts.map((username) => (
              <GithubProfileCard
                key={username}
                account={ghAccounts.find((a) => a.username === username)}
                loading={ghLoading}
              />
            ))}
            <div className="card gh-profile-card">
              <div className="gh-profile-head">
                <img className="gh-profile-avatar" src={profile.photo} alt={profile.name} />
                <div>
                  <div className="gh-profile-name">{profile.name}</div>
                  <div className="gh-profile-username"><Linkedin size={12} strokeWidth={1.8} /> LinkedIn</div>
                </div>
              </div>
              <div className="li-role">
                <div className="li-role-title">{profile.status.title}</div>
                <div className="li-role-org">{profile.status.org}</div>
              </div>
              <p className="gh-profile-bio">Open to research collaboration, PhD opportunities, and professional networking.</p>
              <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noreferrer" style={{ marginTop: 16, width: "100%", justifyContent: "center" }}>
                <Linkedin size={15} strokeWidth={1.7} /> Connect on LinkedIn
              </a>
            </div>
          </div>

          <div style={{ marginTop: 28 }}>
            <div className="section-kicker" style={{ marginBottom: 16 }}><span className="dash" />Mentors &amp; collaborators</div>
            <div className="collab-row">
              {references.map((r) => (
                <div className="collab-card" key={r.name}>
                  <img className="collab-avatar" src={r.photo} alt={r.name} />
                  <div>
                    <div className="collab-name">{r.name}</div>
                    <div className="collab-role">{r.title} · {r.org}</div>
                  </div>
                  <span className="collab-relation">{r.relation}</span>
                </div>
              ))}
            </div>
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
