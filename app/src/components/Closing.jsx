import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function Closing({ text }) {
  return (
    <section className="closing">
      <div className="container narrow">
        <div className="orn" aria-hidden="true">❦</div>
        <p>{text}</p>
        <Link className="text-link" to="/contact">Get in touch <ArrowRight size={14} strokeWidth={1.7} /></Link>
      </div>
    </section>
  );
}
