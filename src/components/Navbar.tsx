'use client';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      padding: '1.5rem 0',
      zIndex: 100,
      transition: 'var(--transition)',
      background: scrolled ? 'rgba(5, 5, 5, 0.8)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--surface-border)' : 'none'
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <a href="#" style={{ fontSize: '1.5rem', fontWeight: 700, color: 'white' }}>
          Portfolio<span style={{ color: 'var(--accent-color)' }}>.</span>
        </a>
        <div className="nav-links" style={{ display: 'flex', gap: '2rem' }}>
          <a href="#about" style={{ color: 'var(--text-secondary)' }}>About</a>
          <a href="#projects" style={{ color: 'var(--text-secondary)' }}>Projects</a>
          <a href="#contact" style={{ color: 'var(--text-secondary)' }}>Contact</a>
        </div>
      </div>
    </nav>
  );
}
