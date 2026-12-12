import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CalendarDays, CheckCircle2, Clock, MapPin } from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import SmartImage from '../components/SmartImage.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import PlaceholderNotice from '../components/PlaceholderNotice.jsx';
import NotFound from './NotFound.jsx';
import { events } from '../data/siteData.js';

export default function EventDetail() {
  const { slug } = useParams();
  const event = events.find((e) => e.slug === slug);

  if (!event) return <NotFound message="That event could not be found." />;

  const others = events.filter((e) => e.slug !== event.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={`Events · ${event.category}`}
        title={event.title}
        lead={event.summary}
        image={event.image}
      >
        <div className="hero-breadcrumb-actions">
          <Link to="/events" className="btn btn--outline-light btn--small"><ArrowLeft size={15} /> All events</Link>
        </div>
      </PageHero>

      <section className="section">
        <div className="container event-detail-grid">
          <Reveal className="event-detail-main">
            <span className="badge">{event.category}</span>
            <h2>About this event</h2>
            {event.description.map((p) => <p key={p}>{p}</p>)}
            <h3>What to expect</h3>
            <ul className="check-list">
              {event.highlights.map((h) => <li key={h}><CheckCircle2 size={18} /> {h}</li>)}
            </ul>
            <PlaceholderNotice />
          </Reveal>

          <Reveal className="event-detail-side" delay={90}>
            <div className="event-facts">
              <h3>Event details</h3>
              <div className="event-fact"><CalendarDays size={19} /><div><span>Date</span><strong>{event.date}</strong></div></div>
              <div className="event-fact"><Clock size={19} /><div><span>Time</span><strong>{event.time}</strong></div></div>
              <div className="event-fact"><MapPin size={19} /><div><span>Venue</span><strong>{event.venue}</strong></div></div>
              <Link to="/contact" className="btn btn--gold">Ask about this event <ArrowRight size={16} /></Link>
            </div>
            <div className="event-detail-image">
              <SmartImage src={event.image} alt={event.title} />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container">
          <SectionHeading eyebrow="More to explore" title="Other Events" />
          <div className="card-grid card-grid--3">
            {others.map((e, i) => (
              <Reveal key={e.slug} delay={i * 70}>
                <Link to={`/events/${e.slug}`} className="mini-link-card">
                  <SmartImage src={e.image} alt={e.title} />
                  <div><h3>{e.title}</h3><p>{e.category}</p></div>
                  <ArrowRight size={18} />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
