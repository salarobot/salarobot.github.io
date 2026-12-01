import LionSunFlag from "./LionSunFlag";

export default function FlagChip({ flag, size = 18 }) {
  if (flag === "lion-sun") return <LionSunFlag size={size} />;
  return <span style={{ fontSize: size, lineHeight: 1 }}>{flag}</span>;
}
