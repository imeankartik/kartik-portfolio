import { useLayoutEffect, useRef } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsap';
import { about } from '../data/site';
import { scrollToId } from '../lib/scroll';

export default function About() {
  const root = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      const targets = gsap.utils.toArray('.about__title, .about__body > *, .about__meta > div');
      gsap.set(targets, { autoAlpha: 0, y: 22 });
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top 70%',
        once: true,
        onEnter: () => gsap.to(targets, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.08, ease: 'power3.out' }),
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="about" id="about" ref={root} data-nav="about">
      <h2 className="about__title">About</h2>
      <div>
        <div className="about__body">
          {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
          <a
            className="ulink"
            href="#contact"
            onClick={(e) => { e.preventDefault(); scrollToId('contact'); }}
          >
            Work with me
          </a>
        </div>
        <dl className="about__meta">
          {about.meta.map((m) => (
            <div key={m.label}>
              <dt className="caps mute">{m.label}</dt>
              <dd>{m.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
