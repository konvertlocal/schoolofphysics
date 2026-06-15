'use client';

import { useState } from 'react';
import Reveal from './Reveal';
import { site } from '@/lib/data';

export default function Contact() {
  const [name, setName] = useState('');
  const [cls, setCls] = useState('Class 11 — JEE');
  const [msg, setMsg] = useState('');

  const send = () => {
    const n = name.trim() || 'a student';
    const c = cls;
    const m = msg.trim();
    let text = `Hi School of Physics! I'd like to book a free demo class.%0A%0AName: ${n}%0ACourse: ${c}`;
    if (m) text += `%0ANote: ${m}`;
    window.open(
      `https://wa.me/919560844627?text=${encodeURIComponent(decodeURIComponent(text))}`,
      '_blank'
    );
  };

  return (
    <section className="sec" id="contact" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <Reveal className="sec-head">
          <p className="eyebrow">Take the first step</p>
          <h2>Book your free demo class</h2>
          <p>
            Come sit in, watch how a topic gets taught, and decide for yourself. No pressure — just
            one class.
          </p>
        </Reveal>
        <div className="contact-grid">
          <Reveal>
            <div className="info-block">
              <div className="lab">Call / WhatsApp</div>
              <a className="val" href={site.tel}>
                {site.phoneDisplay}
              </a>
            </div>
            <div className="info-block">
              <div className="lab">Visit us</div>
              <a className="val" href={site.mapsLink} target="_blank" rel="noopener">
                {site.addressLine1}
                <br />
                {site.addressLine2}
              </a>
            </div>
            <div className="info-block">
              <div className="lab">Open hours</div>
              <div className="hours-grid">
                <span>Mon – Sun</span>
                <span style={{ color: 'var(--chalk)' }}>10:00 AM – 9:00 PM</span>
              </div>
            </div>
            <div className="map-frame">
              <iframe
                loading="lazy"
                title="School of Physics location"
                src={site.mapEmbed}
              ></iframe>
            </div>
          </Reveal>
          <Reveal className="enq">
            <h3>Tell us about the student</h3>
            <p>Fill this in and we&apos;ll message you on WhatsApp to fix a slot.</p>
            <div className="field">
              <label htmlFor="f-name">Student / parent name</label>
              <input
                id="f-name"
                type="text"
                placeholder="e.g. Aarav Sharma"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="f-class">Current class &amp; goal</label>
              <select id="f-class" value={cls} onChange={(e) => setCls(e.target.value)}>
                <option>Class 11 — JEE</option>
                <option>Class 11 — NEET</option>
                <option>Class 12 — JEE</option>
                <option>Class 12 — NEET</option>
                <option>Foundation (Class 9–10)</option>
                <option>NTSE / Olympiad</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="f-msg">Anything we should know? (optional)</label>
              <textarea
                id="f-msg"
                rows={3}
                placeholder="Preferred timings, subjects, questions…"
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
              ></textarea>
            </div>
            <a className="btn btn-gold" id="enqBtn" style={{ cursor: 'pointer' }} onClick={send}>
              Send on WhatsApp
            </a>
            <p className="enq-note">
              Opens WhatsApp with your details pre-filled — you stay in control of hitting send.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
