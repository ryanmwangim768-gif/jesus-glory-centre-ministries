import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Compass, Cross, HeartHandshake, Sparkles } from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import SmartImage from '../components/SmartImage.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import PlaceholderNotice from '../components/PlaceholderNotice.jsx';
import FAQ from '../components/FAQ.jsx';
import { about, images } from '../data/siteData.js';

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="Get to know us"
        title="About Us"
        lead={about.intro}
        image={images.congregation}
      />

      <section className="section split-section">
        <div className="container split">
          <Reveal className="split__media">
            <SmartImage src={about.who.image} alt="The church family gathered in worship" />
          </Reveal>
          <Reveal className="split__copy" delay={100}>
            <p className="eyebrow">Our identity</p>
            <h2>{about.who.title}</h2>
            {about.who.paragraphs.map((p) => <p key={p}>{p}</p>)}
            <div className="value-chip"><Cross size={16} /> Christ at the centre</div>
          </Reveal>
        </div>
      </section>

      <section className="section section--cream split-section">
        <div className="container split split--reverse">
          <Reveal className="split__media">
            <SmartImage src={about.history.image} alt="Inside the church sanctuary" />
          </Reveal>
          <Reveal className="split__copy" delay={100}>
            <p className="eyebrow">Our story</p>
            <h2>{about.history.title}</h2>
            {about.history.paragraphs.map((p) => <p key={p}>{p}</p>)}
            <PlaceholderNotice text={about.history.note} />
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Why we exist"
            title="Our Vision & Mission"
            description="A clear compass for all we do as a church family."
          />
          <div className="card-grid card-grid--2">
            <Reveal className="vision-card vision-card--vision">
              <span className="icon-tile"><Compass size={24} /></span>
              <h3>{about.vision.title}</h3>
              <p>{about.vision.text}</p>
              <em>{about.vision.scripture}</em>
            </Reveal>
            <Reveal className="vision-card vision-card--mission" delay={90}>
              <span className="icon-tile"><HeartHandshake size={24} /></span>
              <h3>{about.mission.title}</h3>
              <p>{about.mission.text}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--navy texture-section">
        <div className="container">
          <SectionHeading
            eyebrow="What we believe"
            title="Our Beliefs"
            description="These convictions shape our teaching, worship and life together."
          />
          <div className="card-grid card-grid--3">
            {about.beliefs.map((b, i) => (
              <Reveal className="belief-card" key={b.title} delay={i * 55}>
                <BookOpen size={22} />
                <h3>{b.title}</h3>
                <p>{b.text}</p>
                <span>{b.scripture}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="How we live"
            title="Our Values"
            description="Not just words on a page — the character we want to show in every gathering and relationship."
          />
          <div className="values-grid">
            {about.values.map((v, i) => (
              <Reveal className="value-item" key={v.title} delay={i * 45}>
                <span className="value-number">{String(i + 1).padStart(2, '0')}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container">
          <SectionHeading
            eyebrow="Serving together"
            title="Church Leadership"
            description="Bishop Geoffrey Gachie is confirmed; the remaining roles await confirmed names and photographs."
          />
          <div className="card-grid card-grid--4">
            {about.leadership.map((person, i) => (
              <Reveal className="leader-card" key={person.role} delay={i * 70}>
                <div className="leader-card__image">
                  <SmartImage src={person.image} alt={`${person.role} at Jesus Glory Centre Ministries`} />
                </div>
                <div className="leader-card__body">
                  <h3>{person.name}</h3>
                  <p>{person.role}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <PlaceholderNotice text="The remaining leader names are placeholders. Replace them in siteData.js when the church supplies confirmed details." />
        </div>
      </section>

      <section className="section purpose-section">
        <div className="container split">
          <Reveal className="split__copy">
            <p className="eyebrow">Our calling</p>
            <h2>{about.purpose.title}</h2>
            <p>{about.purpose.text}</p>
            <Link to="/ministries" className="btn btn--navy">Explore our ministries <ArrowRight size={16} /></Link>
          </Reveal>
          <Reveal className="split__media" delay={100}>
            <SmartImage src={about.purpose.image} alt="Worshipper with hands raised" />
          </Reveal>
        </div>
      </section>

      <FAQ title="Questions about our church?" />

      <section className="simple-cta">
        <div className="container simple-cta__inner">
          <div><Sparkles size={26} /><h2>Come and see for yourself.</h2><p>We would love to meet you in Thogoto.</p></div>
          <Link to="/contact" className="btn btn--gold btn--large">Contact us <ArrowRight size={17} /></Link>
        </div>
      </section>
    </>
  );
}
