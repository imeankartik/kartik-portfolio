import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { hero, site } from '../data/site';
import MediaFrame from './MediaFrame';
import { scrollToId } from '../lib/scroll';
import { mailto } from '../lib/mail';

export default function Hero() {
  const root = useRef(null);
  const media = useRef(null);
  const [inView, setInView] = useState(true);
  const [isFull, setIsFull] = useState(false);
  const reduce = prefersReducedMotion();

  /* Page-load sequence + rotating phrase */
  useLayoutEffect(() => {
    let interval;
    const items = gsap.utils.toArray('.rot__item', root.current);

    const ctx = gsap.context(() => {
      gsap.set(items, { yPercent: 110 });
gsap.set(items[0], { yPercent: 0 });
      if (reduce) return;

      gsap.from('.hero__line-in', {
        yPercent: 112,
        duration: 1.15,
        ease: 'power4.out',
        stagger: 0.09,
        delay: 0.1,
      });
      gsap.from('.hero__aside > *', {
        autoAlpha: 0,
        y: 14,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.08,
        delay: 0.55,
      });
      gsap.fromTo(
        '.hero__media',
        { clipPath: 'inset(0% 0% 100% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.3,
          ease: 'power4.inOut',
          delay: 0.25,
          clearProps: 'clipPath',
        }
      );
      gsap.from('.hero__media .media', { scale: 1.08, duration: 1.7, ease: 'power3.out', delay: 0.25 });
      gsap.from('.pill', { autoAlpha: 0, y: 10, duration: 0.8, ease: 'power3.out', stagger: 0.1, delay: 1.25 });
    }, root);

    if (!reduce && items.length > 1) {
      let i = 0;
      const step = () => {
        const cur = items[i];
        i = (i + 1) % items.length;
        const next = items[i];
        gsap
          .timeline()
          .to(cur, { yPercent: -110, duration: 0.9, ease: 'power3.inOut' }, 0)
          .fromTo(next, { yPercent: 110 }, { yPercent: 0, duration: 0.9, ease: 'power3.inOut' }, 0.08);
      };
      interval = setInterval(step, 3000);
    }

    return () => {
      clearInterval(interval);
      gsap.killTweensOf(items);
      ctx.revert();
    };
  }, [reduce]);

  /* Pause the reel when it's off-screen */
  useEffect(() => {
    if (!media.current) return undefined;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.05 });
    io.observe(media.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onChange = () => setIsFull(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  const toggleFullscreen = () => {
    const el = media.current;
    if (!el) return;
    if (document.fullscreenElement) document.exitFullscreen();
    else (el.requestFullscreen || el.webkitRequestFullscreen)?.call(el);
  };

  return (
    <>
      <section className="hero" id="home" ref={root} data-nav="home">
        <h1 className="hero__title" aria-label={`${hero.lead} ${hero.phrases[0]}`}>
          <span className="hero__line" aria-hidden="true">
            <span className="hero__line-in">{hero.lead}</span>
          </span>
          <span className="hero__line hero__line--mute" aria-hidden="true">
            <span className="hero__line-in">
              <span className="rot">
                {hero.phrases.map((p) => (
                  <span className="rot__item" key={p}>{p}</span>
                ))}
              </span>
            </span>
          </span>
        </h1>

        <div className="hero__aside caps">
          <span className="mute">{site.role}</span>
          {site.available && <span className="status">Available for work</span>}
          <a
  className="ulink"
  href="https://calendly.com/hisharmakartik/30min?month=2026-11"
  target="_blank"
  rel="noopener noreferrer"
>
  Start a project
</a>
        </div>

        <div className="hero__media" ref={media}>
          <MediaFrame
            eager
            tone="paper"
            label="Showreel placeholder"
            src={hero.video.src}
            poster={hero.video.poster}
            playing={inView && !reduce}
          />
          <button type="button" className="pill pill--center" onClick={() => scrollToId('work')}>
            <span className="sq" aria-hidden="true" />
            Scroll
          </button>
          <button type="button" className="pill pill--right" onClick={toggleFullscreen}>
            {isFull ? 'Exit full screen' : 'Full screen'}
          </button>
        </div>
      </section>

      
    </>
  );
}
