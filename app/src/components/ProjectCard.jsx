import { Bot, Map, Radar, Users, LineChart, GitBranch, Cpu, Code2, Star, ArrowUpRight } from "lucide-react";

const ICONS = [Bot, Map, Radar, Users, LineChart, GitBranch, Cpu, Code2];
const MAX_DESC = 150;

function truncate(text, max) {
  if (!text || text.length <= max) return text;
  return `${text.slice(0, max - 1).trimEnd()}…`;
}

export default function ProjectCard({ title, tagline, desc, tags = [], url, homepage, stars, seed = 0 }) {
  const Icon = ICONS[seed % ICONS.length];
  const shortDesc = truncate(desc, MAX_DESC);

  return (
    <div className="card project-card">
      <div className="project-thumb">
        <div className="thumb-icon">
          <Icon size={20} strokeWidth={1.6} />
        </div>
      </div>
      <div className="project-body">
        {tagline && <div className="project-tagline">{tagline}</div>}
        <h3 className="project-title">{title}</h3>
        {shortDesc && <p className="project-desc">{shortDesc}</p>}
        {tags.length > 0 && (
          <div className="project-tags">
            {tags.map((t) => (
              <span className="tag" key={t}>{t}</span>
            ))}
          </div>
        )}
        <div className="project-foot">
          {url ? (
            <a href={url} target="_blank" rel="noreferrer">Code <ArrowUpRight size={13} strokeWidth={1.8} /></a>
          ) : <span />}
          {homepage && (
            <a href={homepage} target="_blank" rel="noreferrer">Demo <ArrowUpRight size={13} strokeWidth={1.8} /></a>
          )}
          {typeof stars === "number" && (
            <span className="project-stars"><Star size={12} strokeWidth={1.6} /> {stars}</span>
          )}
        </div>
      </div>
    </div>
  );
}
