import { Route, Crosshair, Network, BarChart3, Cpu, Code2 } from "lucide-react";

export const coverIcons = { route: Route, crosshair: Crosshair, network: Network, chart: BarChart3, cpu: Cpu, code: Code2 };

function hash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i += 1) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h;
}

// Header image for a project card: a real photo when we have one, otherwise a
// soft tinted cover with a single line icon.
export default function ProjectCover({ cover = {}, seed = "" }) {
  const Icon = coverIcons[cover.icon] || Code2;
  return (
    <div className={`cover tone-${hash(seed) % 4} ${cover.image ? "has-img" : ""}`}>
      {cover.image ? <img src={cover.image} alt="" loading="lazy" /> : <Icon size={46} strokeWidth={1.1} />}
    </div>
  );
}
