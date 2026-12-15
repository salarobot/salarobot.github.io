import { Link } from "react-router-dom";
import { Briefcase, GraduationCap, Award, Languages as LangIcon, UserRound, Mail, Phone, FileText, UserCheck } from "lucide-react";
import {
  profile,
  education,
  experience,
  tests,
  languages,
  references,
} from "../data/profile";
import FlagChip from "../components/FlagChip";
import PageBanner from "../components/PageBanner";

const sections = [
  { id: "experience", label: "Research experience", icon: Briefcase },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "credentials", label: "Tests, certifications & languages", icon: Award },
  { id: "references", label: "References", icon: UserCheck },
];

function jumpTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function Timeline({ items, icon: Icon, titleKey }) {
  return (
    <div className="timeline">
      {items.map((e) => (
        <div className={`t-item ${e.current ? "current" : ""}`} key={e[titleKey]}>
          <div className="t-icon"><Icon size={15} strokeWidth={1.6} /></div>
          <div className="t-row">
            <div className="t-role">{e[titleKey]}</div>
            <div className="t-date">{e.date}</div>
          </div>
          <div className="t-org">{e.org}</div>
          <ul className="t-list">
            {e.details.map((d) => <li key={d}>{d}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default function About() {
  return (
    <div>
      <section className="page-hero">
        <PageBanner icon={UserRound} />
        <div className="container">
          <div className="section-kicker"><span className="dash" />About</div>
          <h1>Background &amp; credentials</h1>
          <p>
            Research experience, academic record, test scores, languages, and the people who can speak to my work.
          </p>

          <div className="about-actions">
            <Link className="btn btn-primary" to="/resume">
              <FileText size={15} strokeWidth={1.7} /> View full CV (PDF)
            </Link>
            <Link className="btn btn-outline-dark" to="/contact">
              <Mail size={15} strokeWidth={1.7} /> Get in touch
            </Link>
          </div>

          <div className="hero-stats" style={{ marginTop: 28, paddingTop: 20 }}>
            <div className="stat">
              <div className="num">{experience.length}</div>
              <div className="label">Research Roles</div>
            </div>
            <div className="stat">
              <div className="num">{education.length}</div>
              <div className="label">Degrees</div>
            </div>
            <div className="stat">
              <div className="num">{languages.length}</div>
              <div className="label">Languages</div>
            </div>
            <div className="stat">
              <div className="num">{references.length}</div>
              <div className="label">References</div>
            </div>
          </div>

          <div className="about-jump" role="navigation" aria-label="Jump to section">
            {sections.map((s) => (
              <button key={s.id} type="button" className="jump-chip" onClick={() => jumpTo(s.id)}>
                <s.icon size={13} strokeWidth={1.7} /> {s.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <div>
              <div className="section-kicker"><span className="dash" />Career</div>
              <h2 className="section-title">Research experience</h2>
            </div>
          </div>
          <Timeline items={experience} icon={Briefcase} titleKey="role" />
        </div>
      </section>

      <section id="education" className="section-tight">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="section-kicker"><span className="dash" />Academic record</div>
              <h2 className="section-title">Education</h2>
            </div>
          </div>
          <Timeline items={education} icon={GraduationCap} titleKey="degree" />
        </div>
      </section>

      <section id="credentials">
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

      <section id="references" className="section-tight">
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
                <span className="collab-relation" style={{ display: "inline-block", marginTop: 8 }}>{r.relation}</span>
                <p style={{ marginTop: 8, textAlign: "left" }}>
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
