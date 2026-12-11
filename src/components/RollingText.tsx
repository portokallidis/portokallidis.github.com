import { useEffect, useRef } from 'react';
import { practiceAreas } from '../content';

export default function RollingText() {
  const viewport = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const strip = viewport.current;
    if (!strip) return;
    const motion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    let previousY = window.scrollY;
    function rollWithPage() {
      const delta = window.scrollY - previousY;
      previousY = window.scrollY;
      if (!strip || !delta || motion?.matches || strip === document.activeElement) return;
      const bounds = strip.getBoundingClientRect();
      if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) return;
      strip.scrollLeft += delta * (strip.scrollWidth - strip.clientWidth) / window.innerHeight;
    }
    window.addEventListener('scroll', rollWithPage, { passive: true });
    return () => window.removeEventListener('scroll', rollWithPage);
  }, []);

  return <div ref={viewport} className="ticker" role="region" aria-label="Areas of practice" tabIndex={0}>
    <ul className="type-strip" role="list">
      {practiceAreas.map(label => <li key={label}>{label}</li>)}
    </ul>
  </div>;
}
