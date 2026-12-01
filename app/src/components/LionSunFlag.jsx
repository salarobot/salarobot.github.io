// Minimal line-art rendering of the historic Iranian "Lion and Sun" (Shir-o-Khorshid) flag.
export default function LionSunFlag({ size = 20 }) {
  const w = size * 1.5;
  const h = size;
  return (
    <svg width={w} height={h} viewBox="0 0 30 20" xmlns="http://www.w3.org/2000/svg">
      <rect width="30" height="20" rx="2" fill="#f4f4f2" />
      <rect width="30" height="6.2" fill="#239f40" />
      <rect y="13.8" width="30" height="6.2" fill="#da0000" />
      <rect width="30" height="20" rx="2" fill="none" stroke="#d2ccba" strokeWidth="0.6" />
      <g transform="translate(15 10.4)" stroke="#a6873c" strokeWidth="0.55" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* sun rays */}
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i * 30 * Math.PI) / 180;
          const r1 = 5.6, r2 = 6.6;
          const x1 = Math.cos(angle) * r1, y1 = Math.sin(angle) * r1;
          const x2 = Math.cos(angle) * r2, y2 = Math.sin(angle) * r2;
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
        })}
        {/* lion body (simplified, seated, facing left) */}
        <path
          d="M -4.6 2.4 Q -5.4 0.2 -3.6 -1 Q -2.4 -1.8 -1 -1.6 Q 0.4 -2.4 1.6 -1.6 Q 2.6 -1 2.4 0.2 L 2.8 2.6 L 1.8 2.6 L 1.6 1.2 L -3.4 1.2 L -3.6 2.6 Z"
          fill="none"
        />
        {/* head */}
        <circle cx="-3.9" cy="-1.6" r="1" fill="none" />
        {/* mane flecks */}
        <path d="M -4.8 -2.2 L -5.4 -2.6 M -4.6 -2.7 L -5 -3.3 M -3.9 -2.9 L -4 -3.6" />
        {/* tail */}
        <path d="M 2.6 1.6 Q 4 1.2 4.2 -0.4 Q 4.3 -1.6 3.4 -1.8" />
        {/* legs */}
        <path d="M -3 2.6 L -3 3.6 M -1 2.6 L -1 3.6 M 1 2.6 L 1 3.6" />
      </g>
    </svg>
  );
}
