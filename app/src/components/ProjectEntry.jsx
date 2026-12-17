import { ArrowUpRight, Star, Clock, Tag } from "lucide-react";
import ProjectCover from "./ProjectCover";
import { formatDate } from "../utils/format";

export default function ProjectEntry({ title, tagline, desc, tags = [], url, stars, updated, cover }) {
  return (
    <li className="proj">
      <a className="proj-link" href={url} target="_blank" rel="noreferrer">
        <ProjectCover cover={cover} seed={title} />
        <div className="proj-body">
          <div className="proj-top">
            <span className="pill">{tagline}</span>
            {stars > 0 && <span className="proj-stars"><Star size={13} strokeWidth={1.6} />{stars}</span>}
          </div>
          <h3 className="proj-title">
            {title}
            <ArrowUpRight size={16} strokeWidth={1.6} />
          </h3>
          {desc && <p className="proj-text">{desc}</p>}
          {tags.length > 0 && (
            <div className="proj-tags">
              {tags.map((t) => <span key={t} className="with-ico"><Tag size={11} strokeWidth={1.6} />{t}</span>)}
            </div>
          )}
          {updated && (
            <div className="proj-meta"><Clock size={13} strokeWidth={1.5} />Updated {formatDate(updated, { year: "numeric", month: "short" })}</div>
          )}
        </div>
      </a>
    </li>
  );
}
