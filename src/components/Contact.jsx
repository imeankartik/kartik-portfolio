import { useLayoutEffect, useRef } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsap';
import { contact, site } from '../data/site';
import { mailto } from '../lib/mail';
import Clock from './Clock';

export default function Contact({ onCopyEmail }) {
  const root = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      const lines = gsap.utils.toArray('.big__text');
      const tags = gsap.utils.toArray('.big__tag');
      gsap.set(lines, { yPercent: 108 });
      gsap.set(tags, { autoAlpha: 0 });
      ScrollTrigger.create({
        trigger: '.contact__list',
        start: 'top 80%',
        once: true,
        onEnter: () => {
          gsap.to(lines, { yPercent: 0, duration: 1.2, ease: 'power4.out', stagger: 0.1 });
          gsap.to(tags, { autoAlpha: 1, duration: 0.8, stagger: 0.1, delay: 0.7 });
        },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="contact" id="contact" ref={root} data-nav="contact">
      <div className="contact__main">
        <h2 className="label">{contact.headline}</h2>

        <ul className="contact__list">
          <li>
            <button type="button" className="big" onClick={onCopyEmail} aria-label={`Copy email address ${site.email}`}>
              <span className="big__mask"><span className="big__text">{site.email}</span></span>
              <span className="big__tag caps mute">Copy</span>
            </button>
          </li>
          {site.socials.map((s) => (
            <li key={s.label}>
              <a className="big" href={s.href} target="_blank" rel="noopener noreferrer">
                <span className="big__mask"><span className="big__text">{s.label}</span></span>
                <span className="big__tag caps mute">{s.cta}</span>
              </a>
            </li>
          ))}
        </ul>

        <p className="contact__alt">
          {contact.formLead}{' '}
          <a
  className="ulink"
  href="https://calendly.com/hisharmakartik/30min?month=2026-11"
  target="_blank"
  rel="noopener noreferrer"
>
  {contact.formCta}
</a>
        </p>
      </div>

      <footer className="foot caps">
        <span className="status">{site.available ? 'Available for work' : 'Fully booked'}</span>
        <Clock className="foot__clock mute" />
        <span className="mute">© {new Date().getFullYear()} {site.name}</span>
      </footer>
    </section>
  );
}
