import { Link } from "react-router-dom";
import { Github, Linkedin, Mail, BrainCircuit, GraduationCap, FolderGit2, Bot, Youtube, Users, UserRound, CalendarDays } from "lucide-react";
import GithubPicker from "../components/GithubPicker";
import Section from "../components/Section";
import Closing from "../components/Closing";
import InterestList from "../components/InterestList";
import RobotGrid from "../components/RobotGrid";
import ProjectEntry from "../components/ProjectEntry";
import { formatDate } from "../utils/format";
import { profile, featuredProjects, videos, references, education } from "../data/profile";

export default function Home() {
  const [first, ...rest] = profile.name.split(" ");
  return (
    <div id="top">
      <section className="intro">
        <div className="container intro-grid">
          <div>
            <div className="eyebrow">Graduate researcher · Robot learning</div>
            <h1>{first}<br />{rest.join(" ")}</h1>
            <p className="intro-role">
              {profile.status.title}
              <span>{profile.status.org}</span>
            </p>
            <p className="intro-summary">{profile.summary}</p>
            <p className="intro-seek">{profile.seekingPhd}</p>
            <div className="intro-links">
              <Link className="btn" to="/resume">View CV</Link>
              <Link className="text-link" to="/research">Research</Link>
              <GithubPicker className="text-link"><Github size={15} strokeWidth={1.5} />GitHub</GithubPicker>
              <a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={15} strokeWidth={1.5} />LinkedIn</a>
              <a className="text-link" href={`mailto:${profile.email}`}><Mail size={15} strokeWidth={1.5} />Email</a>
            </div>
          </div>

          <figure className="portrait">
            <div className="portrait-img"><div className="portrait-clip"><img src={profile.photo} alt={profile.name} /></div></div>
            <figcaption>{profile.location}</figcaption>
          </figure>
        </div>
      </section>

      <Section icon={BrainCircuit} eyebrow="Focus" title="Research interests">
        <InterestList />
      </Section>

      <Section icon={GraduationCap} eyebrow="Academic record" title="Education">
        <ul>
          {education.map((e) => (
            <li className="entry" key={e.degree}>
              <div className="entry-side with-ico"><CalendarDays size={14} strokeWidth={1.5} />{e.date}</div>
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

      <Section icon={FolderGit2} eyebrow="Selected work" title="Research projects" to="/projects" linkLabel="All projects">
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

      <Section icon={Bot} eyebrow="In the lab" title="Robot platforms">
        <RobotGrid />
      </Section>

      <Section icon={Youtube} eyebrow="On YouTube" title="Latest videos" to="/videos" linkLabel="All videos">
        <ul>
          {videos.slice(0, 3).map((v) => (
            <li className="entry" key={v.id}>
              <div className="entry-side with-ico"><CalendarDays size={14} strokeWidth={1.5} />{formatDate(v.date)}</div>
              <h3 className="entry-title">
                <a href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noreferrer">{v.title}</a>
              </h3>
            </li>
          ))}
        </ul>
      </Section>

      <Section icon={Users} eyebrow="Mentors" title="Supervision & collaboration">
        <ul className="rows">
          {references.map((r) => (
            <li key={r.name}>
              <span className="rows-key"><UserRound size={17} strokeWidth={1.5} />{r.name}</span>
              <span className="rows-val">{r.relation} · {r.title}, {r.org}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Closing text="I welcome conversations about robot learning, humanoid control, sim-to-real transfer, and PhD opportunities." />
    </div>
  );
}
