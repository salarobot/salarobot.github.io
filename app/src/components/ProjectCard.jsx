import { Bot, Map, GitBranch, Radar, Users, LineChart, Cpu, Code2, Star, ArrowUpRight } from "lucide-react";

const ICONS = [Bot, Map, Radar, Users, LineChart, GitBranch, Cpu, Code2];
const GRADIENTS = [
  "linear-gradient(135deg, rgba(139,92,246,0.5), rgba(34,211,238,0.15))",
  "linear-gradient(135deg, rgba(244,114,182,0.5), rgba(251,146,60,0.15))",
  "linear-gradient(135deg, rgba(34,211,238,0.5), rgba(139,92,246,0.15))",
  "linear-gradient(135deg, rgba(163,230,53,0.4), rgba(34,211,238,0.15))",
];

export default function ProjectCard({ title, tagline, desc, tags = [], url, homepage, stars, seed = 0 }) {
  const Icon = ICONS[seed % ICONS.length];
  const grad = GRADIENTS[seed % GRADIENTS.length];

  return (
    <div className="card project-card">
      <div className="project-thumb">
        <div style={{ position: "absolute", inset: 0, background: grad, opacity: 0.6 }} />
        <div className="thumb-icon">
          <Icon size={26} strokeWidth={1.8} color="#fff" />
        </div>
      </div>
      <div className="project-body">
        {tagline && <div className="project-tagline">{tagline}</div>}
        <h3 className="project-title">{title}</h3>
        {desc && <p className="project-desc">{desc}</p>}
        {tags.length > 0 && (
          <div className="project-tags">
            {tags.map((t) => (
              <span className="tag" key={t}>{t}</span>
            ))}
          </div>
        )}
        <div className="project-foot">
          {url ? (
            <a href={url} target="_blank" rel="noreferrer">Code <ArrowUpRight size={14} /></a>
          ) : <span />}
          {homepage && (
            <a href={homepage} target="_blank" rel="noreferrer">Demo <ArrowUpRight size={14} /></a>
          )}
          {typeof stars === "number" && (
            <span className="project-stars"><Star size={12} fill="currentColor" /> {stars}</span>
          )}
        </div>
      </div>
    </div>
  );
}
