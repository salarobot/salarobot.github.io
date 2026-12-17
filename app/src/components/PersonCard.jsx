import { Landmark, BadgeCheck, Building2 } from "lucide-react";

export default function PersonCard({ person }) {
  return (
    <article className="person">
      <img className="person-photo" src={person.photo} alt={person.name} loading="lazy" />
      <div className="person-body">
        <span className="pill pill-accent">{person.relation}</span>
        <h3 className="person-name">{person.name}</h3>
        <p className="person-role with-ico"><BadgeCheck size={14} strokeWidth={1.5} />{person.title}, {person.dept}</p>
        <p className="person-org with-ico"><Building2 size={14} strokeWidth={1.5} />{person.org}</p>
      </div>
    </article>
  );
}
