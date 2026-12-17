import { useState } from "react";
import { ArrowUpRight, Star, Clock, Tag, X, Github, Maximize2, Trophy } from "lucide-react";
import Modal from "./Modal";
import ProjectCover from "./ProjectCover";
import { formatDate } from "../utils/format";

const WORD_LIMIT = 20;

// First `limit` words of a text; `cut` tells whether anything was left out.
function excerpt(text = "", limit = WORD_LIMIT) {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length <= limit) return { text: words.join(" "), cut: false };
  return { text: `${words.slice(0, limit).join(" ").replace(/[.,;:—-]+$/, "")}…`, cut: true };
}

function isProfileLink(url) {
  try { return new URL(url).pathname.split("/").filter(Boolean).length < 2; } catch { return false; }
}

export default function ProjectEntry({ title, tagline, desc, tags = [], url, stars, updated, cover, gold = false }) {
  const [open, setOpen] = useState(false);
  const short = excerpt(desc);
  const updatedLabel = updated && formatDate(updated, { year: "numeric", month: "short" });

  return (
    <li className={`proj${gold ? " is-gold" : ""}`}>
      <button type="button" className="proj-link" onClick={() => setOpen(true)} aria-haspopup="dialog">
        <ProjectCover cover={cover} seed={title} />
        {gold && <span className="gold-ribbon"><Trophy size={13} strokeWidth={1.8} />Most starred</span>}
        <div className="proj-body">
          <div className="proj-top">
            <span className="pill">{tagline}</span>
            {stars > 0 && <span className="proj-stars"><Star size={13} strokeWidth={1.6} />{stars}</span>}
          </div>
          <h3 className="proj-title">{title}</h3>
          {desc && <p className="proj-text">{short.text}</p>}
          {tags.length > 0 && (
            <div className="proj-tags">
              {tags.map((t) => <span key={t} className="with-ico"><Tag size={11} strokeWidth={1.6} />{t}</span>)}
            </div>
          )}
          <div className="proj-foot">
            {updatedLabel ? <span className="proj-meta"><Clock size={13} strokeWidth={1.5} />Updated {updatedLabel}</span> : <span />}
            <span className="proj-more">{short.cut ? "Read more" : "Details"}<Maximize2 size={12} strokeWidth={1.7} /></span>
          </div>
        </div>
      </button>

      {open && (
        <Modal onClose={() => setOpen(false)} maxWidth={640}>
          <div className={`proj-modal${gold ? " is-gold" : ""}`}>
            <button type="button" className="icon-btn proj-modal-close" onClick={() => setOpen(false)} aria-label="Close"><X size={17} strokeWidth={1.6} /></button>
            <ProjectCover cover={cover} seed={title} />
            {gold && <span className="gold-ribbon"><Trophy size={13} strokeWidth={1.8} />Most starred</span>}
            <div className="proj-modal-body">
              <div className="proj-top">
                <span className="pill">{tagline}</span>
                {stars > 0 && <span className="proj-stars"><Star size={13} strokeWidth={1.6} />{stars}</span>}
              </div>
              <h2 className="proj-modal-title">{title}</h2>
              {desc && <p className="proj-modal-text">{desc}</p>}
              {tags.length > 0 && (
                <div className="proj-tags">
                  {tags.map((t) => <span key={t} className="with-ico"><Tag size={11} strokeWidth={1.6} />{t}</span>)}
                </div>
              )}
              <div className="proj-modal-actions">
                <a className="btn" href={url} target="_blank" rel="noreferrer">
                  <Github size={16} strokeWidth={1.6} />{isProfileLink(url) ? "Open GitHub profile" : "Open repository"}<ArrowUpRight size={15} strokeWidth={1.6} />
                </a>
                {updatedLabel && <span className="proj-meta"><Clock size={13} strokeWidth={1.5} />Updated {updatedLabel}</span>}
              </div>
            </div>
          </div>
        </Modal>
      )}
    </li>
  );
}
