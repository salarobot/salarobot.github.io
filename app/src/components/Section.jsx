import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export function SecHead({ icon: Icon, eyebrow, title, to, linkLabel }) {
  return (
    <div className="sec-head">
      <div className="sec-title">
        {Icon && <span className="chip-ic"><Icon size={19} strokeWidth={1.5} /></span>}
        <div>
          <div className="eyebrow">{eyebrow}</div>
          <h2>{title}</h2>
        </div>
      </div>
      {to && (
        <Link className="btn btn-soft btn-sm sec-link" to={to}>
          {linkLabel} <ArrowUpRight size={14} strokeWidth={1.6} />
        </Link>
      )}
    </div>
  );
}

export default function Section({ children, ...head }) {
  return (
    <section className="sec">
      <div className="container">
        <SecHead {...head} />
        {children}
      </div>
    </section>
  );
}
