import { Award } from "lucide-react";
import { publications, service } from "../data/profile";

export default function Publications() {
  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <div className="section-kicker"><span className="dash" />Publications</div>
          <h1>Publications &amp; talks</h1>
          <p>Peer-reviewed papers, conference talks, and academic service.</p>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: 820 }}>
          {publications.map((p) => (
            <div className="pub-item" key={p.title}>
              <div className="pub-year">{p.year}</div>
              <div>
                <div className="pub-title">{p.title}</div>
                <div className="pub-meta">{p.meta}</div>
                {p.badge && <span className="pub-badge">{p.badge}</span>}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section-tight">
        <div className="container" style={{ maxWidth: 820 }}>
          <div className="section-kicker"><span className="dash" />Academic service</div>
          <h2 className="section-title" style={{ marginBottom: 24 }}>Reviewing &amp; community</h2>
          <ul>
            {service.map((s) => (
              <li key={s} style={{ display: "flex", gap: 12, fontSize: 14.5, color: "var(--ink-soft)", padding: "14px 0", borderBottom: "1px solid var(--border)" }}>
                <Award size={14} strokeWidth={1.6} color="var(--navy)" style={{ flexShrink: 0, marginTop: 2 }} />
                {s}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
