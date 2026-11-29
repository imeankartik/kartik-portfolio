import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { gsap } from '../lib/gsap';
import { site } from '../data/site';
import Clock from './Clock';
import { useActiveSection } from '../hooks/useActiveSection';
import { scrollToId } from '../lib/scroll';

export default function Header({ onCopyEmail }) {
  const root = useRef(null);
  const nav = useRef(null);
  const menu = useRef(null);
  const active = useActiveSection('home');
  const [open, setOpen] = useState(false);

  /* Desktop: past the first scroll, name/clock/socials fade out and the nav
     closes in to a centred cluster (as on the reference). */
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 901px)', () => {
      const sides = root.current.querySelectorAll('.hdr__side');
      const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.inOut' } });
      tl.to(sides, { autoAlpha: 0, y: -8, duration: 0.35, ease: 'power2.out' }, 0).to(
        nav.current,
        { left: '50%', xPercent: -50, columnGap: '1.8vw', duration: 0.7 },
        0
      );
      let collapsed = null;
      const check = (instant) => {
        const s = window.scrollY > 40;
        if (s === collapsed) return;
        collapsed = s;
        if (instant) tl.progress(s ? 1 : 0);
        else if (s) tl.play();
        else tl.reverse();
      };
      check(true);
      const onScroll = () => check(false);
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => {
        window.removeEventListener('scroll', onScroll);
        tl.kill();
        gsap.set([nav.current, ...sides], { clearProps: 'all' });
      };
    });
    return () => mm.revert();
  }, []);

  /* Mobile menu */
  useEffect(() => {
    if (!open) return undefined;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  useLayoutEffect(() => {
    if (!open || !menu.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        menu.current,
        { clipPath: 'inset(0% 0% 100% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7, ease: 'power3.inOut' }
      );
      gsap.from('.menu__link, .menu__foot > *', {
        yPercent: 40,
        autoAlpha: 0,
        duration: 0.8,
        stagger: 0.06,
        delay: 0.25,
        ease: 'power3.out',
      });
    }, menu);
    return () => ctx.revert();
  }, [open]);

  const go = (id) => (e) => {
    e.preventDefault();
    scrollToId(id);
  };
  const goFromMenu = (id) => (e) => {
    e.preventDefault();
    setOpen(false);
    setTimeout(() => scrollToId(id), 80);
  };

  return (
    <>
      <header className="hdr" ref={root}>
        <a
  className="hdr__item hdr__side hdr__name"
  style={{ color: '#FF5B04' }}
  href="#home"
  onClick={go('home')}
>
          {site.name}
        </a>
        <Clock className="hdr__item hdr__side hdr__clock" />

        <nav className="hdr__item hdr__nav" ref={nav} aria-label="Primary">
          {site.nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`hdr__link${active === item.id ? ' is-active' : ''}`}
              aria-current={active === item.id ? 'true' : undefined}
              onClick={go(item.id)}
            >
              <span className="sq" aria-hidden="true" />
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hdr__item hdr__side hdr__socials">
          {site.socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
              {s.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          className="hdr__item hdr__menu"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
        >
          Menu
        </button>
      </header>

      {open && (
        <div className="menu" ref={menu} role="dialog" aria-modal="true" aria-label="Menu">
          <div className="menu__top">
            <span className="caps">{site.name}</span>
            <button type="button" className="menu__close caps" onClick={() => setOpen(false)}>
              <X size={14} strokeWidth={1.5} aria-hidden="true" />
              Close
            </button>
          </div>
          <nav className="menu__nav" aria-label="Menu">
            {site.nav.map((item) => (
              <a key={item.id} className="menu__link" href={`#${item.id}`} onClick={goFromMenu(item.id)}>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="menu__foot">
            <button type="button" className="menu__mail" onClick={onCopyEmail}>
              {site.email} <span className="caps mute">Copy</span>
            </button>
            <div className="menu__socials caps">
              {site.socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
