import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Target, Users, ZoomIn } from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import SmartImage from '../components/SmartImage.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import PlaceholderNotice from '../components/PlaceholderNotice.jsx';
import Lightbox from '../components/Lightbox.jsx';
import NotFound from './NotFound.jsx';
import { ministries } from '../data/siteData.js';

export default function MinistryDetail() {
  const { slug } = useParams();
  const ministry = ministries.find((m) => m.slug === slug);
  const [activePhoto, setActivePhoto] = useState(null);

  if (!ministry) {
    return <NotFound message="That ministry could not be found." />;
  }

  const others = ministries.filter((m) => m.slug !== ministry.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow="Our Ministries"
        title={ministry.name}
        lead={ministry.tagline}
        image={ministry.image}
      >
        <div className="hero-breadcrumb-actions">
          <Link to="/ministries" className="btn btn--outline-light btn--small"><ArrowLeft size={15} /> All ministries</Link>
        </div>
      </PageHero>

      <section className="section split-section">
        <div className="container split">
          <Reveal className="split__media">
            <SmartImage src={ministry.image} alt={ministry.name} />
          </Reveal>
          <Reveal className="split__copy" delay={90}>
            <p className="eyebrow">Our purpose</p>
            <h2>{ministry.tagline}</h2>
            <p>{ministry.purpose}</p>
            <blockquote className="scripture-quote">{ministry.scripture}</blockquote>
          </Reveal>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container detail-two-col">
          <Reveal className="detail-list">
            <span className="icon-tile"><Users size={22} /></span>
            <h2>What we do</h2>
            <p className="muted">Regular activities and moments of fellowship.</p>
            <ul className="check-list">
              {ministry.activities.map((a) => (
                <li key={a}><CheckCircle2 size={18} /> {a}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="detail-list" delay={90}>
            <span className="icon-tile"><Target size={22} /></span>
            <h2>Our goals</h2>
            <p className="muted">What we prayerfully work toward.</p>
            <ul className="check-list">
              {ministry.goals.map((g) => (
                <li key={g}><CheckCircle2 size={18} /> {g}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {ministry.gallery?.length > 0 && (
        <section className="section section--cream">
          <div className="container">
            <SectionHeading
              eyebrow="Moments & memories"
              title={`Life in ${ministry.name}`}
              description="Select a photo to view it full screen. Use the arrow buttons or your keyboard to move between images."
            />
            <div className="gallery-grid gallery-grid--ministry">
              {ministry.gallery.map((photo, i) => (
                <Reveal className="gallery-item" key={photo.src} delay={(i % 3) * 65}>
                  <button type="button" onClick={() => setActivePhoto(i)} aria-label={`Enlarge photo: ${photo.title}`}>
                    <SmartImage src={photo.src} alt={photo.title} />
                    <span className="gallery-item__overlay">
                      <ZoomIn size={22} />
                      <span><strong>{photo.title}</strong><em>{ministry.name}</em></span>
                    </span>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container join-panel">
          <Reveal className="join-panel__content">
            <p className="eyebrow">How to participate</p>
            <h2>Get involved in {ministry.name}</h2>
            <ol className="number-list">
              {ministry.join.map((step) => <li key={step}>{step}</li>)}
            </ol>
            <PlaceholderNotice text="Meeting days and times have not been supplied. Confirm the current schedule with the church office." />
            <div className="join-panel__actions">
              <Link to="/contact" className="btn btn--gold">Contact the church <ArrowRight size={16} /></Link>
              <Link to="/services" className="btn btn--outline-dark">See service times</Link>
            </div>
          </Reveal>
          <Reveal className="join-panel__visual" delay={100}>
            <div className="join-panel__quote">
              <span>“</span>
              <p>Every member has a gift to bring. Every person has a place to belong.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--navy texture-section">
        <div className="container">
          <SectionHeading eyebrow="Keep exploring" title="Other Ministries" />
          <div className="card-grid card-grid--3">
            {others.map((m, i) => (
              <Reveal key={m.slug} delay={i * 70}>
                <Link to={`/ministries/${m.slug}`} className="mini-link-card">
                  <SmartImage src={m.image} alt={m.name} />
                  <div><h3>{m.name}</h3><p>{m.tagline}</p></div>
                  <ArrowRight size={18} />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Lightbox
        images={ministry.gallery || []}
        index={activePhoto}
        onClose={() => setActivePhoto(null)}
        onNavigate={setActivePhoto}
      />
    </>
  );
}
