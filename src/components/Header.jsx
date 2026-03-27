import React, { useEffect, useState } from 'react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, width: '100%', zIndex: 100,
      background: scrolled ? 'rgba(5, 5, 5, 0.8)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
      transition: 'all 0.3s ease', padding: '16px 0'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 24px' }}>
        <div style={{ fontWeight: 800, fontSize: '1.2rem', color: 'var(--text-1)' }}>
          RepoMind <span style={{ fontSize: '0.6rem', color: 'var(--accent-blue)', verticalAlign: 'top' }}>BETA</span>
        </div>
        
        <nav style={{ display: 'flex', gap: '32px' }}>
          {['Product', 'How it works', 'Pricing', 'Docs'].map(link => (
            <a key={link} href={`#${link.toLowerCase()}`} style={{ color: 'var(--text-2)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, transition: 'color 0.2s' }} onMouseOver={e => e.target.style.color = 'var(--text-1)'} onMouseOut={e => e.target.style.color = 'var(--text-2)'}>
              {link}
            </a>
          ))}
        </nav>

        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <button style={{ background: 'transparent', color: 'var(--text-2)', fontSize: '0.9rem', fontWeight: 500 }}>Sign in</button>
          <button className="btn-primary" style={{ padding: '8px 20px', fontSize: '0.9rem' }}>Get Started</button>
        </div>
      </div>
    </header>
  );
}