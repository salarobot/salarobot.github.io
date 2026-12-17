export default function PageHead({ icon: Icon, eyebrow, title, subtitle, stats = [], media, children }) {
  return (
    <header className="page-head">
      <div className="container">
        <div className={`page-panel ${media ? "has-media" : ""}`}>
          <div className="page-copy">
            <span className="kicker">{Icon && <Icon size={14} strokeWidth={1.6} />}{eyebrow}</span>
            <h1>{title}</h1>
            {subtitle && <p className="page-sub">{subtitle}</p>}
            {stats.length > 0 && (
              <div className="summary">
                {stats.map((s) => <span className="pill pill-white" key={s}>{s}</span>)}
              </div>
            )}
            {children}
          </div>
          {media && <div className="page-media">{media}</div>}
        </div>
      </div>
    </header>
  );
}
