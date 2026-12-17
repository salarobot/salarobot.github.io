import { Youtube, ArrowUpRight, Clapperboard } from "lucide-react";
import PageHead from "../components/PageHead";
import { SecHead } from "../components/Section";
import VideoCard from "../components/VideoCard";
import { videos } from "../data/profile";

const CHANNEL = "https://www.youtube.com/@salarmokhtariL";

export default function Videos() {
  const [latest, ...rest] = videos;
  return (
    <div>
      <PageHead
        icon={Youtube}
        eyebrow="Videos"
        title="Demos & recordings"
        subtitle="Research demonstrations from my YouTube channel, synced automatically."
        stats={[`${videos.length} videos`]}
        media={(
          <div className="thumbs" aria-hidden="true">
            {videos.slice(0, 3).map((v) => (
              <div key={v.id}><img src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" loading="lazy" /></div>
            ))}
          </div>
        )}
      >
        <div className="head-actions">
          <a className="btn" href={CHANNEL} target="_blank" rel="noreferrer">
            <Youtube size={15} strokeWidth={1.6} />Visit the channel<ArrowUpRight size={14} strokeWidth={1.6} />
          </a>
        </div>
      </PageHead>

      {latest && (
        <section className="sec">
          <div className="container">
            <SecHead icon={Clapperboard} eyebrow="Latest upload" title="Newest video" />
            <VideoCard video={latest} featured />
          </div>
        </section>
      )}

      {rest.length > 0 && (
        <section className="sec">
          <div className="container">
            <SecHead icon={Youtube} eyebrow="Archive" title="More videos" />
            <div className="video-grid">
              {rest.map((v) => <VideoCard key={v.id} video={v} />)}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
