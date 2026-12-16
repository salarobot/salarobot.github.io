export function formatDate(iso, opts = { year: "numeric", month: "short", day: "numeric" }) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString(undefined, opts);
}
