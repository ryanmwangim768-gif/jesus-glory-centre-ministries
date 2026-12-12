import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { ministries, events, sermons, nav } from '../data/siteData.js';

const staticLabels = {
  ministries: 'Our Ministries',
  services: 'Services',
  sermons: 'Sermons',
  events: 'Events',
  gallery: 'Gallery',
  giving: 'Giving',
  contact: 'Contact Us',
  about: 'About Us',
};

export default function Breadcrumbs() {
  const { pathname } = useLocation();
  const parts = pathname.split('/').filter(Boolean);
  if (!parts.length) return null;

  const crumbs = [{ label: 'Home', path: '/' }];
  let acc = '';

  parts.forEach((part, index) => {
    acc += `/${part}`;
    let label = staticLabels[part] || part.replace(/-/g, ' ');

    if (index === 0 && part === 'ministries' && parts[1]) {
      const found = ministries.find((m) => m.slug === parts[1]);
      if (found) label = staticLabels[part];
    }
    if (index === 1 && parts[0] === 'ministries') {
      label = ministries.find((m) => m.slug === part)?.name || label;
    }
    if (index === 1 && parts[0] === 'events') {
      label = events.find((e) => e.slug === part)?.title || label;
    }
    if (index === 1 && parts[0] === 'sermons') {
      label = sermons.find((s) => s.id === part)?.title || label;
    }

    crumbs.push({ label, path: acc });
  });

  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <div className="container breadcrumbs__inner">
        {crumbs.map((crumb, i) => {
          const last = i === crumbs.length - 1;
          return (
            <span key={crumb.path} className="breadcrumbs__item">
              {!last ? (
                <Link to={crumb.path}>
                  {i === 0 && <Home size={13} aria-hidden="true" />}
                  {crumb.label}
                </Link>
              ) : (
                <span aria-current="page">{crumb.label}</span>
              )}
              {!last && <ChevronRight size={13} aria-hidden="true" />}
            </span>
          );
        })}
      </div>
    </nav>
  );
}
