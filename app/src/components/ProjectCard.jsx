import { useState } from "react";
import { Bot, Map, Radar, Users, LineChart, GitBranch, Cpu, Code2, Star, ArrowUpRight, Github, ExternalLink, X } from "lucide-react";
import Modal from "./Modal";

const ICONS = [Bot, Map, Radar, Users, LineChart, GitBranch, Cpu, Code2];
const MAX_DESC = 150;

function truncate(text, max) {
  if (!text || text.length <= max) return text;
  return `${text.slice(0, max - 1).trimEnd()}…`;
}

export default function ProjectCard({ title, tagline, desc, tags = [], url, homepage, stars, seed = 0 }) {
  const [open, setOpen] = useState(false);
  const Icon = ICONS[seed % ICONS.length];
  const shortDesc = truncate(desc, MAX_DESC);
  const primaryTag = tags[0];

  return (
    <>
      <div
        className="card project-card"
        role="button"
        tabIndex={0}
        onClick={() => setOpen(true)}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setOpen(true)}
      >
        <div className="project-thumb">
          <div className="thumb-icon">
            <Icon size={20} strokeWidth={1.6} />
          </div>
        </div>
        <div className="project-body">
          {tagline && <div className="project-tagline">{tagline}</div>}
          <h3 className="project-title">{title}</h3>
          {shortDesc && <p className="project-desc">{shortDesc}</p>}
          {primaryTag && (
            <div className="project-tags">
              <span className="tag">{primaryTag}</span>
            </div>
          )}
          <div className="project-foot">
            <span className="project-view-hint">View details <ArrowUpRight size={13} strokeWidth={1.8} /></span>
            {typeof stars === "number" && (
              <span className="project-stars"><Star size={12} strokeWidth={1.6} /> {stars}</span>
            )}
          </div>
        </div>
      </div>

      {open && (
        <Modal onClose={() => setOpen(false)} maxWidth={540}>
          <div className="modal-head">
            <div className="modal-title"><Icon size={18} strokeWidth={1.6} /> {title}</div>
            <button className="icon-btn" onClick={() => setOpen(false)} aria-label="Close">
              <X size={16} strokeWidth={1.8} />
            </button>
          </div>

          {tagline && <div className="project-tagline" style={{ marginBottom: 14 }}>{tagline}</div>}

          {desc && <p style={{ fontSize: 14.5, color: "var(--ink-soft)", lineHeight: 1.7 }}>{desc}</p>}

          {tags.length > 0 && (
            <div className="project-tags" style={{ marginTop: 18 }}>
              {tags.map((t) => (
                <span className="tag" key={t}>{t}</span>
              ))}
            </div>
          )}

          {typeof stars === "number" && (
            <div className="gh-stat" style={{ marginTop: 16 }}>
              <Star size={13} strokeWidth={1.6} /> {stars} stars on GitHub
            </div>
          )}

          <div style={{ display: "flex", gap: 12, marginTop: 24, flexWrap: "wrap" }}>
            {url && (
              <a className="btn btn-primary" href={url} target="_blank" rel="noreferrer">
                <Github size={15} strokeWidth={1.8} /> View on GitHub
              </a>
            )}
            {homepage && (
              <a className="btn btn-ghost" href={homepage} target="_blank" rel="noreferrer">
                <ExternalLink size={15} strokeWidth={1.8} /> Live demo
              </a>
            )}
          </div>
        </Modal>
      )}
    </>
  );
}
