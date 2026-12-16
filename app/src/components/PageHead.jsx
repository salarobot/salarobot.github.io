export default function PageHead({ icon: Icon, eyebrow, title, subtitle, stats = [], children }) {
  return (
    <header className="page-head">
      <div className="container page-head-inner">
        <div className="eyebrow">{Icon && <Icon size={13} strokeWidth={1.5} />}{eyebrow}</div>
        <h1>{title}</h1>
        {subtitle && <p className="page-sub">{subtitle}</p>}
        <div className="rule" aria-hidden="true"><span /></div>
        {stats.length > 0 && (
          <div className="summary">
            {stats.map((s, i) => (
              <span key={s} style={{ display: "contents" }}>
                {i > 0 && <i aria-hidden="true" />}
                <span>{s}</span>
              </span>
            ))}
          </div>
        )}
        {children}
      </div>
    </header>
  );
}
