import { useEffect, useRef, useState } from 'react';

/**
 * Video with a designed placeholder underneath.
 * - Lazy: the <video> is only mounted once the frame is near the viewport.
 * - Falls back to the placeholder if `src` is missing or fails to load.
 * - `playing` is controlled by the parent (hover preview, in-view autoplay).
 */
export default function MediaFrame({
  src,
  poster,
  tone = 'paper',
  label = 'Placeholder video',
  playing = false,
  eager = false,
  loop = true,
  muted = true,
  controls = false,
  className = '',
}) {
  const wrap = useRef(null);
  const vid = useRef(null);
  const [near, setNear] = useState(eager);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(!src);

  useEffect(() => {
    if (near || !wrap.current) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: '600px' }
    );
    io.observe(wrap.current);
    return () => io.disconnect();
  }, [near]);

  useEffect(() => {
    const v = vid.current;
    if (!v) return;
    if (playing) {
      const p = v.play();
      if (p && p.catch) p.catch(() => {});
    } else {
      v.pause();
      if (!controls) {
        try { v.currentTime = 0; } catch { /* not seekable yet */ }
      }
    }
  }, [playing, near, ready, controls]);

  return (
    <div ref={wrap} className={`media ${className}`} data-tone={tone}>
      <div className="media__ph" aria-hidden="true">
        <span className="media__ph-label">{label}</span>
      </div>
      {near && !failed && (
        <video
          ref={vid}
          className={`media__video${ready ? ' is-ready' : ''}`}
          src={src}
          poster={poster || undefined}
          muted={muted}
          loop={loop}
          playsInline
          controls={controls}
          preload={eager ? 'auto' : 'metadata'}
          onLoadedData={() => setReady(true)}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
