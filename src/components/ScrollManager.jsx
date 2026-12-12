import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Scroll to the top when the page changes, but keep the position when
    // visitors search or filter within the current page via the URL query.
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
}
