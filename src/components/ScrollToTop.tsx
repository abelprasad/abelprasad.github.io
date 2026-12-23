import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  const prevPathname = useRef<string | null>(null);

  useEffect(() => {
    const pageChanged = prevPathname.current !== pathname;
    prevPathname.current = pathname;
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        // Landing from another page (or first load): jump straight to the
        // section so the nav highlight matches. Same-page clicks keep the
        // browser's smooth anchor scroll.
        el.scrollIntoView(pageChanged ? { behavior: 'instant' as ScrollBehavior } : undefined);
        return;
      }
    }
    if (pageChanged) window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;
