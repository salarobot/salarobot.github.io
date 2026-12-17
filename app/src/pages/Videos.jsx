import { Youtube, ArrowUpRight } from "lucide-react";
import PageHead from "../components/PageHead";
import { formatDate } from "../utils/format";
import { videos } from "../data/profile";

export default function Videos() {
  return (
    <div>
      <PageHead
        icon={Youtube}
        eyebrow="Videos"
        title="Demos & recordings"
        subtitle="Research demonstrations from my YouTube channel, synced automatically."
        stats={[`${videos.length} videos`]}
      >
        <div className="head-actions" style={{ marginTop: 22 }}>
          <a className="text-link" href="https://www.youtube.com/@salarmokhtariL" target="_blank" rel="noreferrer">Visit the channel<ArrowUpRight size={14} strokeWidth={1.5} /></a>
        </div>
      </PageHead>

      <section>
        <div className="container">
          <div className="video-grid">
            {videos.map((v) => (
              <figure key={v.id} style={{ margin: 0 }}>
                <div className="video-frame">
                  <iframe
                    src={`https://www.youtube.com/embed/${v.id}`}
                    title={v.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
                <figcaption>
                  <div className="video-title">{v.title}</div>
                  <div className="video-date">{formatDate(v.date)}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
