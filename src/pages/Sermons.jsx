import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Play, Headphones, X, BookOpen, ArrowRight } from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import SmartImage from '../components/SmartImage.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import PlaceholderNotice from '../components/PlaceholderNotice.jsx';
import LiveStream from '../components/LiveStream.jsx';
import { sermons, sermonCategories, images, youtubeChannel } from '../data/siteData.js';

export default function Sermons() {
  const [params, setParams] = useSearchParams();
  const query = params.get('q') || '';
  const category = params.get('category') || 'All';

  const update = (key, value) => {
    const next = new URLSearchParams(params);
    if (!value || value === 'All') next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sermons.filter((s) => {
      const matchCategory = category === 'All' || s.category === category;
      const matchQuery =
        !q ||
        [s.title, s.description, s.scripture, s.source, s.category].join(' ').toLowerCase().includes(q);
      return matchCategory && matchQuery;
    });
  }, [query, category]);

  const featured = sermons.find((s) => s.featured) || sermons[0];

  return (
    <>
      <PageHero
        eyebrow="Watch • Listen • Learn"
        title="Sermons & Teaching"
        lead="Browse a searchable library of teaching resources, with video and audio playback, categories and full descriptions."
        image={images.bible}
      />

      <section className="section section--navy texture-section live-section" id="live">
        <div className="container">
          <LiveStream
            title="Watch our services live"
            lead="Our services and special gatherings are streamed live from Thogoto on the church’s official YouTube channel. When we are live, the service plays here automatically — no account needed to watch."
          />
        </div>
      </section>

      <section className="section section--cream featured-sermon-section">
        <div className="container">
          <SectionHeading
            eyebrow="Featured message"
            title="Start here"
            description="The newest sermon from Jesus Glory Centre Ministries, streamed from our YouTube channel."
            action={
              <a href={youtubeChannel} target="_blank" rel="noreferrer" className="text-link">
                Visit our YouTube channel <ArrowRight size={15} />
              </a>
            }
          />
          <Reveal className="featured-sermon">
            <Link to={`/sermons/${featured.id}`} className="featured-sermon__image">
              <SmartImage src={featured.image} alt={featured.title} />
              <span className="play-badge play-badge--large"><Play size={26} fill="currentColor" /></span>
            </Link>
            <div className="featured-sermon__body">
              <span className="badge">Featured</span>
              <h3>{featured.title}</h3>
              <p className="card-meta"><BookOpen size={14} /> {featured.scripture} · {featured.category}</p>
              <p>{featured.description}</p>
              {featured.official ? (
                <p className="source-credit">
                  Official recording · {featured.series} · {featured.source}.{' '}
                  <a href={featured.watchUrl || youtubeChannel} target="_blank" rel="noreferrer">Watch on YouTube <ArrowRight size={13} /></a>
                </p>
              ) : (
                <p className="source-credit">Teaching resource by {featured.source}. Not a recording of Jesus Glory Centre Ministries.</p>
              )}
              <Link to={`/sermons/${featured.id}`} className="btn btn--navy">Watch & listen <ArrowRight size={16} /></Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <PlaceholderNotice text="Sermons are streamed from the church's official YouTube channel. Scripture references and dates will be added when confirmed." />
          <SectionHeading
            eyebrow="The library"
            title="Browse all messages"
            description={`${filtered.length} message${filtered.length === 1 ? '' : 's'} found.`}
          />

          <div className="filter-bar">
            <div className="search-field">
              <Search size={18} />
              <input
                type="search"
                value={query}
                onChange={(e) => update('q', e.target.value)}
                placeholder="Search by title, topic or Scripture…"
                aria-label="Search sermons"
              />
              {query && (
                <button type="button" onClick={() => update('q', '')} aria-label="Clear search"><X size={16} /></button>
              )}
            </div>
            <div className="filter-chips" role="group" aria-label="Filter by category">
              {sermonCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`chip ${category === cat ? 'is-active' : ''}`}
                  onClick={() => update('category', cat)}
                  aria-pressed={category === cat}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filtered.length ? (
            <div className="card-grid card-grid--3 sermon-grid">
              {filtered.map((s, i) => (
                <Reveal key={s.id} delay={(i % 3) * 65}>
                  <Link to={`/sermons/${s.id}`} className="sermon-card">
                    <div className="card-image">
                      <SmartImage src={s.image} alt={s.title} />
                      <span className="play-badge"><Play size={17} fill="currentColor" /></span>
                    </div>
                    <div className="card-body">
                      <p className="card-meta"><BookOpen size={14} /> {s.category} · {s.scripture}</p>
                      <h3>{s.title}</h3>
                      <p>{s.description}</p>
                      <div className="sermon-card__actions">
                        <span><Play size={14} /> Video</span>
                        {s.audio && <span><Headphones size={14} /> Audio</span>}
                        <span className="card-link">Details <ArrowRight size={14} /></span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="empty-state" role="status">
              <Search size={34} />
              <h3>No messages found</h3>
              <p>Try another search term or choose a different category.</p>
              <button type="button" className="btn btn--navy btn--small" onClick={() => setParams(new URLSearchParams(), { replace: true })}>
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
