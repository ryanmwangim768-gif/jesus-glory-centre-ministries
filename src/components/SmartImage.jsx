import { useState } from 'react';
import { ImageOff } from 'lucide-react';

/** Image with a graceful, on-brand fallback if a remote photo fails to load. */
export default function SmartImage({ src, alt, className = '', priority = false, ...rest }) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (failed) {
    return (
      <div className={`smart-image-fallback ${className}`} role="img" aria-label={alt}>
        <ImageOff size={28} aria-hidden="true" />
        <span>Image coming soon</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={`${className} ${loaded ? 'is-loaded' : ''}`}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
      {...rest}
    />
  );
}
