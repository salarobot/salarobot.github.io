import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function Section({ eyebrow, title, to, linkLabel, children }) {
  return (
    <section className="sec">
      <div className="container">
        <div className="sec-head">
          <div>
            <div className="eyebrow">{eyebrow}</div>
            <h2>{title}</h2>
          </div>
          {to && (
            <Link className="text-link sec-link" to={to}>
              {linkLabel} <ArrowUpRight size={14} strokeWidth={1.7} />
            </Link>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
