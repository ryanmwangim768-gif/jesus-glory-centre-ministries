import { Link } from 'react-router-dom';
import { ArrowRight, Users } from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import SmartImage from '../components/SmartImage.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { ministries, images } from '../data/siteData.js';

export default function Ministries() {
  return (
    <>
      <PageHero
        eyebrow="Serve • Grow • Belong"
        title="Our Ministries"
        lead="From children to seniors, from worship to outreach — there is a place for you to grow in faith and use your gifts at Jesus Glory Centre Ministries."
        image={images.youth}
      />

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Find your place"
            title="Six ways to serve and grow"
            description="Select a ministry below to learn about its purpose, activities, goals and how you can take part."
          />
          <div className="card-grid card-grid--3 ministry-grid">
            {ministries.map((m, i) => (
              <Reveal key={m.slug} delay={(i % 3) * 80}>
                <Link to={`/ministries/${m.slug}`} className="ministry-card ministry-card--large">
                  <div className="card-image">
                    <SmartImage src={m.image} alt={m.name} />
                    <span className="card-index">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <div className="card-body">
                    <h3>{m.name}</h3>
                    <p className="card-tagline">{m.tagline}</p>
                    <p>{m.short}</p>
                    <span className="card-link">Learn more <ArrowRight size={15} /></span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container simple-cta__inner simple-cta__inner--inline">
          <Reveal>
            <span className="icon-tile"><Users size={24} /></span>
            <h2>Not sure where to start?</h2>
            <p>Tell us a little about yourself and we will help you find a ministry family that fits.</p>
          </Reveal>
          <Link to="/contact" className="btn btn--gold btn--large">Talk to us <ArrowRight size={17} /></Link>
        </div>
      </section>
    </>
  );
}
