import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// ScrollToTop: when the pathname changes, scroll the window to top.
export default function ScrollToTop({ behavior = 'smooth' }) {
  const { pathname } = useLocation();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.scrollTo({ top: 0, left: 0, behavior });
    } catch (e) {
      window.scrollTo(0, 0);
    }
  }, [pathname, behavior]);

  return null;
}


