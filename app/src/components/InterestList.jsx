import { BrainCircuit, Bot, ShieldCheck, Hand, Boxes, Map } from "lucide-react";
import { researchInterests } from "../data/profile";

const icons = [BrainCircuit, Bot, ShieldCheck, Hand, Boxes, Map];

export default function InterestList() {
  return (
    <ul className="rows">
      {researchInterests.map((r, i) => {
        const Icon = icons[i % icons.length];
        return (
          <li key={r.title}>
            <span className="rows-key"><Icon size={16} strokeWidth={1.5} />{r.title}</span>
            <span className="rows-val">{r.desc}</span>
          </li>
        );
      })}
    </ul>
  );
}
