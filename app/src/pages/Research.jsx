import ProjectCard from "../components/ProjectCard";
import { featuredProjects, researchInterests, profile } from "../data/profile";

export default function Research() {
  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <div className="section-kicker" style={{ color: "var(--teal-400)" }}>Research</div>
          <h1>Selected research &amp; thesis work</h1>
          <p>{profile.thesis}</p>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head">
            <div>
              <div className="section-kicker">Focus areas</div>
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

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <div>
              <div className="section-kicker">Projects</div>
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
