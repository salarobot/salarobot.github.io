import { useMemo, useState } from "react";
import { BookOpen, Award, Search } from "lucide-react";
import PageHead from "../components/PageHead";
import { SecHead } from "../components/Section";
import Closing from "../components/Closing";
import PubEntry from "../components/PubEntry";
import { splitRole } from "../utils/publications";
import { publications, service } from "../data/profile";

const filters = [
  { key: "all", label: "All" },
  { key: "paper", label: "Papers" },
  { key: "talk", label: "Talks" },
];

const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

export default function Publications() {
  const [filter, setFilter] = useState("all");
  const [q, setQ] = useState("");

  const counts = useMemo(() => ({
    all: publications.length,
    paper: publications.filter((p) => p.type === "paper").length,
    talk: publications.filter((p) => p.type === "talk").length,
  }), []);

  const visible = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return publications
      .filter((p) => filter === "all" || p.type === filter)
      .filter((p) => !needle || `${p.title} ${p.meta}`.toLowerCase().includes(needle))
      .sort((a, b) => Number(b.year) - Number(a.year));
  }, [filter, q]);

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

          <label className="search">
            <Search size={15} strokeWidth={1.5} />
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search titles and venues" aria-label="Search publications" />
          </label>

          {visible.length ? (
            <ol className="pb-list">
              {visible.map((p) => <PubEntry key={p.title} p={p} />)}
            </ol>
          ) : (
            <p className="empty-note">No publications match your search.</p>
          )}
        </div>
      </section>

      <section className="sec">
        <div className="container narrow">
          <SecHead icon={Award} eyebrow="Academic service" title="Reviewing & community" />
          <ul className="cards-3 cards-service">
            {service.map((s) => {
              const [role, detail] = splitRole(s);
              return (
                <li className="card" key={s}>
                  <span className="chip-ic"><Award size={19} strokeWidth={1.5} /></span>
                  <h3 className="card-title">{role}</h3>
                  {detail && <p className="card-text">{detail}</p>}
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
