import { profile } from "../data/profile";

const links = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { label: "GitHub — salarrobot", href: "https://github.com/salarrobot" },
  { label: "GitHub — salarobot", href: "https://github.com/salarobot" },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "Website", value: profile.website, href: `https://${profile.website}` },
];

export default function Contact() {
  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <div className="section-kicker" style={{ color: "var(--teal-400)" }}>Contact</div>
          <h1>Get in touch</h1>
          <p>I'm always open to discussing robot learning, humanoid control, and research collaboration.</p>
        </div>
      </section>

      <section>
        <div className="container" style={{ maxWidth: 760 }}>
          <div className="card" style={{ padding: 36 }}>
            <div className="grid-2" style={{ gap: 18 }}>
              <div>
                <div className="skill-label">Location</div>
                <p style={{ marginTop: 6, fontSize: 15 }}>{profile.location}</p>
              </div>
              <div>
                <div className="skill-label">Phone</div>
                <p style={{ marginTop: 6, fontSize: 15 }}>{profile.phone}</p>
              </div>
            </div>

            <div style={{ marginTop: 30 }}>
              <div className="skill-label" style={{ marginBottom: 14 }}>Channels</div>
              <div className="social-grid">
                {links.map((l) => (
                  <a key={l.label} className="social-pill" href={l.href} target="_blank" rel="noreferrer">
                    {l.label} {l.value ? `· ${l.value}` : ""} ↗
                  </a>
                ))}
              </div>
            </div>

            <div style={{ marginTop: 30 }}>
              <a className="btn btn-primary" href={`mailto:${profile.email}`}>Email me →</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
