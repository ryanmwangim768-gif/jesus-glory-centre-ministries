import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Minus } from 'lucide-react';
import { faqs } from '../data/siteData.js';
import Reveal from './Reveal.jsx';

export default function FAQ({ items = faqs, title = 'Frequently asked questions' }) {
  const [open, setOpen] = useState(0);

  return (
    <section className="section section--cream">
      <div className="container faq-layout">
        <Reveal className="faq-intro">
          <p className="eyebrow">Questions & answers</p>
          <h2>{title}</h2>
          <p>Can’t find what you are looking for? Send us a message and we will gladly help.</p>
          <Link className="text-link" to="/contact">Contact the church office →</Link>
        </Reveal>
        <div className="faq-list">
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal className={`faq-item ${isOpen ? 'is-open' : ''}`} key={item.question} delay={i * 50}>
                <button
                  type="button"
                  className="faq-item__question"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  <span>{item.question}</span>
                  {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                </button>
                <div className="faq-item__answer" id={`faq-panel-${i}`} hidden={!isOpen}>
                  <p>{item.answer}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
