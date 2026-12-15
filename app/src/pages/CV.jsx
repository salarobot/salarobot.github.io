import { Link } from "react-router-dom";
import { Briefcase, GraduationCap, School, Wrench, Code2, BrainCircuit, Target, Bot, Compass, Languages as LangIcon, Award, Mail, Phone, UserRound, FileText } from "lucide-react";
import {
  profile,
  education,
  experience,
  teaching,
  skills,
  additionalProjects,
  tests,
  languages,
  references,
} from "../data/profile";
import FlagChip from "../components/FlagChip";
import PageBanner from "../components/PageBanner";

const skillIcons = [Code2, BrainCircuit, Target, Bot, Compass, Wrench];

export default function CV() {
  return (
    <div>
      <section className="page-hero">
        <PageBanner icon={FileText} />
        <div className="container">
          <div className="section-kicker"><span className="dash" />Curriculum Vitae</div>
          <h1>Experience &amp; education</h1>
          <p>Research roles, teaching, technical skills, and full academic record.</p>
          <Link className="btn btn-primary" to="/resume" target="_blank" rel="noreferrer" style={{ marginTop: 22 }}>
            <FileText size={15} strokeWidth={1.7} /> View full PDF
          </Link>
          <div className="hero-stats" style={{ marginTop: 28, paddingTop: 20 }}>
            <div className="stat">
              <div className="num">{experience.length}</div>
              <div className="label">Roles</div>
            </div>
            <div className="stat">
              <div className="num">{education.length}</div>
              <div className="label">Degrees</div>
            </div>
            <div className="stat">
              <div className="num">{teaching.length}</div>
              <div className="label">Courses Taught</div>
            </div>
            <div className="stat">
              <div className="num">{references.length}</div>
              <div className="label">References</div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <div>
              <div className="section-kicker"><span className="dash" />Career</div>
              <h2 className="section-title">Research experience</h2>
            </div>
          </div>
          <div className="timeline">
            {experience.map((e) => (
              <div className={`t-item ${e.current ? "current" : ""}`} key={e.role}>
                <div className="t-icon"><Briefcase size={15} strokeWidth={1.6} /></div>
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
              <div className="section-kicker"><span className="dash" />Teaching</div>
              <h2 className="section-title">Teaching &amp; academic service</h2>
            </div>
          </div>
          <div className="timeline">
            {teaching.map((t) => (
              <div className="t-item" key={t.title}>
                <div className="t-icon"><School size={15} strokeWidth={1.6} /></div>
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

      <section className="section-tight">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="section-kicker"><span className="dash" />Toolkit</div>
              <h2 className="section-title">Technical skills</h2>
            </div>
          </div>
          <div className="card" style={{ padding: "6px 28px" }}>
            {skills.map((s, i) => {
              const Icon = skillIcons[i % skillIcons.length];
              return (
                <div className="skill-row" key={s.label}>
                  <div className="skill-label"><span className="sk-ic"><Icon size={14} strokeWidth={1.6} /></span>{s.label}</div>
                  <div className="skill-value">{s.value}</div>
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
              <div className="section-kicker"><span className="dash" />Beyond robotics</div>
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

      <section className="section-tight">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="section-kicker"><span className="dash" />Credentials</div>
              <h2 className="section-title">Tests, certifications &amp; languages</h2>
            </div>
          </div>
          <div className="grid-2">
            <div className="card" style={{ padding: "24px 26px" }}>
              <h4 style={{ fontSize: 15, marginBottom: 14, display: "flex", alignItems: "center", gap: 10 }}>
                <Award size={15} strokeWidth={1.6} color="var(--navy)" /> Tests &amp; certifications
              </h4>
              <ul>
                {tests.map((t) => (
                  <li key={t} style={{ fontSize: 13.8, color: "var(--ink-soft)", padding: "10px 0", borderBottom: "1px solid var(--border)" }}>{t}</li>
                ))}
              </ul>
            </div>
            <div className="card" style={{ padding: "24px 26px" }}>
              <h4 style={{ fontSize: 15, marginBottom: 14, display: "flex", alignItems: "center", gap: 10 }}>
                <LangIcon size={15} strokeWidth={1.6} color="var(--navy)" /> Languages
              </h4>
              <ul>
                {languages.map((l) => (
                  <li key={l.name} style={{ display: "flex", alignItems: "center", gap: 12, padding: "9px 0", borderBottom: "1px solid var(--border)" }}>
                    <FlagChip flag={l.flag} size={18} />
                    <span style={{ fontSize: 13.8, fontWeight: 600, textAlign: "left" }}>{l.name}</span>
                    <span style={{ fontSize: 12.5, color: "var(--muted)", marginLeft: "auto", fontFamily: "var(--mono)" }}>{l.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="section-kicker"><span className="dash" />Recommendations</div>
              <h2 className="section-title">References</h2>
            </div>
          </div>
          <div className="grid-2">
            {references.map((r) => (
              <div className="card interest-card" key={r.name}>
                {r.photo ? (
                  <img src={r.photo} alt={r.name} className="ref-photo" />
                ) : (
                  <div className="icon-wrap"><UserRound size={18} strokeWidth={1.6} /></div>
                )}
                <h4>{r.name}</h4>
                <p style={{ marginTop: 6, textAlign: "left" }}>
                  {r.title}<br />
                  {r.dept}<br />
                  {r.org}
                </p>
                <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
                  <a className="icon-btn" href={`mailto:${r.email}`} title={r.email}>
                    <Mail size={15} strokeWidth={1.6} />
                  </a>
                  <a className="icon-btn" href={`tel:${r.phone.replace(/[^+\d]/g, "")}`} title={r.phone}>
                    <Phone size={15} strokeWidth={1.6} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
