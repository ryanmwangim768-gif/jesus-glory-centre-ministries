import { Link } from 'react-router-dom';
import { site } from '../data/siteData.js';

export default function Logo({ compact = false, onClick }) {
  return (
    <Link to="/" className={`logo ${compact ? 'logo--compact' : ''}`} onClick={onClick}>
      <span className="logo__mark" aria-hidden="true">
        <img src="/images/church-logo.png" alt="" width="44" height="44" decoding="async" />
      </span>
      <span className="logo__text">
        <strong>JESUS GLORY</strong>
        <span>CENTRE MINISTRIES</span>
        <em>{site.location}</em>
      </span>
    </Link>
  );
}
