import { Link } from "react-router-dom";
import { Mail, ArrowRight } from "lucide-react";

export default function Closing({ text }) {
  return (
    <section className="closing">
      <div className="container">
        <div className="closing-card">
          <span className="chip-ic chip-ic-lg"><Mail size={22} strokeWidth={1.4} /></span>
          <p>{text}</p>
          <Link className="btn" to="/contact">Get in touch <ArrowRight size={15} strokeWidth={1.6} /></Link>
        </div>
      </div>
    </section>
  );
}
