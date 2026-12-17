import { Link } from "react-router-dom";
import { Compass, ArrowLeft } from "lucide-react";
import PageHead from "../components/PageHead";

export default function NotFound() {
  return (
    <PageHead
      icon={Compass}
      eyebrow="Error 404"
      title="Page not found"
      subtitle="The page you are looking for doesn't exist or has moved."
    >
      <div className="head-actions">
        <Link className="text-link" to="/"><ArrowLeft size={14} strokeWidth={1.5} />Back to home</Link>
      </div>
    </PageHead>
  );
}
