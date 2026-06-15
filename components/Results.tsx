'use client';

import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal';

interface StatDef {
  count: number;
  dec?: number;
  suffix?: string;
  label: string;
}

const stats: StatDef[] = [
  { count: 5.0, dec: 1, label: 'Google rating' },
  { count: 63, suffix: '+', label: 'Verified reviews' },
  { count: 15, suffix: ' max', label: 'Students per batch' },
  { count: 12, suffix: '+ yrs', label: 'Teaching experience' },
];

function StatCounter({ count, dec = 0, suffix = '' }: Omit<StatDef, 'label'>) {
  const ref = useRef<HTMLElement>(null);
  const [text, setText] = useState('0');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const obs = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          obs.unobserve(e.target);
          if (reduce) {
            setText(count.toFixed(dec) + suffix);
            return;
          }
          let s = 0;
          const step = count / 55;
          const id = setInterval(() => {
            s += step;
            if (s >= count) {
              s = count;
              clearInterval(id);
            }
            setText(s.toFixed(dec) + suffix);
          }, 22);
        }),
      { threshold: 0.6 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [count, dec, suffix]);

  return <b ref={ref}>{text}</b>;
}

export default function Results() {
  return (
    <Reveal as="section" className="sec results">
      <div className="wrap">
        <div className="stat-grid">
          {stats.map((s, i) => (
            <div className="stat" key={i}>
              <StatCounter count={s.count} dec={s.dec} suffix={s.suffix} />
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
