import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import PlaceholderNotice from '../components/PlaceholderNotice.jsx';
import ContactForm from '../components/ContactForm.jsx';
import FAQ from '../components/FAQ.jsx';
import { site, images } from '../data/siteData.js';

export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="We'd love to hear from you"
        title="Contact Us"
        lead="Questions, prayer requests, ministry enquiries or a plan to visit — reach out and we will be glad to respond."
        image={images.interior}
      />

      <section className="section">
        <div className="container contact-layout">
          <Reveal className="contact-info">
            <SectionHeading eyebrow="Find us" title="Come and connect" />
            <div className="contact-info__list">
              <div className="contact-info__item">
                <span className="icon-tile"><MapPin size={21} /></span>
                <div><h3>Location</h3><p>{site.location}</p>
                  <a href={site.mapsLink} target="_blank" rel="noreferrer">Open in Google Maps <ArrowUpRight size={13} /></a>
                </div>
              </div>
              <div className="contact-info__item">
                <span className="icon-tile"><Phone size={21} /></span>
                <div><h3>Phone</h3><p>{site.phone}</p></div>
              </div>
              <div className="contact-info__item">
                <span className="icon-tile"><Mail size={21} /></span>
                <div><h3>Email</h3><p><a className="contact-email-link" href={`mailto:${site.email}`}>{site.email}</a></p></div>
              </div>
            </div>
            <a className="btn btn--green btn--large whatsapp-btn" href={site.whatsapp} target="_blank" rel="noreferrer">
              <MessageCircle size={18} /> WhatsApp us
            </a>
            <PlaceholderNotice text="Phone and WhatsApp details are still placeholders. Replace them with confirmed church contact information." />
          </Reveal>

          <Reveal className="contact-form-card" delay={100}>
            <p className="eyebrow">Send a message</p>
            <h2>Write to us</h2>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <section className="section map-section">
        <div className="container">
          <SectionHeading
            eyebrow="Directions"
            title="Find us in Thogoto"
            description="The map below is centred on Thogoto, Kenya. Confirm the exact church location and pin with the office before publishing."
          />
          <Reveal className="map-frame">
            <iframe
              title="Map showing Jesus Glory Centre Ministries, Thogoto"
              src={site.maps}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </Reveal>
        </div>
      </section>

      <FAQ title="Still have a question?" />
    </>
  );
}
