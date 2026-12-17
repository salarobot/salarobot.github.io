import { useMemo, useState } from "react";
import {
  BookOpen, FileText, Mic, UserRound, Landmark, CalendarDays, Quote, Copy, Check, Award, Search,
} from "lucide-react";
import PageHead from "../components/PageHead";
import Closing from "../components/Closing";
import useCopy from "../hooks/useCopy";
import { publications, service } from "../data/profile";

const typeMeta = {
  paper: { label: "Paper", icon: FileText },
  talk: { label: "Talk", icon: Mic },
};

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

// BibTeX built only from the fields shown on this page.
function toBibtex(p) {
  const { lead, venue, date } = parseMeta(p.meta);
  const firstWord = p.title.toLowerCase().replace(/[^a-z0-9\s]/g, "").split(/\s+/).find((w) => w.length > 3) || "work";
  const key = `mokhtarilaleh${p.year}${firstWord}`;
  const author = "Mokhtari Laleh, Salar";
  const rows = [["author", author], ["title", p.title]];
  if (p.type === "talk") {
    rows.push(["year", p.year], ["note", [lead, date].filter(Boolean).join(", ")]);
    return `@misc{${key},\n${rows.map(([k, v]) => `  ${k} = {${v}}`).join(",\n")}\n}`;
  }
  rows.push(["booktitle", venue], ["year", p.year]);
  if (String(p.badge).toLowerCase() === "accepted") rows.push(["note", "Accepted"]);
  return `@inproceedings{${key},\n${rows.map(([k, v]) => `  ${k} = {${v}}`).join(",\n")}\n}`;
}

function PubEntry({ p }) {
  const [open, setOpen] = useState(false);
  const bib = useMemo(() => toBibtex(p), [p]);
  const [copied, copy] = useCopy(bib);
  const { lead, venue, date } = parseMeta(p.meta);
  const { label, icon: TypeIcon } = typeMeta[p.type] || typeMeta.paper;
  const showBadge = p.badge && p.badge.toLowerCase() !== label.toLowerCase();

  return (
    <li className={`pb-entry ${p.featured ? "pb-entry-featured" : ""}`}>
      <div className="pb-entry-year">{p.year}</div>
      <div className="pb-entry-body">
        <div className="pb-entry-tags">
          <span className="with-ico"><TypeIcon size={13} strokeWidth={1.5} />{label}</span>
          {showBadge && <span className={`pb-status pb-status-${String(p.badge).toLowerCase()}`}>{p.badge}</span>}
          {p.featured && <span className="pb-latest">Latest</span>}
        </div>
        <h2 className="pb-entry-title">{p.title}</h2>
        <div className="pb-entry-lead with-ico"><UserRound size={14} strokeWidth={1.5} />{lead}</div>
        {venue && <div className="pb-entry-venue with-ico"><Landmark size={14} strokeWidth={1.5} /><em>{venue}</em></div>}
        {date && <div className="pb-entry-venue with-ico"><CalendarDays size={14} strokeWidth={1.5} />{date}</div>}

        <div className="pb-actions">
          <button type="button" className="mini-link" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            <Quote size={13} strokeWidth={1.5} />{open ? "Hide citation" : "Cite"}
          </button>
        </div>

        {open && (
          <div className="cite">
            <pre>{bib}</pre>
            <button type="button" className="mini-link" onClick={copy}>
              {copied ? <Check size={13} strokeWidth={1.5} /> : <Copy size={13} strokeWidth={1.5} />}{copied ? "Copied" : "Copy BibTeX"}
            </button>
          </div>
        )}
      </div>
    </li>
  );
}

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
          <div className="sec-head">
            <div>
              <div className="eyebrow"><Award size={14} strokeWidth={1.5} />Academic service</div>
              <h2>Reviewing &amp; community</h2>
            </div>
          </div>
          <ul className="rows">
            {service.map((s) => {
              const [role, detail] = splitRole(s);
              return (
                <li key={s}>
                  <span className="rows-key"><Award size={17} strokeWidth={1.5} />{role}</span>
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
