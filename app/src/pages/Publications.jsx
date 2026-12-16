import { useMemo, useState } from "react";
import { BookOpen, Users } from "lucide-react";
import PageHead from "../components/PageHead";
import Closing from "../components/Closing";
import { publications, service } from "../data/profile";

const typeLabel = { paper: "Paper", talk: "Talk" };

const filters = [
  { key: "all", label: "All" },
  { key: "paper", label: "Papers" },
  { key: "talk", label: "Talks" },
];

// "Author · Venue (…) · Mon YYYY" -> { lead, venue, date }
const DATE_RE = /^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s+\d{4}$|^\d{4}$/;
function parseMeta(meta) {
  const [lead, ...rest] = meta.split(" · ").map((s) => s.trim());
  const date = rest.find((r) => DATE_RE.test(r));
  const venue = rest.filter((r) => r !== date).join(", ");
  return { lead, venue, date };
}

function splitRole(text) {
  const i = text.indexOf(", ");
  if (i === -1) return [text.replace(/\.$/, ""), ""];
  return [text.slice(0, i), text.slice(i + 2)];
}

const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

export default function Publications() {
  const [filter, setFilter] = useState("all");

  const counts = useMemo(() => ({
    all: publications.length,
    paper: publications.filter((p) => p.type === "paper").length,
    talk: publications.filter((p) => p.type === "talk").length,
  }), []);

  const visible = useMemo(
    () => publications
      .filter((p) => filter === "all" || p.type === filter)
      .sort((a, b) => Number(b.year) - Number(a.year)),
    [filter],
  );

  return (
    <div>
      <PageHead
        icon={BookOpen}
        eyebrow="Publications"
        title="Publications & talks"
        subtitle="Peer-reviewed papers, conference talks, and academic service."
        stats={[plural(counts.paper, "paper"), plural(counts.talk, "talk"), plural(service.length, "service role")]}
      />

      <section>
        <div className="container narrow">
          <nav className="tabs" role="tablist" aria-label="Filter publications">
            {filters.map((f) => (
              <button
                key={f.key}
                type="button"
                role="tab"
                aria-selected={filter === f.key}
                className={`tab ${filter === f.key ? "active" : ""}`}
                onClick={() => setFilter(f.key)}
              >
                {f.label}<sup>{counts[f.key]}</sup>
              </button>
            ))}
          </nav>

          <ol className="pb-list">
            {visible.map((p) => {
              const { lead, venue, date } = parseMeta(p.meta);
              return (
                <li className={`pb-entry ${p.featured ? "pb-entry-featured" : ""}`} key={p.title}>
                  <div className="pb-entry-year">{p.year}</div>
                  <div className="pb-entry-body">
                    <div className="pb-entry-tags">
                      <span>{typeLabel[p.type] || "Paper"}</span>
                      {p.badge && p.badge.toLowerCase() !== (typeLabel[p.type] || "").toLowerCase() && <span className={`pb-status pb-status-${String(p.badge).toLowerCase()}`}>{p.badge}</span>}
                      {p.featured && <span className="pb-latest">Latest</span>}
                    </div>
                    <h2 className="pb-entry-title">{p.title}</h2>
                    <div className="pb-entry-lead">{lead}</div>
                    {(venue || date) && (
                      <div className="pb-entry-venue">
                        {venue && <em>{venue}</em>}
                        {venue && date && <span className="pb-sep">·</span>}
                        {date && <span>{date}</span>}
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="sec">
        <div className="container narrow">
          <div className="sec-head">
            <div>
              <div className="eyebrow"><Users size={13} strokeWidth={1.5} />Academic service</div>
              <h2>Reviewing &amp; community</h2>
            </div>
          </div>
          <ul className="rows">
            {service.map((s) => {
              const [role, detail] = splitRole(s);
              return (
                <li key={s}>
                  <span className="rows-key">{role}</span>
                  {detail && <span className="rows-val">{detail}</span>}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <Closing text="Interested in collaborating, or have a question about this work?" />
    </div>
  );
}
