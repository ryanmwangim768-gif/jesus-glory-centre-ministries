import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, Headphones, Play } from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import PlaceholderNotice from '../components/PlaceholderNotice.jsx';
import NotFound from './NotFound.jsx';
import { sermons, youtubeChannel } from '../data/siteData.js';

export default function SermonDetail() {
  const { id } = useParams();
  const sermon = sermons.find((s) => s.id === id);

  if (!sermon) return <NotFound message="That message could not be found." />;

  const related = sermons.filter((s) => s.id !== sermon.id && (s.category === sermon.category || s.featured)).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={`Sermons · ${sermon.category}`}
        title={sermon.title}
        lead={sermon.description}
        image={sermon.image}
        compact
      >
        <div className="hero-breadcrumb-actions">
          <Link to="/sermons" className="btn btn--outline-light btn--small"><ArrowLeft size={15} /> Back to library</Link>
        </div>
      </PageHero>

      <section className="section">
        <div className="container sermon-detail-grid">
          <Reveal className="video-panel">
            <div className="video-frame">
              <iframe
                src={sermon.video}
                title={`Video: ${sermon.title}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
              />
            </div>
            <div className="video-panel__footer">
              <span><Play size={15} /> Video teaching</span>
              <span>Source: {sermon.source}</span>
              {sermon.official && (
                <a href={sermon.watchUrl || youtubeChannel} target="_blank" rel="noreferrer">Watch on YouTube <ArrowRight size={14} /></a>
              )}
            </div>
          </Reveal>

          <Reveal className="sermon-info" delay={90}>
            <span className="badge">{sermon.category}</span>
            <h2>{sermon.title}</h2>
            <p className="scripture-line"><BookOpen size={16} /> {sermon.scripture}</p>
            <h3>About this message</h3>
            <p>{sermon.description}</p>
            {sermon.official ? (
              <p className="source-credit">
                Official recording · {sermon.series} · {sermon.source}.{' '}
                <a href={sermon.watchUrl || youtubeChannel} target="_blank" rel="noreferrer">Watch on YouTube <ArrowRight size={13} /></a>
              </p>
            ) : (
              <p className="source-credit">
                Series: {sermon.series}. This external teaching resource is credited to {sermon.source} and is not presented as an official Jesus Glory Centre Ministries recording.
              </p>
            )}

            {sermon.audio && (
              <div className="audio-panel">
                <div className="audio-panel__heading"><Headphones size={19} /><strong>Listen to audio</strong></div>
                <audio controls preload="none" src={sermon.audio}>
                  Your browser does not support audio playback.
                </audio>
                <p className="form-hint">Sample audio preview — replace with the church’s recorded message in siteData.js.</p>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container">
          <PlaceholderNotice text="This message is streamed from the church’s YouTube channel. Scripture references and dates will be added when confirmed." />
          <Reveal className="simple-cta__inner simple-cta__inner--inline">
            <div>
              <h2>Looking for more teaching?</h2>
              <p>Search the full library by title, topic or Scripture.</p>
            </div>
            <Link to="/sermons" className="btn btn--gold">Back to sermons <ArrowRight size={17} /></Link>
          </Reveal>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section section--navy texture-section">
          <div className="container">
            <h2 className="section-title-light">More messages</h2>
            <div className="card-grid card-grid--3">
              {related.map((s, i) => (
                <Reveal key={s.id} delay={i * 70}>
                  <Link to={`/sermons/${s.id}`} className="related-sermon-card">
                    <img src={s.image} alt="" loading="lazy" />
                    <div><span>{s.category}</span><h3>{s.title}</h3></div>
                    <ArrowRight size={18} />
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
