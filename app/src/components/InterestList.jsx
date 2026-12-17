import { BrainCircuit, PersonStanding, ShieldCheck, Hand, Boxes, Map } from "lucide-react";
import { researchInterests } from "../data/profile";

const icons = [BrainCircuit, PersonStanding, ShieldCheck, Hand, Boxes, Map];

export default function InterestList() {
  return (
    <ul className="cards-3">
      {researchInterests.map((r, i) => {
        const Icon = icons[i % icons.length];
        return (
          <li className="card" key={r.title}>
            <span className="chip-ic"><Icon size={19} strokeWidth={1.5} /></span>
            <h3 className="card-title">{r.title}</h3>
            <p className="card-text">{r.desc}</p>
          </li>
        );
      })}
    </ul>
  );
}
