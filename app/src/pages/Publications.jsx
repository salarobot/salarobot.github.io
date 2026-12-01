import { publications, service } from "../data/profile";

export default function Publications() {
  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <div className="section-kicker" style={{ color: "var(--teal-400)" }}>Publications</div>
          <h1>Publications &amp; talks</h1>
          <p>Peer-reviewed papers, conference talks, and academic service.</p>
        </div>
      </section>

      <section>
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

      <section className="section-tight" style={{ background: "var(--paper-dim)" }}>
        <div className="container" style={{ maxWidth: 820 }}>
          <div className="section-kicker">Academic service</div>
          <h2 className="section-title" style={{ marginBottom: 20 }}>Reviewing &amp; community</h2>
          <ul>
            {service.map((s) => (
              <li key={s} style={{ fontSize: 14.5, color: "var(--ink-soft)", padding: "10px 0", borderBottom: "1px solid var(--border)" }}>
                {s}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
