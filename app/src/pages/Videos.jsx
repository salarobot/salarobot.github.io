import { Youtube } from "lucide-react";
import PageBanner from "../components/PageBanner";
import { videos } from "../data/profile";

export default function Videos() {
  return (
    <div>
      <section className="page-hero">
        <PageBanner icon={Youtube} />
        <div className="container">
          <div className="section-kicker"><span className="dash" /><Youtube size={13} strokeWidth={1.6} /> On YouTube</div>
          <h1>Videos</h1>
          <p>
            Demos and recordings from my research, published on my{" "}
            <a href="https://www.youtube.com/@salarmokhtariL" target="_blank" rel="noreferrer" style={{ color: "var(--navy)", textDecoration: "underline" }}>
              YouTube channel
            </a>. Auto-synced from the channel feed every few hours.
          </p>
          <div className="hero-stats" style={{ marginTop: 28, paddingTop: 20 }}>
            <div className="stat">
              <div className="num">{videos.length}</div>
              <div className="label">Videos Published</div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="grid-3">
            {videos.map((v) => (
              <div className="card video-card" key={v.id}>
                <div className="video-frame">
                  <iframe
                    src={`https://www.youtube.com/embed/${v.id}`}
                    title={v.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
                <div className="video-body">
                  <div className="video-title">{v.title}</div>
                  <div className="video-date">{new Date(v.date).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" })}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
