import { useLayoutEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { brands } from '../data/site';

function Logo({ brand, hidden = false }) {
  return (
    <li className="logo" aria-hidden={hidden || undefined}>
      <i className={`logo__mark logo__mark--${brand.shape}`} aria-hidden="true" />
      <span>{brand.name}</span>
    </li>
  );
}

/** Infinite logo strip. Replace <Logo> contents with <img> when real logos arrive. */
export default function BrandStrip() {
  const track = useRef(null);
  const reduce = prefersReducedMotion();

  useLayoutEffect(() => {
    if (reduce || !track.current) return undefined;
    const ctx = gsap.context(() => {
      const tween = gsap.to(track.current, { xPercent: -50, ease: 'none', duration: 40, repeat: -1 });
      const host = track.current.parentElement;
      const slow = () => gsap.to(tween, { timeScale: 0.2, duration: 0.6, overwrite: true });
      const fast = () => gsap.to(tween, { timeScale: 1, duration: 0.6, overwrite: true });
      host.addEventListener('mouseenter', slow);
      host.addEventListener('mouseleave', fast);
    });
    return () => ctx.revert();
  }, [reduce]);

  return (
    <section className="brands" data-nav="home" aria-label="I've worked with">
      <p className="label mute">I've worked with</p>
      <div className="marquee">
        <ul className="marquee__track" ref={track}>
          {brands.map((b) => <Logo key={b.name} brand={b} />)}
          {brands.map((b) => <Logo key={`${b.name}-copy`} brand={b} hidden />)}
        </ul>
      </div>
    </section>
  );
}
