import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Award, FileText, Mic, Sparkles, BookOpen, Landmark, CalendarDays, ArrowRight, ArrowUpRight, Layers,
} from "lucide-react";
import { publications, service } from "../data/profile";

const typeMeta = {
  paper: { icon: FileText, label: "Paper" },
  talk: { icon: Mic, label: "Talk" },
};

const filters = [
  { key: "all", label: "All", icon: Layers },
  { key: "paper", label: "Papers", icon: FileText },
  { key: "talk", label: "Talks", icon: Mic },
];

// "Author · Venue (…) · Mon YYYY" -> { lead, parts: [{ text, isDate }] }
const DATE_RE = /^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s+\d{4}$|^\d{4}$/;
function parseMeta(meta) {
  const [lead, ...rest] = meta.split(" · ").map((s) => s.trim());
  return { lead, parts: rest.map((text) => ({ text, isDate: DATE_RE.test(text) })) };
}

function badgeClass(badge) {
  return `pb-badge pb-badge-${String(badge).toLowerCase()}`;
}

function MetaChips({ meta }) {
  const { lead, parts } = parseMeta(meta);
  return (
    <>
      <div className="pb-lead">{lead}</div>
      {parts.length > 0 && (
        <div className="pb-chips">
          {parts.map((p) => (
            <span className="pb-chip" key={p.text}>
              {p.isDate ? <CalendarDays size={13} strokeWidth={1.7} /> : <Landmark size={13} strokeWidth={1.7} />}
              {p.text}
            </span>
          ))}
        </div>
      )}
    </>
  );
}

function splitRole(text) {
  const i = text.indexOf(", ");
  if (i === -1) return [text.replace(/\.$/, ""), ""];
  return [text.slice(0, i), text.slice(i + 2)];
}

export default function Publications() {
  const [filter, setFilter] = useState("all");

  const counts = useMemo(() => ({
    all: publications.length,
    paper: publications.filter((p) => p.type === "paper").length,
    talk: publications.filter((p) => p.type === "talk").length,
  }), []);

  const visible = publications.filter((p) => filter === "all" || p.type === filter);
  const featured = visible.find((p) => p.featured);
  const rest = visible.filter((p) => p !== featured);

  const byYear = useMemo(() => {
    const map = new Map();
    rest.forEach((p) => {
      if (!map.has(p.year)) map.set(p.year, []);
      map.get(p.year).push(p);
    });
    return [...map.entries()].sort((a, b) => b[0] - a[0]);
  }, [rest]);

  const FeatIcon = featured ? (typeMeta[featured.type] || typeMeta.paper).icon : FileText;

  return (
    <div className="pb-page">
      {/* ---------------- Hero ---------------- */}
      <section className="pb-hero">
        <div className="container">
          <div className="pb-hero-kicker"><BookOpen size={14} strokeWidth={1.7} /> Publications</div>
          <h1>Publications <span>&amp;</span> talks</h1>
          <p>Peer-reviewed papers, conference talks, and academic service.</p>

          <div className="pb-stats">
            <div className="pb-stat">
              <div className="pb-stat-num">{counts.paper}</div>
              <div className="pb-stat-label"><FileText size={13} strokeWidth={1.7} /> Papers</div>
            </div>
            <div className="pb-stat">
              <div className="pb-stat-num">{counts.talk}</div>
              <div className="pb-stat-label"><Mic size={13} strokeWidth={1.7} /> Talks</div>
            </div>
            <div className="pb-stat">
              <div className="pb-stat-num">{service.length}</div>
              <div className="pb-stat-label"><Award size={13} strokeWidth={1.7} /> Service roles</div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Filter bar ---------------- */}
      <div className="pb-filterbar">
        <div className="container pb-filterbar-inner">
          <div className="pb-seg" role="tablist" aria-label="Filter publications">
            {filters.map((f) => (
              <button
                key={f.key}
                type="button"
                role="tab"
                aria-selected={filter === f.key}
                className={`pb-seg-btn ${filter === f.key ? "active" : ""}`}
                onClick={() => setFilter(f.key)}
              >
                <f.icon size={14} strokeWidth={1.7} /> {f.label}
                <span className="pb-seg-count">{counts[f.key]}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ---------------- Spotlight + timeline ---------------- */}
      <section className="pb-main">
        <div className="container">
          {featured && (
            <article className="pb-spotlight">
              <div className="pb-spot-year" aria-hidden="true">{featured.year}</div>
              <div className="pb-spot-body">
                <div className="pb-spot-top">
                  <span className="pb-spot-kicker"><Sparkles size={13} strokeWidth={1.8} /> Latest publication</span>
                  {featured.badge && <span className={`${badgeClass(featured.badge)} pb-badge-lg`}>{featured.badge}</span>}
                </div>
                <h2 className="pb-spot-title">{featured.title}</h2>
                <MetaChips meta={featured.meta} />
                <div className="pb-spot-type"><FeatIcon size={14} strokeWidth={1.7} /> {(typeMeta[featured.type] || typeMeta.paper).label} · {featured.year}</div>
              </div>
            </article>
          )}

          {byYear.length > 0 && (
            <div className="pb-timeline">
              {byYear.map(([year, items]) => (
                <div className="pb-year-group" key={year}>
                  <div className="pb-year-label"><span>{year}</span></div>
                  <div className="pb-year-items">
                    {items.map((p) => {
                      const { icon: Icon, label } = typeMeta[p.type] || typeMeta.paper;
                      return (
                        <article className="pb-card" key={p.title}>
                          <span className="pb-dot" aria-hidden="true" />
                          <div className="pb-card-top">
                            <span className="pb-type"><Icon size={13} strokeWidth={1.7} /> {label}</span>
                            {p.badge && <span className={badgeClass(p.badge)}>{p.badge}</span>}
                          </div>
                          <h3 className="pb-card-title">{p.title}</h3>
                          <MetaChips meta={p.meta} />
                        </article>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ---------------- Service ---------------- */}
      <section className="pb-service">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="section-kicker"><span className="dash" />Academic service</div>
              <h2 className="section-title">Reviewing &amp; community</h2>
            </div>
          </div>
          <div className="pb-service-grid">
            {service.map((s, i) => {
              const [role, detail] = splitRole(s);
              return (
                <div className="pb-service-card" key={s}>
                  <div className="pb-service-top">
                    <span className="pb-service-ic"><Award size={17} strokeWidth={1.6} /></span>
                    <span className="pb-service-no">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <div className="pb-service-role">{role}</div>
                  {detail && <div className="pb-service-detail">{detail}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------------- CTA ---------------- */}
      <section className="pb-cta-wrap">
        <div className="container">
          <div className="contact-band">
            <div className="contact-band-inner">
              <div>
                <h2 style={{ fontSize: 28 }}>Want to collaborate or review a draft?</h2>
                <p style={{ marginTop: 12, maxWidth: "52ch" }}>
                  I'm open to joint papers, benchmarks and research discussions in reinforcement learning and humanoid robotics.
                </p>
              </div>
              <div className="contact-links">
                <Link className="btn btn-primary" to="/contact">Get in touch <ArrowRight size={15} strokeWidth={1.8} /></Link>
                <Link className="btn btn-ghost" to="/projects">See the code <ArrowUpRight size={15} strokeWidth={1.8} /></Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
