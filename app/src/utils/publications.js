// "Author · Venue (…) · Mon YYYY" -> { lead, venue, date }
const DATE_RE = /^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s+\d{4}$|^\d{4}$/;

export function parseMeta(meta) {
  const [lead, ...rest] = meta.split(" · ").map((s) => s.trim());
  const date = rest.find((r) => DATE_RE.test(r));
  const venue = rest.filter((r) => r !== date).join(", ");
  return { lead, venue, date };
}

export function splitRole(text) {
  const i = text.indexOf(", ");
  if (i === -1) return [text.replace(/\.$/, ""), ""];
  return [text.slice(0, i), text.slice(i + 2)];
}

// BibTeX built only from the fields shown on the site.
export function toBibtex(p) {
  const { lead, venue, date } = parseMeta(p.meta);
  const firstWord = p.title.toLowerCase().replace(/[^a-z0-9\s]/g, "").split(/\s+/).find((w) => w.length > 3) || "work";
  const key = `mokhtarilaleh${p.year}${firstWord}`;
  const rows = [["author", "Mokhtari Laleh, Salar"], ["title", p.title]];
  if (p.type === "talk") {
    rows.push(["year", p.year], ["note", [lead, date].filter(Boolean).join(", ")]);
    return `@misc{${key},\n${rows.map(([k, v]) => `  ${k} = {${v}}`).join(",\n")}\n}`;
  }
  rows.push(["booktitle", venue], ["year", p.year]);
  if (String(p.badge).toLowerCase() === "accepted") rows.push(["note", "Accepted"]);
  return `@inproceedings{${key},\n${rows.map(([k, v]) => `  ${k} = {${v}}`).join(",\n")}\n}`;
}
