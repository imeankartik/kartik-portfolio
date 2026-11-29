import { useEffect, useLayoutEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { gsap } from '../lib/gsap';
import MediaFrame from './MediaFrame';

export default function VideoModal({ project, onClose }) {
  const root = useRef(null);
  const closeBtn = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(root.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4, ease: 'power2.out' });
      gsap.fromTo('.modal__stage', { y: 24, scale: 0.97 }, { y: 0, scale: 1, duration: 0.8, ease: 'power3.out' });
    }, root);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const previous = document.activeElement;
    document.body.style.overflow = 'hidden';
    closeBtn.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      previous?.focus?.();
    };
  }, [onClose]);

  return (
    <div
      className="modal"
      ref={root}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <button type="button" className="modal__close caps" ref={closeBtn} onClick={onClose}>
        <X size={14} strokeWidth={1.5} aria-hidden="true" />
        Close
      </button>
      <div className="modal__stage">
        <MediaFrame
          eager
          playing
          controls
          muted={false}
          loop={false}
          src={project.src}
          poster={project.poster}
          tone={project.tone}
          label="Placeholder video"
        />
      </div>
      <p className="modal__cap caps">
        {project.title} <span className="mute">{project.category}, {project.year}</span>
      </p>
    </div>
  );
}
