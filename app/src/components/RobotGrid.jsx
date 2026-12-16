import RobotCard from "./RobotCard";
import { robots } from "../data/profile";

export default function RobotGrid() {
  return (
    <div className="robots">
      {robots.map((r) => (
        <RobotCard key={r.name} {...r} />
      ))}
    </div>
  );
}
