import { ArrowUpRight, Star } from "lucide-react";
import { formatDate } from "../utils/format";

export default function ProjectEntry({ title, tagline, desc, tags = [], url, stars, updated }) {
  return (
    <li className="entry">
      <div className="entry-side">{tagline}</div>
      <div className="entry-body">
        <h3 className="entry-title">
          <a href={url} target="_blank" rel="noreferrer">
            {title}
            <ArrowUpRight size={15} strokeWidth={1.6} />
          </a>
        </h3>
        {desc && <p className="entry-text">{desc}</p>}
        <div className="entry-meta">
          {tags.length > 0 && <span>{tags.join(", ")}</span>}
          {stars > 0 && <span className="with-ico"><Star size={12} strokeWidth={1.5} />{stars}</span>}
          {updated && <span>Updated {formatDate(updated, { year: "numeric", month: "short" })}</span>}
        </div>
      </div>
    </li>
  );
}
