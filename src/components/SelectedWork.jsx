import { useLayoutEffect, useMemo, useRef, useState, useCallback } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsap';
import { projects } from '../data/site';
import ProjectCard from './ProjectCard';
import ProjectIndex from './ProjectIndex';
import VideoModal from './VideoModal';

const chunk = (arr, n) => Array.from({ length: Math.ceil(arr.length / n) }, (_, i) => arr.slice(i * n, i * n + n));

export default function SelectedWork() {
  const root = useRef(null);
  const cursor = useRef(null);
  const labelIn = useRef(null);
  const follow = useRef({});
  const [view, setView] = useState('grid');
  const [openId, setOpenId] = useState(null);
  const [hoverId, setHoverId] = useState(null);
  const reduce = prefersReducedMotion();
  const rows = useMemo(() => chunk(projects, 2), []);
  const opened = projects.find((p) => p.id === openId);

  /* "Play" label that follows the pointer over a project.
     Position lives on the outer element (quickTo uses overwrite:true, which
     would kill any fade/scale tween on the same target); fade and scale live
     on the inner element. Reduced motion skips the easing entirely. */
  useLayoutEffect(() => {
    gsap.set(cursor.current, { xPercent: -50, yPercent: -50 });
    gsap.set(labelIn.current, { autoAlpha: 0, scale: 0.85 });
    if (reduce) {
      follow.current.x = (v) => gsap.set(cursor.current, { x: v });
      follow.current.y = (v) => gsap.set(cursor.current, { y: v });
    } else {
      follow.current.x = gsap.quickTo(cursor.current, 'x', { duration: 0.45, ease: 'power3.out' });
      follow.current.y = gsap.quickTo(cursor.current, 'y', { duration: 0.45, ease: 'power3.out' });
    }
  }, [reduce]);

  const onMove = useCallback((e) => {
    follow.current.x?.(e.clientX);
    follow.current.y?.(e.clientY);
  }, []);

  const onEnter = useCallback((id, e) => {
    setHoverId(id);
    if (!e) return;
    if (gsap.getProperty(labelIn.current, 'opacity') < 0.05) {
      gsap.set(cursor.current, { x: e.clientX, y: e.clientY });
    }
    onMove(e);
    gsap.to(labelIn.current, { autoAlpha: 1, scale: 1, duration: 0.3, ease: 'power3.out', overwrite: 'auto' });
  }, [onMove]);

  const onLeave = useCallback(() => {
    setHoverId(null);
    gsap.to(labelIn.current, { autoAlpha: 0, scale: 0.85, duration: 0.25, overwrite: 'auto' });
  }, []);

  const close = useCallback(() => setOpenId(null), []);

  /* Scroll reveal for cards / index rows; re-runs when the view toggles */
  useLayoutEffect(() => {
    if (reduce) return undefined;
    const ctx = gsap.context(() => {
      if (view === 'grid') {
        gsap.utils.toArray('.card').forEach((card) => {
          const media = card.querySelector('.card__media');
          const caption = card.querySelector('.card__caption');
          gsap.set(media, { clipPath: 'inset(0% 0% 100% 0%)' });
          gsap.set(caption, { autoAlpha: 0, y: 14 });
          ScrollTrigger.create({
            trigger: card,
            start: 'top 85%',
            once: true,
            onEnter: () => {
              gsap.to(media, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'power4.inOut', clearProps: 'clipPath' });
              gsap.to(caption, { autoAlpha: 1, y: 0, duration: 0.9, delay: 0.45, ease: 'power3.out' });
            },
          });
        });
      } else {
        gsap.from('.index__row', { autoAlpha: 0, y: 16, duration: 0.8, stagger: 0.06, ease: 'power3.out' });
      }
    }, root);
    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => ctx.revert();
  }, [view, reduce]);

  return (
    <section className="work" id="work" ref={root} data-nav="work">
      <div className="work__head">
        <h2 className="label">Selected work</h2>
        <div className="toggle caps" role="group" aria-label="View">
          <button type="button" className={view === 'grid' ? 'is-on' : ''} aria-pressed={view === 'grid'} onClick={() => setView('grid')}>Grid</button>
          <button type="button" className={view === 'index' ? 'is-on' : ''} aria-pressed={view === 'index'} onClick={() => setView('index')}>Index</button>
        </div>
      </div>

      {view === 'grid' ? (
        <div className="work__grid">
          {rows.map((row, r) => (
            <div className="work-row" key={r}>
              {row.map((p) => (
                <ProjectCard
                  key={p.id}
                  project={p}
                  index={projects.indexOf(p)}
                  hovering={hoverId === p.id}
                  onOpen={setOpenId}
                  onEnter={onEnter}
                  onLeave={onLeave}
                  onMove={onMove}
                />
              ))}
            </div>
          ))}
        </div>
      ) : (
        <ProjectIndex projects={projects} onOpen={setOpenId} />
      )}

      <div className="cursor-label" ref={cursor} aria-hidden="true">
        <span className="cursor-label__in caps" ref={labelIn}>Play</span>
      </div>
      {opened && <VideoModal project={opened} onClose={close} />}
    </section>
  );
}
