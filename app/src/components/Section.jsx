import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function Section({ icon: Icon, eyebrow, title, to, linkLabel, children }) {
  return (
    <section className="sec">
      <div className="container">
        <div className="sec-head">
          <div>
            <div className="eyebrow">{Icon && <Icon size={14} strokeWidth={1.5} />}{eyebrow}</div>
            <h2>{title}</h2>
          </div>
          {to && (
            <Link className="text-link sec-link" to={to}>
              {linkLabel} <ArrowUpRight size={14} strokeWidth={1.5} />
            </Link>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
