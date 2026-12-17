// Golden king's crown (inline SVG, gradient fill with a soft outline).
export default function CrownIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 48 34" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="crown-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe9a3" />
          <stop offset="0.45" stopColor="#f2c14e" />
          <stop offset="1" stopColor="#b9851a" />
        </linearGradient>
      </defs>
      {/* band + five points */}
      <path
        d="M4 28 L2 8 L14 17 L24 3 L34 17 L46 8 L44 28 Z"
        fill="url(#crown-gold)" stroke="#9a6d12" strokeWidth="1.3" strokeLinejoin="round"
      />
      <rect x="4" y="27" width="40" height="5.5" rx="2.2" fill="url(#crown-gold)" stroke="#9a6d12" strokeWidth="1.3" />
      {/* jewels */}
      <circle cx="24" cy="21" r="2.6" fill="#c0392b" stroke="#7a1f16" strokeWidth="0.8" />
      <circle cx="12.5" cy="23.5" r="1.7" fill="#3b6fb6" stroke="#1f3a5f" strokeWidth="0.7" />
      <circle cx="35.5" cy="23.5" r="1.7" fill="#3b6fb6" stroke="#1f3a5f" strokeWidth="0.7" />
      {/* tip pearls */}
      <circle cx="2" cy="7" r="2" fill="#fff6d6" stroke="#9a6d12" strokeWidth="0.8" />
      <circle cx="24" cy="2.8" r="2.2" fill="#fff6d6" stroke="#9a6d12" strokeWidth="0.8" />
      <circle cx="46" cy="7" r="2" fill="#fff6d6" stroke="#9a6d12" strokeWidth="0.8" />
    </svg>
  );
}
