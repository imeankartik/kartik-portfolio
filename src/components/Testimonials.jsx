import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsap';
import { testimonials } from '../data/site';

const pad = (n) => String(n).padStart(2, '0');

export default function Testimonials() {
  const root = useRef(null);
  const textRef = useRef(null);
  const revealed = useRef(false);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const reduce = prefersReducedMotion();
  const n = testimonials.length;
  const t = testimonials[i];
  const words = t.quote.split(' ');

  /* Auto-advance while visible; hover or focus pauses it */
  useEffect(() => {
    if (paused || reduce || n < 2 || !inView) return undefined;
    const id = setTimeout(() => setI((v) => (v + 1) % n), 7000);
    return () => clearTimeout(id);
  }, [i, paused, reduce, n, inView]);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 });
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  /* Words rise out of a mask; first reveal waits for scroll */
  useLayoutEffect(() => {
    if (reduce) return undefined;
    const w = textRef.current.querySelectorAll('.w > span');
    const meta = root.current.querySelectorAll('.quote__by');
    gsap.set(w, { yPercent: 112 });
    gsap.set(meta, { autoAlpha: 0, y: 10 });
    const play = () => {
      gsap.to(w, { yPercent: 0, duration: 0.95, stagger: 0.022, ease: 'power3.out' });
      gsap.to(meta, { autoAlpha: 1, y: 0, duration: 0.7, delay: 0.3, ease: 'power3.out' });
    };
    if (!revealed.current) {
      const st = ScrollTrigger.create({
        trigger: root.current,
        start: 'top 70%',
        once: true,
        onEnter: () => { revealed.current = true; play(); },
      });
      return () => st.kill();
    }
    play();
    return undefined;
  }, [i, reduce]);

  return (
    <section
      className="quotes"
      id="testimonials"
      ref={root}
      data-nav="about"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <h2 className="label">Kind words</h2>

      <blockquote className="quote" key={i}>
        <p className="quote__text" ref={textRef}>
          <span className="quote__mark" aria-hidden="true">“</span>
          {words.map((w, k) => (
            <span key={k}>
              <span className="w"><span>{w}{k === words.length - 1 ? '”' : ''}</span></span>{' '}
            </span>
          ))}
        </p>
        <footer className="quote__by caps">
          <span className="quote__name">{t.name}</span>
          <span className="mute">{t.role}</span>
        </footer>
      </blockquote>

      <div className="counter caps">
        <span className="counter__n" aria-live="polite">{pad(i + 1)} / {pad(n)}</span>
        <div className="counter__dots">
          {testimonials.map((_, k) => (
            <button
              key={k}
              type="button"
              className={k === i ? 'is-on' : ''}
              aria-label={`Show testimonial ${k + 1}`}
              aria-current={k === i ? 'true' : undefined}
              onClick={() => setI(k)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
