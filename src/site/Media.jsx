import { useEffect, useRef, useState } from 'react';

const media = '/assets/media/';

export function Photo({ id, alt = '', className = '', eager = false }) {
  return <figure className={`photo ${className}`}>
    <img src={media + id + '.jpg'} alt={alt} loading={eager ? 'eager' : 'lazy'} />
  </figure>;
}

// The two homepage edits use different takes, each lasting four seconds.
export function WorkFilm() {
  const [portrait, setPortrait] = useState(() => matchMedia('(max-width: 760px)').matches);
  useEffect(() => {
    const screen = matchMedia('(max-width: 760px)');
    const resize = () => setPortrait(screen.matches);
    screen.addEventListener('change', resize);
    return () => screen.removeEventListener('change', resize);
  }, []);
  const name = portrait ? 'network-mobile' : 'network';
  return <Film key={name} name={name} label="Experts at work across different fields" />;
}

export function Film({name, label, poster = name}) {
  const film = useRef(null);

  useEffect(() => {
    const el = film.current;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    function updatePlayback() {
      if (visible && !motion.matches) el.play().catch(() => {});
      else el.pause();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updatePlayback();
    });
    observer.observe(el);
    motion.addEventListener('change', updatePlayback);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', updatePlayback);
    };
  }, []);

  return <figure className={`film film-${name}`}>
    <video ref={film} src={media + name + '.mp4'} poster={media + poster + '.jpg'}
      aria-label={label} loop muted playsInline preload="none"/>
  </figure>;
}
