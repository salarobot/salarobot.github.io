import { Link } from "react-router-dom";
import {
  BrainCircuit, GraduationCap, FolderGit2, Bot, Youtube, Users,
  CalendarDays, FileText, FlaskConical, MapPin, Landmark, BookOpen, Film, UserCheck, Library, Award, MapPinned, Newspaper, Wrench,
} from "lucide-react";
import SocialRow from "../components/SocialRow";
import Section from "../components/Section";
import Closing from "../components/Closing";
import InterestList from "../components/InterestList";
import RobotGrid from "../components/RobotGrid";
import ProjectEntry from "../components/ProjectEntry";
import VideoCard from "../components/VideoCard";
import PersonCard from "../components/PersonCard";
import PubEntry from "../components/PubEntry";
import NewsList from "../components/NewsList";
import SkillGroups from "../components/SkillGroups";
import { profile, featuredProjects, videos, references, education, publications, robots } from "../data/profile";

export default function Home() {
  const [first, ...rest] = profile.name.split(" ");
  const latestPub = publications.find((p) => p.featured) || publications[0];
  return (
    <div id="top">
      <section className="intro">
        <div className="container intro-grid">
          <div>
            <span className="kicker"><GraduationCap size={14} strokeWidth={1.6} />Graduate researcher · Robot learning</span>
            <h1>{first}<br />{rest.join(" ")}</h1>
            <p className="intro-role">
              {profile.status.title}
              <span className="with-ico"><Landmark size={15} strokeWidth={1.5} />{profile.status.org}</span>
            </p>
            <p className="intro-summary">{profile.summary}</p>
            <p className="intro-seek">{profile.seekingPhd}</p>
            <div className="intro-links">
              <Link className="btn" to="/resume"><FileText size={15} strokeWidth={1.6} />View CV</Link>
              <Link className="btn btn-soft" to="/research"><FlaskConical size={15} strokeWidth={1.6} />Research</Link>
              <span className="intro-sep" aria-hidden="true" />
              <SocialRow />
            </div>
          </div>

          <figure className="portrait">
            <div className="portrait-img"><div className="portrait-clip"><img src={profile.photo} alt={profile.name} fetchpriority="high" width="1200" height="1600" /></div></div>
            <figcaption>
              <span className="pill pill-white"><MapPin size={13} strokeWidth={1.6} />{profile.location}</span>
              <span className="pill pill-white pill-open"><span className="live-dot" aria-hidden="true" />Open to PhD positions</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="facts">
        <div className="container">
          <ul className="facts-grid">
            {[
              { icon: BookOpen, n: publications.filter((p) => p.type === "paper").length, label: "Papers" },
              { icon: FolderGit2, n: featuredProjects.length, label: "Research projects" },
              { icon: Bot, n: robots.length, label: "Robot platforms" },
              { icon: Film, n: videos.length, label: "Demo videos" },
            ].map((f) => (
              <li className="fact" key={f.label}>
                <span className="chip-ic"><f.icon size={19} strokeWidth={1.5} /></span>
                <div>
                  <div className="fact-num">{f.n}</div>
                  <div className="fact-label">{f.label}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Section icon={Newspaper} eyebrow="Recent" title="News">
        <NewsList />
      </Section>

      <Section icon={BrainCircuit} eyebrow="Focus" title="Research interests">
        <InterestList />
      </Section>

      <Section icon={GraduationCap} eyebrow="Academic record" title="Education">
        <ul className="stack">
          {education.map((e) => (
            <li className="entry" key={e.degree}>
              <div className="entry-side"><span className="pill"><CalendarDays size={13} strokeWidth={1.6} />{e.date}</span></div>
              <div>
                <h3 className="entry-title">{e.degree}</h3>
                <div className="entry-org with-ico"><MapPinned size={15} strokeWidth={1.5} />{e.org}</div>
                <ul className="entry-list">
                  {e.details.map((d) => {
                    const Ic = /^supervisor/i.test(d) ? UserCheck : /coursework/i.test(d) ? Library : Award;
                    return <li key={d}><span className="dot dot-sm"><Ic size={13} strokeWidth={1.6} /></span><span>{d}</span></li>;
                  })}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section icon={Wrench} eyebrow="Toolbox" title="Skills & tools">
        <SkillGroups />
      </Section>

      {latestPub && (
        <Section icon={BookOpen} eyebrow="Latest" title="Publication" to="/publications" linkLabel="All publications">
          <ol className="pb-list" style={{ marginTop: 0 }}>
            <PubEntry p={latestPub} />
          </ol>
        </Section>
      )}

      <Section icon={FolderGit2} eyebrow="Selected work" title="Research projects" to="/projects" linkLabel="All projects">
        <ul className="proj-grid">
          {featuredProjects.slice(0, 3).map((p) => (
            <ProjectEntry
              key={p.title}
              title={p.title}
              tagline={p.tagline}
              desc={p.desc}
              tags={p.tags}
              cover={p.cover}
              url={p.slug ? `https://github.com/${p.owner}/${p.slug}` : `https://github.com/${p.owner}`}
            />
          ))}
        </ul>
      </Section>

      <Section icon={Bot} eyebrow="In the lab" title="Robot platforms">
        <RobotGrid />
      </Section>

      <Section icon={Youtube} eyebrow="On YouTube" title="Latest videos" to="/videos" linkLabel="All videos">
        <div className="video-grid">
          {videos.slice(0, 3).map((v) => <VideoCard key={v.id} video={v} />)}
        </div>
      </Section>

      <Section icon={Users} eyebrow="Mentors" title="Supervision & collaboration">
        <div className="people">
          {references.map((r) => <PersonCard key={r.name} person={r} />)}
        </div>
      </Section>

      <Closing text="I welcome conversations about robot learning, humanoid control, sim-to-real transfer, and PhD opportunities." />
    </div>
  );
}
