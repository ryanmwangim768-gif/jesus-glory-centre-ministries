import { Link } from 'react-router-dom';
import { Facebook, Instagram, Youtube, MapPin, ArrowUpRight, Mail, Phone, MessageCircle } from 'lucide-react';
import Logo from './Logo.jsx';
import { site, nav, ministries, youtubeLive } from '../data/siteData.js';

const socialIcons = { facebook: Facebook, instagram: Instagram, youtube: Youtube };

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-about">
          <Logo compact />
          <p>{site.description}</p>
          <div className="footer-social">
            {site.social.map((s) => {
              const Icon = socialIcons[s.network] || ArrowUpRight;
              return (
                <a key={s.network} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} title={s.label}>
                  <Icon size={17} />
                </a>
              );
            })}
            <a href={site.whatsapp} target="_blank" rel="noreferrer" aria-label="Contact on WhatsApp" title="WhatsApp">
              <MessageCircle size={17} />
            </a>
          </div>
          <a className="footer-live" href={youtubeLive.liveUrl} target="_blank" rel="noreferrer">
            <span className="live-dot" aria-hidden="true" /> Watch services live
          </a>
        </div>

        <div className="footer-col">
          <h3>Explore</h3>
          <ul>
            {nav.map((item) => (
              <li key={item.path}>
                <Link to={item.path}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h3>Ministries</h3>
          <ul>
            {ministries.map((m) => (
              <li key={m.slug}>
                <Link to={`/ministries/${m.slug}`}>{m.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h3>Find Us</h3>
          <ul className="footer-contact">
            <li><MapPin size={16} /> <span>{site.location}</span></li>
            <li><Phone size={16} /> <span>{site.phone}</span></li>
            <li><Mail size={16} /> <a href={`mailto:${site.email}`}>{site.email}</a></li>
          </ul>
          <a className="footer-map-link" href={site.mapsLink} target="_blank" rel="noreferrer">
            Open in Google Maps <ArrowUpRight size={14} />
          </a>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <p className="footer-note">Made with faith in Thogoto, Kenya.</p>
        <div>
          <Link to="/about">About</Link>
          <Link to="/giving">Giving</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
