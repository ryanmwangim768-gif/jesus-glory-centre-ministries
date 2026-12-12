import Reveal from './Reveal.jsx';

export default function SectionHeading({ eyebrow, title, description, align = 'left', action }) {
  return (
    <Reveal className={`section-heading section-heading--${align}`}>
      <div className="section-heading__body">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2>{title}</h2>
        {description && <p className="section-heading__description">{description}</p>}
      </div>
      {action && <div className="section-heading__action">{action}</div>}
    </Reveal>
  );
}
