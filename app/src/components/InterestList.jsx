import { researchInterests } from "../data/profile";

export default function InterestList() {
  return (
    <ul className="rows">
      {researchInterests.map((r) => (
        <li key={r.title}>
          <span className="rows-key">{r.title}</span>
          <span className="rows-val">{r.desc}</span>
        </li>
      ))}
    </ul>
  );
}
