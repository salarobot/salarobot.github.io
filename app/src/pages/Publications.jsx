import { Award, FileText, Mic, Sparkles, BookOpen } from "lucide-react";
import PageBanner from "../components/PageBanner";
import { publications, service } from "../data/profile";

const typeIcons = { paper: FileText, talk: Mic };

export default function Publications() {
  const featured = publications.find((p) => p.featured);
  const rest = publications.filter((p) => !p.featured);
  const paperCount = publications.filter((p) => p.type === "paper").length;
  const talkCount = publications.filter((p) => p.type === "talk").length;

  return (
    <div>
      <section className="page-hero">
        <PageBanner icon={BookOpen} />
        <div className="container">
          <div className="section-kicker"><span className="dash" />Publications</div>
          <h1>Publications &amp; talks</h1>
          <p>Peer-reviewed papers, conference talks, and academic service.</p>
          <div className="hero-stats" style={{ marginTop: 28, paddingTop: 20 }}>
            <div className="stat">
              <div className="num">{paperCount}</div>
              <div className="label">Papers</div>
            </div>
            <div className="stat">
              <div className="num">{talkCount}</div>
              <div className="label">Talks</div>
            </div>
            <div className="stat">
              <div className="num">{service.length}</div>
              <div className="label">Service Roles</div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: 820 }}>
          {featured && (
            <div className="pub-feature">
              <span className="pub-feature-year">{featured.year}</span>
              <div className="pub-feature-kicker">
                <Sparkles size={13} strokeWidth={1.8} /> Latest publication
              </div>
              <h3 className="pub-feature-title">{featured.title}</h3>
              <p className="pub-feature-meta">{featured.meta}</p>
              {featured.badge && <span className="pub-badge pub-badge-lg">{featured.badge}</span>}
            </div>
          )}

          {rest.map((p) => {
            const Icon = typeIcons[p.type] || FileText;
            return (
              <div className="pub-item" key={p.title}>
                <div className="pub-year-col">
                  <div className="pub-icon"><Icon size={16} strokeWidth={1.6} /></div>
                  <div className="pub-year">{p.year}</div>
                </div>
                <div>
                  <div className="pub-title">{p.title}</div>
                  <div className="pub-meta">{p.meta}</div>
                  {p.badge && <span className="pub-badge">{p.badge}</span>}
                </div>
              </div>
            );
          })}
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
