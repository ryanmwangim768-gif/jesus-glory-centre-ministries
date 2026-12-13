import { ArrowRight, Youtube } from 'lucide-react';
import Reveal from './Reveal.jsx';
import { youtubeLive } from '../data/siteData.js';

const embedSrc = youtubeLive.pinnedVideoId
  ? `https://www.youtube-nocookie.com/embed/${youtubeLive.pinnedVideoId}?rel=0`
  : `https://www.youtube-nocookie.com/embed/live_stream?channel=${youtubeLive.channelId}&rel=0`;

export default function LiveStream({
  eyebrow = 'Church online',
  title = 'Watch our services live',
  lead = 'Our services are streamed live from Thogoto on the church’s official YouTube channel. When we are live, the service plays here automatically — no account needed to watch.',
}) {
  return (
    <div className="live-layout">
      <Reveal className="live-player">
        <div className="video-frame live-frame">
          <iframe
            src={embedSrc}
            title="Jesus Glory Centre Ministries — live service on YouTube"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
          />
        </div>
        <div className="live-player__bar">
          <span className="live-dot" aria-hidden="true" />
          <strong>Live on YouTube</strong>
          <a href={youtubeLive.liveUrl} target="_blank" rel="noreferrer">
            Open in YouTube <ArrowRight size={14} />
          </a>
        </div>
      </Reveal>

      <Reveal className="live-copy" delay={90}>
        <span className="live-badge"><span className="live-dot" aria-hidden="true" /> Live stream</span>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        <p>{lead}</p>
        <div className="btn-row">
          <a href={youtubeLive.liveUrl} target="_blank" rel="noreferrer" className="btn btn--gold">
            <Youtube size={17} /> Watch live
          </a>
          <a href={youtubeLive.subscribeUrl} target="_blank" rel="noreferrer" className="btn btn--outline-light">
            Subscribe on YouTube <ArrowRight size={16} />
          </a>
        </div>
        <p className="live-note">
          If the player shows that the channel is offline, we are not streaming at the moment. The next live
          service will appear here automatically — you can also open our YouTube channel to see upcoming streams.
        </p>
      </Reveal>
    </div>
  );
}
