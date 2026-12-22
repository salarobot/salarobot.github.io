import { useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, FolderGit2, Bot, Film, X, ArrowUpRight, CalendarDays } from "lucide-react";
import Modal from "./Modal";
import { formatDate } from "../utils/format";
import { publications, featuredProjects, robots, videos } from "../data/profile";

const papers = publications.filter((p) => p.type === "paper");

// Each tile opens a popup listing what is behind the number.
const facts = [
  {
    key: "papers", icon: BookOpen, n: papers.length, label: "Papers", title: "Papers", to: "/publications", cta: "All publications",
    items: papers.map((p) => ({ title: p.title, text: p.meta, tag: p.badge ? `${p.badge} · ${p.year}` : p.year })),
  },
  {
    key: "projects", icon: FolderGit2, n: featuredProjects.length, label: "Research projects", title: "Research projects", to: "/projects", cta: "All projects",
    items: featuredProjects.map((p) => ({ title: p.title, text: p.desc, tag: p.tagline })),
  },
  {
    key: "robots", icon: Bot, n: robots.length, label: "Robot platforms", title: "Robot platforms",
    items: robots.map((r) => ({ title: r.name, text: r.detail || r.note, tag: r.note })),
  },
  {
    key: "videos", icon: Film, n: videos.length, label: "Demo videos", title: "Demo videos", to: "/videos", cta: "All videos",
    items: videos.map((v) => ({ title: v.title, text: formatDate(v.date), tag: "YouTube", href: `https://www.youtube.com/watch?v=${v.id}`, date: true })),
  },
];

export default function FactsGrid() {
  const [open, setOpen] = useState(null);
  const active = facts.find((f) => f.key === open);
  const close = () => setOpen(null);

  return (
    <>
      <ul className="facts-grid">
        {facts.map((f) => (
          <li key={f.key}>
            <button type="button" className="fact" onClick={() => setOpen(f.key)} aria-haspopup="dialog">
              <span className="chip-ic"><f.icon size={19} strokeWidth={1.5} /></span>
              <div>
                <div className="fact-num">{f.n}</div>
                <div className="fact-label">{f.label}</div>
              </div>
            </button>
          </li>
        ))}
      </ul>

      {active && (
        <Modal onClose={close} maxWidth={620}>
          <div className="modal-head">
            <h2 className="modal-title with-ico"><active.icon size={18} strokeWidth={1.6} />{active.title} <span className="fact-count">{active.n}</span></h2>
            <button type="button" className="icon-btn" onClick={close} aria-label="Close"><X size={17} strokeWidth={1.6} /></button>
          </div>
          <ol className="fact-list">
            {active.items.map((it) => (
              <li key={it.title}>
                <span className="fact-tag">{it.tag}</span>
                <h3 className="fact-item-title">
                  {it.href ? <a href={it.href} target="_blank" rel="noreferrer">{it.title}<ArrowUpRight size={14} strokeWidth={1.7} /></a> : it.title}
                </h3>
                {it.date
                  ? <p className="fact-item-text with-ico"><CalendarDays size={13} strokeWidth={1.5} />{it.text}</p>
                  : <p className="fact-item-text">{it.text}</p>}
              </li>
            ))}
          </ol>
          {active.to && (
            <div className="fact-actions">
              <Link className="btn" to={active.to} onClick={close}>{active.cta}<ArrowUpRight size={15} strokeWidth={1.6} /></Link>
            </div>
          )}
        </Modal>
      )}
    </>
  );
}
