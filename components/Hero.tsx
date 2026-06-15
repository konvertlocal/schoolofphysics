'use client';

import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [liveF, setLiveF] = useState('ma');

  /* ===== Hero particle field ===== */
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    const parts: Particle[] = [];
    const mouse = { x: -999, y: -999 };
    let raf = 0;

    function size() {
      w = cv!.width = window.innerWidth;
      h = cv!.height = (cv!.parentElement as HTMLElement).offsetHeight;
    }
    size();

    const N = window.innerWidth < 680 ? 34 : 64;
    for (let i = 0; i < N; i++)
      parts.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 1.8 + 0.6,
      });

    const onResize = () => size();
    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onOut = () => {
      mouse.x = -999;
      mouse.y = -999;
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseout', onOut);

    function tick() {
      ctx!.clearRect(0, 0, w, h);
      for (const p of parts) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        const dx = p.x - mouse.x,
          dy = p.y - mouse.y,
          d = Math.hypot(dx, dy);
        if (d < 140) {
          p.x += (dx / d) * 1.4;
          p.y += (dy / d) * 1.4;
        }
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.r, 0, 7);
        ctx!.fillStyle = 'rgba(70,230,212,.7)';
        ctx!.fill();
      }
      for (let i = 0; i < parts.length; i++)
        for (let j = i + 1; j < parts.length; j++) {
          const a = parts[i],
            b = parts[j],
            dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 118) {
            ctx!.beginPath();
            ctx!.moveTo(a.x, a.y);
            ctx!.lineTo(b.x, b.y);
            ctx!.strokeStyle = 'rgba(154,163,199,' + 0.16 * (1 - dist / 118) + ')';
            ctx!.lineWidth = 1;
            ctx!.stroke();
          }
        }
      raf = requestAnimationFrame(tick);
    }

    if (!reduce) {
      tick();
    } else {
      for (const p of parts) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 7);
        ctx.fillStyle = 'rgba(70,230,212,.5)';
        ctx.fill();
      }
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseout', onOut);
    };
  }, []);

  /* ===== Live F=ma cycling in hero card ===== */
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    const vals = ['ma', 'dp/dt', 'm·a', 'GmM/r²'];
    let i = 0;
    const id = setInterval(() => {
      i = (i + 1) % vals.length;
      setLiveF(vals[i]);
    }, 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="hero" id="top">
      <canvas id="field" ref={canvasRef}></canvas>
      <div className="wrap hero-grid">
        <div>
          <Reveal className="badge-rate">
            <span className="stars">★★★★★</span>
            <b>5.0</b>
            <span className="pill">63 Google reviews</span>
          </Reveal>
          <Reveal as="p" className="eyebrow">
            JEE · NEET · Olympiad · Class 11 &amp; 12
          </Reveal>
          <Reveal as="h1">
            Physics that finally <em>clicks</em> — and ranks that prove it.
          </Reveal>
          <Reveal as="p" className="lede">
            Small batches. One teacher who actually knows your name. Weekly tests that build real
            momentum toward IIT &amp; medical college.
          </Reveal>
          <Reveal className="hero-cta">
            <a className="btn btn-gold" href="#contact">
              Book a free demo class
            </a>
            <a className="btn btn-ghost" href="#lab">
              Play with a physics sim →
            </a>
          </Reveal>
          <Reveal className="trust-row">
            <div>
              <b>12+</b>years mentoring
            </div>
            <div>
              <b>≤15</b>students per batch
            </div>
            <div>
              <b>7 days</b>doubt support
            </div>
          </Reveal>
        </div>
        <Reveal className="chalk-card" aria-hidden="true">
          <h4>// live from the whiteboard</h4>
          <div className="eqn">
            v = u + at <small>kinematics</small>
          </div>
          <div className="eqn">
            F = <span id="liveF">{liveF}</span> <small>newton&apos;s 2nd law</small>
          </div>
          <div className="eqn">
            E = mc² <small>mass–energy</small>
          </div>
          <div className="eqn">
            λ = h / p <small>de broglie</small>
          </div>
          <div className="card-foot">
            <span className="dot"></span> Next demo batch starting soon — seats are limited.
          </div>
        </Reveal>
      </div>
    </section>
  );
}
