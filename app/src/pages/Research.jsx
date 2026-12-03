import { BrainCircuit, Bot, ShieldCheck, Hand, Boxes, Map, FlaskConical } from "lucide-react";
import ProjectCard from "../components/ProjectCard";
import PageBanner from "../components/PageBanner";
import { featuredProjects, researchInterests, robots } from "../data/profile";

const interestIcons = [BrainCircuit, Bot, ShieldCheck, Hand, Boxes, Map];

export default function Research() {
  return (
    <div>
      <section className="page-hero">
        <PageBanner icon={FlaskConical} />
        <div className="container">
          <div className="section-kicker"><span className="dash" />Research</div>
          <h1>Where learning meets control</h1>
          <p>
            I build reinforcement-learning systems for humanoid and mobile robots —
            from reward design and curriculum learning to sim-to-real transfer and
            dual-arm manipulation.
          </p>
          <div className="hero-stats" style={{ marginTop: 28, paddingTop: 20 }}>
            <div className="stat">
              <div className="num">{researchInterests.length}</div>
              <div className="label">Research Areas</div>
            </div>
            <div className="stat">
              <div className="num">{featuredProjects.length}</div>
              <div className="label">Selected Projects</div>
            </div>
            <div className="stat">
              <div className="num">{robots.length}</div>
              <div className="label">Robot Platforms</div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head">
            <div>
              <div className="section-kicker"><span className="dash" />Focus areas</div>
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

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <div>
              <div className="section-kicker"><span className="dash" />Projects</div>
              <h2 className="section-title">Selected research projects</h2>
            </div>
          </div>
          <div className="grid-3">
            {featuredProjects.map((p, i) => (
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
    </div>
  );
}
