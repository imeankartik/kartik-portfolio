import { useLayoutEffect, useRef } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsap';
import { services } from '../data/site';

const pad = (n) => String(n).padStart(2, '0');

export default function Services() {
  const root = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      const rules = gsap.utils.toArray('.svc__rule');
      const bodies = gsap.utils.toArray('.svc__body');
      gsap.set(rules, { scaleX: 0 });
      gsap.set(bodies, { autoAlpha: 0, y: 18 });
      ScrollTrigger.create({
        trigger: '.services__grid',
        start: 'top 80%',
        once: true,
        onEnter: () => {
          gsap.to(rules, { scaleX: 1, duration: 1.2, ease: 'power4.inOut', stagger: 0.1 });
          gsap.to(bodies, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.1, delay: 0.3 });
        },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="services" id="services" ref={root} data-nav="about">
      <h2 className="label">Services</h2>
      <ol className="services__grid">
        {services.map((s, i) => (
          <li className="svc" key={s.title}>
            <span className="svc__rule" aria-hidden="true" />
            <div className="svc__body">
              <span className="svc__num mute">{pad(i + 1)}</span>
              <h3 className="svc__title">{s.title}</h3>
              <p className="svc__text mute">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
