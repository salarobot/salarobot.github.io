import { useState } from "react";
import { Play, CalendarDays } from "lucide-react";
import { formatDate } from "../utils/format";

// Click-to-play: shows the YouTube thumbnail and only loads the player on demand.
export default function VideoCard({ video, featured = false }) {
  const [playing, setPlaying] = useState(false);
  return (
    <figure className={`video ${featured ? "video-featured" : ""}`}>
      <div className="video-frame">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button type="button" className="video-thumb" onClick={() => setPlaying(true)} aria-label={`Play: ${video.title}`}>
            <img src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt="" loading="lazy" />
            <span className="play"><Play size={featured ? 26 : 20} strokeWidth={1.6} fill="currentColor" /></span>
          </button>
        )}
      </div>
      <figcaption>
        <div className="video-title">{video.title}</div>
        <div className="video-date with-ico"><CalendarDays size={14} strokeWidth={1.5} />{formatDate(video.date)}</div>
      </figcaption>
    </figure>
  );
}
