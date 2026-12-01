import {
  profile,
  education,
  experience,
  teaching,
  skills,
  additionalProjects,
  tests,
  languages,
} from "../data/profile";

export default function CV() {
  return (
    <div>
      <section className="page-hero">
        <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 20 }}>
          <div>
            <div className="section-kicker" style={{ color: "var(--teal-400)" }}>Curriculum Vitae</div>
            <h1>Experience &amp; education</h1>
            <p>Research roles, teaching, technical skills, and full academic record.</p>
          </div>
          <a className="btn btn-primary" href={profile.cvPath} target="_blank" rel="noreferrer">Download full PDF ↓</a>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head">
            <div>
              <div className="section-kicker">Career</div>
              <h2 className="section-title">Research experience</h2>
            </div>
          </div>
          <div className="timeline">
            {experience.map((e) => (
              <div className={`t-item ${e.current ? "current" : ""}`} key={e.role}>
                <div className="t-row">
                  <div className="t-role">{e.role}</div>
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

      <section className="section-tight" style={{ background: "var(--paper-dim)" }}>
        <div className="container">
          <div className="section-head">
            <div>
              <div className="section-kicker">Academic record</div>
              <h2 className="section-title">Education</h2>
            </div>
          </div>
          <div className="timeline">
            {education.map((e) => (
              <div className="t-item" key={e.degree}>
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
              <div className="section-kicker">Teaching</div>
              <h2 className="section-title">Teaching &amp; academic service</h2>
            </div>
          </div>
          <div className="timeline">
            {teaching.map((t) => (
              <div className="t-item" key={t.title}>
                <div className="t-row">
                  <div className="t-role" style={{ fontSize: 15 }}>{t.title}</div>
                  <div className="t-date">{t.date}</div>
                </div>
                <div className="t-org">{t.org}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-tight" style={{ background: "var(--paper-dim)" }}>
        <div className="container">
          <div className="section-head">
            <div>
              <div className="section-kicker">Toolkit</div>
              <h2 className="section-title">Technical skills</h2>
            </div>
          </div>
          <div className="card" style={{ padding: "6px 26px" }}>
            {skills.map((s) => (
              <div className="skill-row" key={s.label}>
                <div className="skill-label">{s.label}</div>
                <div className="skill-value">{s.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head">
            <div>
              <div className="section-kicker">Beyond robotics</div>
              <h2 className="section-title">Additional AI &amp; research projects</h2>
            </div>
          </div>
          <div className="grid-2">
            {additionalProjects.map((a) => (
              <div className="card interest-card" key={a.label}>
                <h4>{a.label}</h4>
                <p>{a.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-tight" style={{ background: "var(--paper-dim)" }}>
        <div className="container">
          <div className="section-head">
            <div>
              <div className="section-kicker">Credentials</div>
              <h2 className="section-title">Tests, certifications &amp; languages</h2>
            </div>
          </div>
          <div className="grid-2">
            <div className="card" style={{ padding: "20px 24px" }}>
              <h4 style={{ fontSize: 15, marginBottom: 10 }}>Tests &amp; certifications</h4>
              <ul>
                {tests.map((t) => (
                  <li key={t} style={{ fontSize: 13.8, color: "var(--ink-soft)", padding: "8px 0", borderBottom: "1px solid var(--border)" }}>{t}</li>
                ))}
              </ul>
            </div>
            <div className="card" style={{ padding: "20px 24px" }}>
              <h4 style={{ fontSize: 15, marginBottom: 10 }}>Languages</h4>
              <p style={{ fontSize: 13.8, color: "var(--ink-soft)" }}>{languages}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
