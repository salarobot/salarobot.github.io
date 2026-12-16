import { Link } from "react-router-dom";
import { Github, Linkedin, Mail } from "lucide-react";
import GithubPicker from "../components/GithubPicker";
import Section from "../components/Section";
import Closing from "../components/Closing";
import InterestList from "../components/InterestList";
import RobotGrid from "../components/RobotGrid";
import ProjectEntry from "../components/ProjectEntry";
import { formatDate } from "../utils/format";
import { profile, featuredProjects, videos, references, education, researchInterests } from "../data/profile";

function tilt(e) {
  const box = e.currentTarget.querySelector(".portrait-img");
  const r = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  box.style.setProperty("--ry", `${x * 9}deg`);
  box.style.setProperty("--rx", `${-y * 9}deg`);
}
function untilt(e) {
  const box = e.currentTarget.querySelector(".portrait-img");
  box.style.setProperty("--ry", "0deg");
  box.style.setProperty("--rx", "0deg");
}

export default function Home() {
  const words = profile.name.split(" ");
  return (
    <div id="top">
      <section className="hero">
        <div className="container">
          <div className="hero-top">
            <span className="eyebrow">Graduate researcher · Robot learning</span>
            <span className="eyebrow hero-loc">{profile.location}</span>
          </div>

          <h1 className="hero-name" aria-label={profile.name}>
            {words.map((w, i) => (
              <span key={w}>
                <span className="w" aria-hidden="true">
                  <span style={{ animationDelay: `${0.15 + i * 0.13}s` }}>{w}</span>
                </span>{" "}
              </span>
            ))}
          </h1>

          <div className="hero-grid">
            <div className="hero-body">
              <p className="hero-role">
                {profile.status.title}
                <span>{profile.status.org}</span>
              </p>
              <p className="hero-summary">{profile.summary}</p>
              <p className="hero-seek"><i aria-hidden="true" />{profile.seekingPhd}</p>
              <div className="hero-links">
                <Link className="btn" to="/resume">View CV</Link>
                <Link className="text-link" to="/research">Research</Link>
                <GithubPicker className="text-link"><Github size={15} strokeWidth={1.5} />GitHub</GithubPicker>
                <a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={15} strokeWidth={1.5} />LinkedIn</a>
                <a className="text-link" href={`mailto:${profile.email}`}><Mail size={15} strokeWidth={1.5} />Email</a>
              </div>
            </div>

            <figure className="portrait" onMouseMove={tilt} onMouseLeave={untilt}>
              <div className="portrait-img"><div className="portrait-clip"><img src={profile.photo} alt={profile.name} /></div></div>
              <figcaption>{profile.location}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((k) => (
            <ul key={k}>
              {researchInterests.map((r) => <li key={r.title}>{r.title}</li>)}
            </ul>
          ))}
        </div>
      </div>

      <Section eyebrow="Focus" title="Research interests">
        <InterestList />
      </Section>

      <Section eyebrow="Academic record" title="Education">
        <ul>
          {education.map((e) => (
            <li className="entry" key={e.degree}>
              <div className="entry-side">{e.date}</div>
              <div>
                <h3 className="entry-title">{e.degree}</h3>
                <div className="entry-org">{e.org}</div>
                <ul className="entry-list">
                  {e.details.map((d) => <li key={d}>{d}</li>)}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section eyebrow="Selected work" title="Research projects" to="/projects" linkLabel="All projects">
        <ul>
          {featuredProjects.slice(0, 3).map((p) => (
            <ProjectEntry
              key={p.title}
              title={p.title}
              tagline={p.tagline}
              desc={p.desc}
              tags={p.tags}
              url={p.slug ? `https://github.com/${p.owner}/${p.slug}` : `https://github.com/${p.owner}`}
            />
          ))}
        </ul>
      </Section>

      <Section eyebrow="In the lab" title="Robot platforms">
        <RobotGrid />
      </Section>

      <Section eyebrow="On YouTube" title="Latest videos" to="/videos" linkLabel="All videos">
        <ul>
          {videos.slice(0, 3).map((v) => (
            <li className="entry" key={v.id}>
              <div className="entry-side">{formatDate(v.date)}</div>
              <h3 className="entry-title">
                <a href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noreferrer">{v.title}</a>
              </h3>
            </li>
          ))}
        </ul>
      </Section>

      <Section eyebrow="Mentors" title="Supervision & collaboration">
        <ul className="rows">
          {references.map((r) => (
            <li key={r.name}>
              <span className="rows-key">{r.name}</span>
              <span className="rows-val">{r.relation} · {r.title}, {r.org}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Closing text="I welcome conversations about robot learning, humanoid control, sim-to-real transfer, and PhD opportunities." />
    </div>
  );
}
