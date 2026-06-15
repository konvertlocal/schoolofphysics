'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Reveal from './Reveal';

const W = 560;
const H = 360;
const g = 9.8;
const groundY = H - 30;
const originX = 40;

function calc(angleDeg: number, speedVal: number) {
  const a = (angleDeg * Math.PI) / 180,
    v = speedVal;
  const range = (v * v * Math.sin(2 * a)) / g,
    maxH = (v * v * Math.sin(a) ** 2) / (2 * g),
    t = (2 * v * Math.sin(a)) / g;
  return { a, v, range, maxH, t };
}

function scale() {
  // fit longest possible range into canvas
  const maxRange = (40 * 40 * 1) / g;
  return (W - originX - 30) / maxRange;
}

export default function Simulator() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number | null>(null);
  const [angle, setAngle] = useState(45);
  const [speed, setSpeed] = useState(22);

  const { range, maxH, t } = calc(angle, speed);

  const drawStatic = useCallback((angleDeg: number, speedVal: number) => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, W, H);
    const { a, v, t: tt0 } = calc(angleDeg, speedVal),
      s = scale();
    // ghost trajectory
    ctx.beginPath();
    for (let tt = 0; tt <= tt0; tt += tt0 / 60) {
      const x = originX + v * Math.cos(a) * tt * s,
        y = groundY - (v * Math.sin(a) * tt - 0.5 * g * tt * tt) * s;
      tt === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.strokeStyle = 'rgba(246,185,69,.35)';
    ctx.setLineDash([5, 6]);
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.setLineDash([]);
    // launch angle ray
    ctx.beginPath();
    ctx.moveTo(originX, groundY);
    ctx.lineTo(originX + Math.cos(a) * 46, groundY - Math.sin(a) * 46);
    ctx.strokeStyle = 'rgba(70,230,212,.8)';
    ctx.lineWidth = 2;
    ctx.stroke();
    // cannon
    ctx.beginPath();
    ctx.arc(originX, groundY, 7, 0, 7);
    ctx.fillStyle = '#FF7A6B';
    ctx.fill();
  }, []);

  const launch = useCallback(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    if (animRef.current) cancelAnimationFrame(animRef.current);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const { a, v, t: tEnd } = calc(angle, speed),
      s = scale();
    let tt = 0;
    const trail: [number, number][] = [];
    function frame() {
      drawStatic(angle, speed);
      const x = originX + v * Math.cos(a) * tt * s,
        y = groundY - (v * Math.sin(a) * tt - 0.5 * g * tt * tt) * s;
      trail.push([x, y]);
      if (trail.length > 40) trail.shift();
      ctx!.beginPath();
      trail.forEach((p, i) => (i ? ctx!.lineTo(p[0], p[1]) : ctx!.moveTo(p[0], p[1])));
      ctx!.strokeStyle = 'rgba(70,230,212,.9)';
      ctx!.lineWidth = 2.5;
      ctx!.stroke();
      ctx!.beginPath();
      ctx!.arc(x, y, 6, 0, 7);
      ctx!.fillStyle = '#46E6D4';
      ctx!.shadowColor = '#46E6D4';
      ctx!.shadowBlur = 14;
      ctx!.fill();
      ctx!.shadowBlur = 0;
      tt += tEnd / 90;
      if (tt <= tEnd) animRef.current = requestAnimationFrame(frame);
      else drawStatic(angle, speed);
    }
    if (reduce) {
      drawStatic(angle, speed);
      return;
    }
    frame();
  }, [angle, speed, drawStatic]);

  useEffect(() => {
    drawStatic(angle, speed);
  }, [angle, speed, drawStatic]);

  useEffect(() => {
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, []);

  return (
    <section className="sec" id="lab" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <Reveal className="sim">
          <div>
            <p className="eyebrow">The physics lab</p>
            <h3>Launch a projectile. Watch the maths land.</h3>
            <p>
              This is how we teach — by making the equation move. Set the angle and speed, fire, and
              see the range formula come alive.
            </p>
            <div className="sim-control">
              <label>
                Launch angle{' '}
                <b>
                  <span id="angVal">{angle}</span>°
                </b>
              </label>
              <input
                type="range"
                id="angle"
                min={10}
                max={80}
                value={angle}
                onChange={(e) => setAngle(+e.target.value)}
              />
            </div>
            <div className="sim-control">
              <label>
                Initial speed{' '}
                <b>
                  <span id="spdVal">{speed}</span> m/s
                </b>
              </label>
              <input
                type="range"
                id="speed"
                min={10}
                max={40}
                value={speed}
                onChange={(e) => setSpeed(+e.target.value)}
              />
            </div>
            <a className="btn btn-gold" id="launchBtn" style={{ cursor: 'pointer' }} onClick={launch}>
              Launch ↗
            </a>
            <div className="sim-readout">
              <div>
                <small>Range</small>
                <b id="rangeOut">{range.toFixed(1)} m</b>
              </div>
              <div>
                <small>Max height</small>
                <b id="heightOut">{maxH.toFixed(1)} m</b>
              </div>
              <div>
                <small>Flight time</small>
                <b id="timeOut">{t.toFixed(2)} s</b>
              </div>
            </div>
          </div>
          <div className="sim-canvas-wrap">
            <canvas id="simCanvas" width={560} height={360} ref={canvasRef}></canvas>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
