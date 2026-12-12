import { useMemo, useState } from 'react';
import { Image as ImageIcon, ZoomIn } from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import SmartImage from '../components/SmartImage.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import Lightbox from '../components/Lightbox.jsx';
import { gallery, galleryCategories, images } from '../data/siteData.js';

export default function Gallery() {
  const [category, setCategory] = useState('All');
  const [active, setActive] = useState(null);

  const visible = useMemo(
    () => (category === 'All' ? gallery : gallery.filter((g) => g.category === category)),
    [category]
  );

  const openIndex = (index) => setActive(index);
  const navigate = (next) => setActive(next);

  return (
    <>
      <PageHero
        eyebrow="Moments & memories"
        title="Photo Gallery"
        lead="A glimpse of worship, fellowship, celebration and service in the life of our church family in Thogoto."
        image={images.worship}
      />

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Explore the gallery"
            title="Life at Jesus Glory Centre"
            description="Select a photo to open the lightbox. Use the arrow buttons or your keyboard to move between images."
          />

          <div className="filter-chips" role="group" aria-label="Filter photos by category">
            {galleryCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`chip ${category === cat ? 'is-active' : ''}`}
                aria-pressed={category === cat}
                onClick={() => { setCategory(cat); setActive(null); }}
              >
                {cat}
              </button>
            ))}
          </div>

          {visible.length ? (
            <div className="gallery-grid">
              {visible.map((item, i) => (
                <Reveal className="gallery-item" key={`${item.src}-${i}`} delay={(i % 4) * 55}>
                  <button type="button" onClick={() => openIndex(i)} aria-label={`Enlarge photo: ${item.title}`}>
                    <SmartImage src={item.src} alt={item.title} />
                    <span className="gallery-item__overlay">
                      <ZoomIn size={22} />
                      <span><strong>{item.title}</strong><em>{item.category}</em></span>
                    </span>
                  </button>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="empty-state" role="status">
              <ImageIcon size={34} />
              <h3>No photos in this category yet</h3>
              <p>Choose another category to keep exploring.</p>
              <button className="btn btn--navy btn--small" type="button" onClick={() => setCategory('All')}>Show all photos</button>
            </div>
          )}
        </div>
      </section>

      <Lightbox images={visible} index={active} onClose={() => setActive(null)} onNavigate={navigate} />
    </>
  );
}
