function ThumbIcon({ seed = 0 }) {
  const icons = [
    <path key="a" d="M12 38 L24 18 L36 38 Z M24 18 V10 M18 44h12" />,
    <path key="b" d="M10 24h10v10H10zM28 24h10v10H28zM20 29h8" />,
    <path key="c" d="M24 12a12 12 0 1 0 .001 0zM24 20v4l5 3" />,
    <path key="d" d="M14 34c4-14 16-14 20 0M18 34v4h12v-4" />,
  ];
  return (
    <svg width="64" height="56" viewBox="0 0 48 48" stroke="#5eead4" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round">
      {icons[seed % icons.length]}
    </svg>
  );
}

export default function ProjectCard({ title, tagline, desc, tags = [], url, homepage, stars, seed = 0 }) {
  return (
    <div className="card project-card">
      <div className="project-thumb">
        <ThumbIcon seed={seed} />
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
            <a href={url} target="_blank" rel="noreferrer">Code ↗</a>
          ) : <span />}
          {homepage && (
            <a href={homepage} target="_blank" rel="noreferrer">Demo ↗</a>
          )}
          {typeof stars === "number" && <span className="project-stars">★ {stars}</span>}
        </div>
      </div>
    </div>
  );
}
