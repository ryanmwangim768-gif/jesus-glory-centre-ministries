import { Link } from 'react-router-dom';
import { ArrowRight, Gift, Heart, Sparkles, Users, Wallet } from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import SmartImage from '../components/SmartImage.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import PlaceholderNotice from '../components/PlaceholderNotice.jsx';
import FAQ from '../components/FAQ.jsx';
import { giving, site } from '../data/siteData.js';

const icons = { heart: Heart, sparkles: Sparkles, gift: Gift, users: Users };

export default function Giving() {
  return (
    <>
      <PageHero
        eyebrow="Worship through giving"
        title="Giving"
        lead={giving.intro}
        image={giving.image}
      />

      <section className="section split-section">
        <div className="container split">
          <Reveal className="split__copy">
            <p className="eyebrow">Why giving matters</p>
            <h2>A willing heart, a shared mission.</h2>
            <p>Giving is one way we respond to God’s generosity. It supports the everyday life of the church and helps us extend compassion and hope to people around us.</p>
            <div className="card-grid card-grid--2 giving-why">
              {giving.why.map((w) => (
                <div className="giving-why__item" key={w.title}>
                  <h3>{w.title}</h3>
                  <p>{w.text}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal className="split__media" delay={100}>
            <SmartImage src={giving.image} alt="People gathered in prayer" />
            <blockquote className="scripture-quote">{giving.scripture}</blockquote>
          </Reveal>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container">
          <SectionHeading
            eyebrow="Ways to give"
            title="Offerings, Tithes & Donations"
            description="Every gift is valued. Give as the Lord leads, with transparency and thanksgiving."
          />
          <div className="card-grid card-grid--4">
            {giving.types.map((t, i) => {
              const Icon = icons[t.icon] || Gift;
              return (
                <Reveal className="giving-type" key={t.title} delay={i * 60}>
                  <span className="icon-tile"><Icon size={22} /></span>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--navy texture-section">
        <div className="container mpesa-layout">
          <Reveal className="mpesa-copy">
            <p className="eyebrow">Mobile giving</p>
            <h2>M-Pesa giving instructions</h2>
            <p>{giving.mpesa.note}</p>
            <div className="mpesa-callout">
              <Wallet size={22} />
              <div>
                <strong>Official details pending</strong>
                <p>Paybill / till and account numbers will be added here only after the church confirms them.</p>
              </div>
            </div>
            <Link to="/contact" className="btn btn--gold">Ask the church office <ArrowRight size={16} /></Link>
          </Reveal>
          <Reveal className="mpesa-steps" delay={100}>
            {giving.mpesa.steps.map((step) => (
              <div className="mpesa-step" key={step.label}>
                <strong>{step.label}</strong>
                <p>{step.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <FAQ title="Giving questions" />

      <section className="simple-cta">
        <div className="container simple-cta__inner">
          <Reveal>
            <h2>Need to speak with someone?</h2>
            <p>For giving enquiries, receipts or designated donations, contact the church office.</p>
            <p className="muted">{site.phone} · <a href={`mailto:${site.email}`}>{site.email}</a></p>
          </Reveal>
          <Link to="/contact" className="btn btn--gold btn--large">Contact us <ArrowRight size={17} /></Link>
        </div>
      </section>
    </>
  );
}
