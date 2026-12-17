import { ExternalLink, Download, FileText } from "lucide-react";
import PageHead from "../components/PageHead";
import { profile } from "../data/profile";

export default function Resume() {
  return (
    <div>
      <PageHead icon={FileText} eyebrow="Curriculum vitae" title={profile.name}>
        <div className="head-actions">
          <a className="text-link" href={profile.cvPath} target="_blank" rel="noreferrer"><ExternalLink size={14} strokeWidth={1.5} />Open in new tab</a>
          <a className="text-link" href={profile.cvPath} download><Download size={14} strokeWidth={1.5} />Download PDF</a>
        </div>
      </PageHead>

      <section>
        <div className="container">
          <div className="resume-frame">
            <iframe src={`${profile.cvPath}#view=FitH`} title={`${profile.name} — CV`} />
          </div>
          <p className="resume-note">
            Can't see the preview? <a href={profile.cvPath} target="_blank" rel="noreferrer">Open the PDF</a> directly.
          </p>
        </div>
      </section>
    </div>
  );
}
