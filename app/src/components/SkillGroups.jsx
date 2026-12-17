import { Code2, Layers, Gamepad2, Cog, Compass, Wrench } from "lucide-react";
import { skillGroups } from "../data/profile";

const icons = { code: Code2, layers: Layers, gamepad: Gamepad2, cog: Cog, compass: Compass, wrench: Wrench };

export default function SkillGroups() {
  return (
    <ul className="cards-3 skills">
      {skillGroups.map((g) => {
        const Icon = icons[g.icon] || Code2;
        return (
          <li className="card skill-card" key={g.label}>
            <div className="skill-head">
              <span className="chip-ic"><Icon size={17} strokeWidth={1.5} /></span>
              <h3 className="card-title">{g.label}</h3>
            </div>
            <div className="chips">
              {g.chips.map((c) => <span key={c}>{c}</span>)}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
