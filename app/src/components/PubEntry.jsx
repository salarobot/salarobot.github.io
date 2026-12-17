import { useMemo, useState } from "react";
import { FileText, Mic, UserRound, Landmark, CalendarDays, Quote, Copy, Check, Github, Link2, Presentation } from "lucide-react";
import useCopy from "../hooks/useCopy";
import { parseMeta, toBibtex } from "../utils/publications";

const linkIcons = { pdf: FileText, code: Github, doi: Link2, slides: Presentation };

const typeMeta = {
  paper: { label: "Paper", icon: FileText },
  talk: { label: "Talk", icon: Mic },
};

export default function PubEntry({ p }) {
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
          {(p.links || []).map((l) => {
            const LinkIcon = linkIcons[l.type] || Link2;
            return <a key={l.href} className="mini-link" href={l.href} target="_blank" rel="noreferrer"><LinkIcon size={13} strokeWidth={1.5} />{l.label}</a>;
          })}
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
