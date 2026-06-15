'use client';

import { useState } from 'react';
import Reveal from './Reveal';
import { courses } from '@/lib/data';

const tabLabels = ['JEE', 'NEET', 'NTSE', 'Olympiad', 'Foundation', 'Class 11 & 12'];

export default function Courses() {
  const [active, setActive] = useState(0);
  const c = courses[active];

  return (
    <section className="sec" id="courses" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <Reveal className="sec-head">
          <p className="eyebrow">What you can join</p>
          <h2>Pick your track. We&apos;ll build the path.</h2>
        </Reveal>
        <Reveal className="course-tabs" id="courseTabs">
          {tabLabels.map((label, i) => (
            <button
              key={i}
              className={`tab${i === active ? ' active' : ''}`}
              data-c={i}
              onClick={() => setActive(i)}
            >
              {label}
            </button>
          ))}
        </Reveal>
        <div id="courseBody">
          <div className="course-panel">
            <div>
              <span className="course-tag">{c.tag}</span>
              <h3>{c.title}</h3>
              <p>{c.desc}</p>
              <ul className="course-feats">
                {c.feats.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
              <a className="btn btn-gold" href="#contact" style={{ marginTop: 24 }}>
                Enquire about {c.big} →
              </a>
            </div>
            <div className="course-visual">
              <div style={{ textAlign: 'center' }}>
                <div className="big">{c.big}</div>
                <div className="sub">{c.sub}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
