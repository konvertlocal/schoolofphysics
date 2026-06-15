'use client';

import Image from 'next/image';
import { useEffect, useState, type CSSProperties } from 'react';
import { site } from '@/lib/data';

const menuStyle: CSSProperties = {
  display: 'flex',
  position: 'absolute',
  top: '72px',
  left: 0,
  right: 0,
  flexDirection: 'column',
  gap: 0,
  background: 'rgba(10,17,48,.97)',
  padding: '14px 24px',
  borderBottom: '1px solid var(--line)',
  backdropFilter: 'blur(14px)',
};

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    if (window.innerWidth <= 680) setMenuOpen(false);
  };

  return (
    <header className={`nav${scrolled ? ' scrolled' : ''}`} id="nav">
      <div className="wrap nav-in">
        <a href="#top" className="brand">
          <span className="mark">
            <Image src="/logo.jpg" alt="School of Physics logo" width={38} height={38} />
          </span>
          <span>
            <b>School of Physics</b>
            <small>Gurgaon · Est. by Rahul Mishra</small>
          </span>
        </a>
        <nav className="nav-links" style={menuOpen ? menuStyle : undefined}>
          <a href="#why" onClick={handleLinkClick}>Why us</a>
          <a href="#courses" onClick={handleLinkClick}>Courses</a>
          <a href="#lab" onClick={handleLinkClick}>Try a sim</a>
          <a href="#reviews" onClick={handleLinkClick}>Reviews</a>
          <a href="#contact" onClick={handleLinkClick}>Contact</a>
        </nav>
        <div className="nav-cta">
          <a className="btn btn-ghost" href={site.tel}>Call</a>
          <a className="btn btn-gold" href="#contact">Book free demo</a>
          <button
            className="hamb"
            id="hamb"
            aria-label="Menu"
            onClick={() => setMenuOpen(true)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
}
