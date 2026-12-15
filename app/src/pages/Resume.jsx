import { Download, ExternalLink, FileText } from "lucide-react";
import { profile } from "../data/profile";

export default function Resume() {
  return (
    <div className="resume-page">
      <div className="container">
        <div className="resume-toolbar">
          <div>
            <div className="section-kicker"><span className="dash" /><FileText size={13} strokeWidth={1.6} /> Curriculum Vitae</div>
            <h1 className="resume-title">{profile.name} — CV</h1>
          </div>
          <div className="resume-actions">
            <a className="btn btn-outline-dark" href={profile.cvPath} target="_blank" rel="noreferrer">
              <ExternalLink size={15} strokeWidth={1.8} /> Open in new tab
            </a>
            <a className="btn btn-primary" href={profile.cvPath} download>
              <Download size={15} strokeWidth={1.8} /> Download PDF
            </a>
          </div>
        </div>

        <div className="resume-frame">
          <iframe src={`${profile.cvPath}#view=FitH`} title={`${profile.name} — CV`} />
        </div>
        <p className="resume-note">
          Can't see the preview on your device? Use <a href={profile.cvPath} target="_blank" rel="noreferrer">Open in new tab</a> or Download PDF above.
        </p>
      </div>
    </div>
  );
}
