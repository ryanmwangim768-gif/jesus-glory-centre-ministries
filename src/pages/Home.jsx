import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Heart,
  Play,
  Sparkles,
  Users,
  MapPin,
  Quote,
} from 'lucide-react';
import SmartImage from '../components/SmartImage.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import LiveStream from '../components/LiveStream.jsx';
import { home, site, images, ministries, sermons, events, quickStats, youtubeChannel } from '../data/siteData.js';

const heroActions = [
  { to: '/about', label: 'Explore Our Church', icon: Sparkles, variant: 'gold' },
  { to: '/contact', label: 'Join Us', icon: Users, variant: 'light' },
  { to: '/sermons', label: 'Watch Sermons', icon: Play, variant: 'ghost' },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero__bg" style={{ backgroundImage: `url("${images.hero}")` }} aria-hidden="true" />
        <div className="hero__overlay" aria-hidden="true" />
        <div className="container hero__content">
          <Reveal>
            <p className="hero__eyebrow"><span /> {site.name} · {site.location}</p>
            <h1>{home.welcome}</h1>
            <p className="hero__tagline">{home.tagline}</p>
            <div className="hero__actions">
              {heroActions.map(({ to, label, icon: Icon, variant }) => (
                <Link key={label} to={to} className={`btn btn--${variant} btn--large`}>
                  <Icon size={17} /> {label}
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
        <div className="hero__scroll" aria-hidden="true">
          <span>Scroll to explore</span>
          <i />
        </div>
      </section>

      <section className="section intro-section">
        <div className="container intro-grid">
          <Reveal className="intro-copy">
            <p className="eyebrow">A church family in Thogoto</p>
            <h2>Faith that lives. Hope that lasts. Love that reaches.</h2>
            {home.intro.map((p) => <p key={p}>{p}</p>)}
            <Link to="/about" className="btn btn--navy">Get to know us <ArrowRight size={16} /></Link>
          </Reveal>
          <Reveal className="intro-visual" delay={120}>
            <div className="intro-visual__frame">
              <SmartImage src={images.congregation} alt="The congregation gathered for worship" />
              <div className="intro-visual__badge">
                <strong>Welcome home</strong>
                <span>Wherever you are on your journey.</span>
              </div>
            </div>
            <div className="intro-visual__accent" aria-hidden="true" />
          </Reveal>
        </div>
      </section>

      <section className="stats-band">
        <div className="container stats-grid">
          {quickStats.map((s, i) => (
            <Reveal className="stat" key={s.label} delay={i * 80}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section--navy texture-section live-section">
        <div className="container">
          <LiveStream
            eyebrow="Church online"
            title="Worship with us from anywhere"
            lead="If you cannot be with us in Thogoto, join the service live on our official YouTube channel. The stream appears here automatically whenever we are live, so you can worship with the church family from wherever you are."
          />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="What's happening"
            title="Upcoming Events"
            description="Gatherings for worship, prayer, teaching and community — details are confirmed by the church office before publication."
            action={<Link to="/events" className="text-link">All events <ArrowRight size={15} /></Link>}
          />
          <div className="card-grid card-grid--3">
            {events.slice(0, 3).map((event, i) => (
              <Reveal key={event.slug} delay={i * 80}>
                <Link to={`/events/${event.slug}`} className="event-card">
                  <div className="card-image">
                    <SmartImage src={event.image} alt={event.title} />
                    <span className="card-tag">{event.category}</span>
                  </div>
                  <div className="card-body">
                    <p className="card-meta"><CalendarDays size={14} /> {event.date}</p>
                    <h3>{event.title}</h3>
                    <p>{event.summary}</p>
                    <span className="card-link">View details <ArrowRight size={15} /></span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--navy">
        <div className="container">
          <SectionHeading
            eyebrow="Serve and grow"
            title="Featured Ministries"
            description="There is a place for every age and every season of life. Explore the ways we serve together."
            action={<Link to="/ministries" className="text-link text-link--light">All ministries <ArrowRight size={15} /></Link>}
          />
          <div className="card-grid card-grid--3">
            {ministries.slice(0, 3).map((m, i) => (
              <Reveal key={m.slug} delay={i * 80}>
                <Link to={`/ministries/${m.slug}`} className="ministry-card">
                  <div className="card-image">
                    <SmartImage src={m.image} alt={m.name} />
                  </div>
                  <div className="card-body">
                    <span className="mini-icon"><Heart size={16} /></span>
                    <h3>{m.name}</h3>
                    <p className="card-tagline">{m.tagline}</p>
                    <p>{m.short}</p>
                    <span className="card-link">Discover this ministry <ArrowRight size={15} /></span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="center-cta">
            <Link to="/ministries" className="btn btn--outline-light">See all six ministries <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="From the library"
            title="Latest Messages"
            description="The newest sermon from our YouTube channel, followed by more teaching from the library."
            action={
              <div className="heading-actions">
                <Link to="/sermons" className="text-link">Browse sermons <ArrowRight size={15} /></Link>
                <a href={youtubeChannel} target="_blank" rel="noreferrer" className="text-link">YouTube channel <ArrowRight size={15} /></a>
              </div>
            }
          />
          <div className="card-grid card-grid--3">
            {sermons.slice(0, 3).map((s, i) => (
              <Reveal key={s.id} delay={i * 80}>
                <Link to={`/sermons/${s.id}`} className="sermon-card">
                  <div className="card-image">
                    <SmartImage src={s.image} alt={s.title} />
                    <span className="play-badge"><Play size={18} fill="currentColor" /></span>
                  </div>
                  <div className="card-body">
                    <p className="card-meta"><BookOpen size={14} /> {s.category} · {s.scripture}</p>
                    <h3>{s.title}</h3>
                    <p>{s.description}</p>
                    <span className="card-link">Watch or listen <ArrowRight size={15} /></span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section leader-section">
        <div className="container leader-grid">
          <Reveal className="leader-visual">
            <div className="leader-visual__frame">
              <SmartImage src={home.leadershipQuote.image} alt="A moment of ministry at Jesus Glory Centre" />
            </div>
            <div className="leader-visual__seal"><Quote size={22} /><span>From our leadership</span></div>
          </Reveal>
          <Reveal className="leader-copy" delay={100}>
            <p className="eyebrow">A word from our leadership</p>
            <blockquote>{home.leadershipQuote.text}</blockquote>
            <p className="leader-attribution">— {home.leadershipQuote.attribution}</p>
            <p className="muted">Meet Bishop Geoffrey Gachie and the leadership team on our About page.</p>
            <Link to="/about" className="btn btn--gold">Meet the church <ArrowRight size={16} /></Link>
          </Reveal>
        </div>
      </section>

      <section className="cta-band">
        <div className="cta-band__overlay" aria-hidden="true" />
        <div className="container cta-band__content">
          <Reveal>
            <p className="eyebrow">Come as you are</p>
            <h2>There is a place for you here.</h2>
            <p>Find us in Thogoto, Kenya. Everyone is welcome.</p>
            <div className="cta-band__buttons">
              <Link to="/contact" className="btn btn--gold btn--large">Plan your visit <ArrowRight size={17} /></Link>
              <a href={site.mapsLink} target="_blank" rel="noreferrer" className="btn btn--outline-light btn--large"><MapPin size={17} /> Get directions</a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
