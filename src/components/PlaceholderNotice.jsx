import { Info } from 'lucide-react';
import { site } from '../data/siteData.js';

export default function PlaceholderNotice({ text }) {
  return (
    <div className="placeholder-notice" role="note">
      <Info size={17} aria-hidden="true" />
      <p>{text || site.notice}</p>
    </div>
  );
}
