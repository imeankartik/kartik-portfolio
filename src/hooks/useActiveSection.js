import { useEffect, useState } from 'react';

/** Tracks which [data-nav] section sits in the middle of the viewport. */
export function useActiveSection(initial = 'home') {
  const [active, setActive] = useState(initial);

  useEffect(() => {
    const els = [...document.querySelectorAll('[data-nav]')];
    if (!els.length) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.dataset.nav);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return active;
}
