// Minimal golden crown: flat gold, three points, no ornaments.
export default function CrownIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 16" aria-hidden="true" focusable="false">
      <path d="M2 13.5 L1 4 L7.5 8.5 L12 2 L16.5 8.5 L23 4 L22 13.5 Z" fill="#e8b630" stroke="#b9851a" strokeWidth="1" strokeLinejoin="round" />
      <rect x="2" y="13" width="20" height="2.4" rx="1.2" fill="#e8b630" stroke="#b9851a" strokeWidth="0.9" />
    </svg>
  );
}
