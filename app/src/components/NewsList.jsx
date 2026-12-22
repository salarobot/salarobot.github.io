import { Award, Film, GraduationCap, FlaskConical } from "lucide-react";
import { news, videos } from "../data/profile";
import { formatDate } from "../utils/format";

const icons = { paper: Award, video: Film, teaching: GraduationCap, lab: FlaskConical };

// "2026-09" -> "Sep 2026", "2026" -> "2026"; a year-only date sorts as that year's last month.
const label = (d) => (d.length > 4 ? formatDate(`${d.slice(0, 7)}-15`, { year: "numeric", month: "short" }) : d);
const key = (d) => (d.length > 4 ? d.slice(0, 7) : `${d}-12`);

export default function NewsList({ limit = 3 }) {
  const items = [
    ...videos.slice(0, 2).map((v) => ({ date: v.date, icon: "video", text: `New video: ${v.title}` })),
    ...news,
  ]
    .sort((a, b) => key(b.date).localeCompare(key(a.date)))
    .slice(0, limit);

  return (
    <ul className="news">
      {items.map((n) => {
        const Icon = icons[n.icon] || Award;
        return (
          <li className="news-item" key={`${n.date}-${n.text}`}>
            <span className="dot"><Icon size={17} strokeWidth={1.5} /></span>
            <div>
              <div className="news-date">{label(n.date)}</div>
              <p className="news-text">{n.text}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
