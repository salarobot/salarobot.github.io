export default function BlueprintBot() {
  return (
    <div className="blueprint-wrap">
      <span className="corner tl" /><span className="corner tr" />
      <span className="corner bl" /><span className="corner br" />
      <svg viewBox="0 0 320 360" width="100%" height="auto" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#5eead4" strokeWidth="1.3" opacity="0.85">
          <rect x="130" y="40" width="60" height="55" rx="10" />
          <circle cx="160" cy="60" r="7" fill="#5eead4" opacity="0.9" />
          <circle cx="146" cy="68" r="3" />
          <circle cx="174" cy="68" r="3" />
          <line x1="160" y1="40" x2="160" y2="22" />
          <circle cx="160" cy="16" r="5" />

          <rect x="105" y="100" width="110" height="110" rx="14" />
          <line x1="160" y1="100" x2="160" y2="210" strokeDasharray="4 4" opacity="0.5" />
          <line x1="105" y1="140" x2="215" y2="140" opacity="0.4" />
          <rect x="130" y="150" width="60" height="38" rx="6" opacity="0.7" />

          <rect x="55" y="112" width="42" height="18" rx="6" />
          <line x1="55" y1="121" x2="30" y2="128" />
          <circle cx="26" cy="130" r="5" />
          <line x1="26" y1="135" x2="20" y2="170" />
          <circle cx="18" cy="176" r="5" />

          <rect x="223" y="112" width="42" height="18" rx="6" />
          <line x1="265" y1="121" x2="292" y2="112" />
          <circle cx="297" cy="109" r="5" />
          <line x1="298" y1="104" x2="305" y2="78" />
          <circle cx="306" cy="72" r="5" />

          <rect x="118" y="215" width="36" height="78" rx="8" />
          <rect x="166" y="215" width="36" height="78" rx="8" />
          <line x1="136" y1="293" x2="136" y2="330" />
          <line x1="184" y1="293" x2="184" y2="330" />
          <rect x="112" y="330" width="48" height="14" rx="4" />
          <rect x="160" y="330" width="48" height="14" rx="4" />

          <circle cx="160" cy="155" r="70" strokeDasharray="2 6" opacity="0.35" />
        </g>
        <g fontFamily="JetBrains Mono, monospace" fontSize="7" fill="#5eead4" opacity="0.55">
          <text x="222" y="108">ARM.R</text>
          <text x="30" y="108">ARM.L</text>
          <text x="165" y="330">SERVO</text>
          <text x="2" y="20">29-DOF</text>
          <text x="240" y="345">SIM:MUJOCO</text>
        </g>
      </svg>
    </div>
  );
}
