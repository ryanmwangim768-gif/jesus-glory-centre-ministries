import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, Clock, MapPin, Search } from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import SmartImage from '../components/SmartImage.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import PlaceholderNotice from '../components/PlaceholderNotice.jsx';
import { events, eventCategories, images } from '../data/siteData.js';

export default function Events() {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return events.filter((e) => {
      const cat = category === 'All' || e.category === category;
      const text = [e.title, e.category, e.summary, e.description.join(' ')].join(' ').toLowerCase();
      return cat && (!q || text.includes(q));
    });
  }, [category, query]);

  return (
    <>
      <PageHero
        eyebrow="What's coming"
        title="Church Events"
        lead="Conferences, worship nights, prayer gatherings, youth programmes and celebrations — explore what is coming at Jesus Glory Centre Ministries."
        image={images.celebration}
      />

      <section className="section">
        <div className="container">
          <PlaceholderNotice text="Event dates, times and venues are placeholders until confirmed by the church office." />
          <SectionHeading
            eyebrow="Event calendar"
            title="Explore upcoming gatherings"
            description="Select any event to see its description, date, time, venue and highlights."
          />

          <div className="filter-bar filter-bar--events">
            <div className="search-field">
              <Search size={18} />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search events…"
                aria-label="Search events"
              />
            </div>
            <div className="filter-chips" role="group" aria-label="Filter events by category">
              {eventCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`chip ${category === cat ? 'is-active' : ''}`}
                  aria-pressed={category === cat}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filtered.length ? (
            <div className="card-grid card-grid--3">
              {filtered.map((e, i) => (
                <Reveal key={e.slug} delay={(i % 3) * 70}>
                  <Link to={`/events/${e.slug}`} className="event-card">
                    <div className="card-image">
                      <SmartImage src={e.image} alt={e.title} />
                      <span className="card-tag">{e.category}</span>
                    </div>
                    <div className="card-body">
                      <p className="card-meta"><CalendarDays size={14} /> {e.date}</p>
                      <h3>{e.title}</h3>
                      <p>{e.summary}</p>
                      <div className="event-card__meta">
                        <span><Clock size={14} /> {e.time}</span>
                        <span><MapPin size={14} /> {e.venue}</span>
                      </div>
                      <span className="card-link">Event details <ArrowRight size={15} /></span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="empty-state" role="status">
              <CalendarDays size={34} />
              <h3>No events found</h3>
              <p>Try a different search or category.</p>
              <button className="btn btn--navy btn--small" type="button" onClick={() => { setCategory('All'); setQuery(''); }}>
                Show all events
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
