import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function Closing({ text }) {
  return (
    <section className="closing">
      <div className="container">
        <p>{text}</p>
        <Link className="cta" to="/contact">
          <span>Get in touch</span>
          <ArrowUpRight size={44} strokeWidth={1.2} />
        </Link>
      </div>
    </section>
  );
}
