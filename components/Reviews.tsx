'use client';

import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal';
import { reviews } from '@/lib/data';

export default function Reviews() {
  const [idx, setIdx] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const reduceRef = useRef(false);
  const len = reviews.length;

  const startTimer = () => {
    if (reduceRef.current) return;
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => setIdx((i) => (i + 1) % len), 5500);
  };

  useEffect(() => {
    reduceRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    startTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const next = () => {
    setIdx((i) => (i + 1) % len);
    startTimer();
  };
  const prev = () => {
    setIdx((i) => (i - 1 + len) % len);
    startTimer();
  };
  const goDot = (i: number) => setIdx(((i % len) + len) % len);

  return (
    <section className="sec" id="reviews" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <Reveal className="sec-head" style={{ textAlign: 'center', margin: '0 auto 50px' }}>
          <p className="eyebrow" style={{ justifyContent: 'center' }}>
            Straight from Google
          </p>
          <h2>5.0 stars, and the stories behind them</h2>
        </Reveal>
        <Reveal className="rev-slider">
          <div
            className="rev-track"
            id="revTrack"
            style={{ transform: `translateX(-${idx * 100}%)` }}
          >
            {reviews.map((r, i) => {
              const init = r.n.trim()[0] || '★';
              return (
                <div className="rev-slide" key={i}>
                  <div className="rev-card">
                    <div className="stars">★★★★★</div>
                    <p>&quot;{r.t}&quot;</p>
                    <div className="rev-meta">
                      <div className="rev-av">{init}</div>
                      <div>
                        <b>{r.n}</b>
                        <small>{r.m}</small>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="rev-nav">
            <button id="revPrev" aria-label="Previous review" onClick={prev}>
              ‹
            </button>
            <div className="rev-dots" id="revDots">
              {reviews.map((_, i) => (
                <i
                  key={i}
                  className={i === idx ? 'on' : ''}
                  onClick={() => goDot(i)}
                ></i>
              ))}
            </div>
            <button id="revNext" aria-label="Next review" onClick={next}>
              ›
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
