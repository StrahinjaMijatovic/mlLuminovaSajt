'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Runs the engrave gesture whenever the wrapped drawing enters the
 * viewport — including again on the way back up. The drawing re-arms
 * only after it has left the screen completely, so it never blanks
 * while visible. Without JavaScript, or under prefers-reduced-motion,
 * the drawing simply appears complete.
 */
export default function DrawOnView({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const drawn = useRef(false);
  const [state, setState] = useState<'idle' | 'waiting' | 'drawn'>('idle');
  const [epoch, setEpoch] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.intersectionRatio >= 0.3) {
            drawn.current = true;
            setState('drawn');
          } else if (!entry.isIntersecting) {
            // Fully off-screen: re-arm so the gesture replays on return.
            if (drawn.current) {
              drawn.current = false;
              setEpoch((e) => e + 1);
            }
            setState('waiting');
          }
        }
      },
      { threshold: [0, 0.3] },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const stateClass =
    state === 'waiting'
      ? 'engrave engrave--waiting'
      : state === 'drawn'
        ? 'engrave engrave--drawn'
        : 'engrave';

  return (
    <div ref={ref} className={className}>
      <div key={epoch} className={stateClass}>
        {children}
      </div>
    </div>
  );
}
