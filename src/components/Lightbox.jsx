import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Lightbox({ images, index, onClose, onNavigate }) {
  useEffect(() => {
    if (index === null || index < 0) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((index + 1) % images.length);
      if (e.key === 'ArrowLeft') onNavigate((index - 1 + images.length) % images.length);
    };
    document.body.classList.add('lightbox-open');
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('lightbox-open');
      window.removeEventListener('keydown', onKey);
    };
  }, [index, images.length, onClose, onNavigate]);

  if (index === null || index < 0 || !images[index]) return null;
  const item = images[index];

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={`Photo: ${item.title}`}>
      <button className="lightbox__close" type="button" onClick={onClose} aria-label="Close photo viewer">
        <X size={26} />
      </button>

      <button
        className="lightbox__nav lightbox__nav--prev"
        type="button"
        onClick={() => onNavigate((index - 1 + images.length) % images.length)}
        aria-label="Previous photo"
      >
        <ChevronLeft size={30} />
      </button>

      <figure className="lightbox__figure">
        <img src={item.src} alt={item.title} />
        <figcaption>
          <span>{item.title}</span>
          <span className="lightbox__count">{index + 1} / {images.length}</span>
        </figcaption>
      </figure>

      <button
        className="lightbox__nav lightbox__nav--next"
        type="button"
        onClick={() => onNavigate((index + 1) % images.length)}
        aria-label="Next photo"
      >
        <ChevronRight size={30} />
      </button>
    </div>
  );
}
