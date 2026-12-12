import { Link } from 'react-router-dom';
import { ArrowLeft, Home, Compass } from 'lucide-react';
import { site } from '../data/siteData.js';

export default function NotFound({ message = 'This page could not be found.' }) {
  return (
    <section className="not-found">
      <div className="container not-found__inner">
        <span className="not-found__code">404</span>
        <Compass size={34} />
        <h1>We couldn't find that page.</h1>
        <p>{message} It may have moved, or the link may be incomplete.</p>
        <div className="not-found__actions">
          <Link to="/" className="btn btn--gold"><Home size={16} /> Back to home</Link>
          <Link to="/about" className="btn btn--outline-light">Explore the church <ArrowLeft size={16} /></Link>
        </div>
        <p className="muted">{site.name} · {site.location}</p>
      </div>
    </section>
  );
}
