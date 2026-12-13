import { Link } from 'react-router-dom';
import { ArrowRight, CalendarClock, Clock, MapPin, Youtube } from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import SmartImage from '../components/SmartImage.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import PlaceholderNotice from '../components/PlaceholderNotice.jsx';
import FAQ from '../components/FAQ.jsx';
import { services, images, youtubeLive } from '../data/siteData.js';

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Gathering together"
        title="Our Services"
        lead="From Sunday worship to midweek fellowship, our gatherings are places to meet God, hear His Word and belong to a family."
        image={images.worship}
      />

      <section className="section">
        <div className="container">
          <PlaceholderNotice text="Service days and times are placeholders. Replace them with the church's confirmed schedule in siteData.js." />
          <SectionHeading
            eyebrow="Weekly rhythm"
            title="Ways we gather"
            description="Each service has its own place in the life of the church. Select a card to learn more on this page."
          />
          <div className="card-grid card-grid--3 services-grid">
            {services.map((s, i) => (
              <Reveal className="service-card" key={s.name} delay={(i % 3) * 70}>
                <div className="service-card__image">
                  <SmartImage src={s.image} alt={s.name} />
                </div>
                <div className="service-card__body">
                  <h3>{s.name}</h3>
                  <p>{s.description}</p>
                  <div className="service-meta">
                    <span><CalendarClock size={15} /> {s.day}</span>
                    <span><Clock size={15} /> {s.time}</span>
                    <span><MapPin size={15} /> {s.venue}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--navy texture-section">
        <div className="container schedule-layout">
          <Reveal className="schedule-copy">
            <p className="eyebrow">Plan your visit</p>
            <h2>At a glance</h2>
            <p>A simple overview of our gathering types. Full, confirmed times will be published here once supplied by the church office.</p>
            <div className="btn-row">
              <Link to="/contact" className="btn btn--gold">Ask about a service <ArrowRight size={16} /></Link>
              <a href={youtubeLive.liveUrl} target="_blank" rel="noreferrer" className="btn btn--outline-light">
                <Youtube size={16} /> Watch online
              </a>
            </div>
          </Reveal>
          <Reveal className="schedule-table" delay={100}>
            <div className="schedule-table__head">
              <span>Service</span><span>Day</span><span>Time</span>
            </div>
            {services.map((s) => (
              <div className="schedule-table__row" key={s.name}>
                <strong>{s.name}</strong>
                <span>{s.day}</span>
                <span>{s.time}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <FAQ title="Questions about our services?" />
    </>
  );
}
