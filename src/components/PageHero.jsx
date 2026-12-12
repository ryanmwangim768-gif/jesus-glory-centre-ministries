import Breadcrumbs from './Breadcrumbs.jsx';

export default function PageHero({ eyebrow, title, lead, image, children, compact = false }) {
  return (
    <section className={`page-hero ${compact ? 'page-hero--compact' : ''}`}>
      {image && (
        <div className="page-hero__bg" style={{ backgroundImage: `url("${image}")` }} aria-hidden="true" />
      )}
      <div className="page-hero__overlay" aria-hidden="true" />
      <div className="container page-hero__content">
        <Breadcrumbs />
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {lead && <p className="page-hero__lead">{lead}</p>}
        {children}
      </div>
    </section>
  );
}
