import React from 'react';
import { Terminal } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)', padding: '64px 24px 32px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '48px', marginBottom: '64px' }}>
        
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <Terminal size={24} color="var(--accent-blue)" />
            <h3 style={{ fontSize: '1.3rem' }}>RepoMind</h3>
          </div>
          <p style={{ color: 'var(--text-2)', fontSize: '0.9rem', lineHeight: 1.6, maxWidth: '250px' }}>
            The AI-powered engineer that instantly understands any codebase.
          </p>
        </div>

        {[['Product', ['Features', 'Pricing', 'Changelog']], 
          ['Developers', ['API Docs', 'GitHub', 'Status']], 
          ['Company', ['About', 'Blog', 'Terms']]].map(([title, links]) => (
          <div key={title}>
            <h4 style={{ color: 'var(--text-1)', marginBottom: '20px', fontSize: '0.95rem' }}>{title}</h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {links.map(link => (
                <li key={link}><a href="#" style={{ color: 'var(--text-2)', textDecoration: 'none', fontSize: '0.85rem', transition: 'color 0.2s' }} onMouseOver={e => e.target.style.color = 'var(--text-1)'} onMouseOut={e => e.target.style.color = 'var(--text-2)'}>{link}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      
      <div style={{ maxWidth: '1200px', margin: '0 auto', borderTop: '1px solid var(--border-dim)', paddingTop: '32px', display: 'flex', justifyContent: 'space-between', color: 'var(--text-3)', fontSize: '0.85rem' }}>
        <p>© 2026 RepoMind. All rights reserved.</p>
        <p>Built for developers.</p>
      </div>
    </footer>
  );
}