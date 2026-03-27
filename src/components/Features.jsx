import React, { useRef } from 'react';
import { Layers, Zap, Network, Lock, Code2, Terminal } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const features = [
  { title: 'Multi-LLM Support', desc: 'Switch seamlessly between GPT-4, Claude, Gemini, or Llama.', icon: Layers },
  { title: 'Smart Caching', desc: 'Results cached per repo SHA. Repeat analyses are instant.', icon: Zap },
  { title: 'Architecture Maps', desc: 'Auto-identifies service layers, data flows, and boundaries.', icon: Network },
  { title: 'Private Access', desc: 'Connect safely with a GitHub PAT. Nothing stored server-side.', icon: Lock },
  { title: 'Stack Detection', desc: 'Languages and frameworks detected from dependencies.', icon: Code2 },
  { title: 'API Integration', desc: 'Full REST API to integrate RepoMind into your workflows.', icon: Terminal }
];

export default function Features() {
  const containerRef = useRef();

  useGSAP(() => {
    gsap.from(".feature-card", {
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 75%",
      },
      y: 50, opacity: 0, duration: 0.8,
      stagger: 0.1, ease: "power2.out"
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} style={{ padding: '140px 24px', position: 'relative', zIndex: 10 }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', textAlign: 'center', marginBottom: '80px' }}>
          Everything you need to master <span style={{ color: 'var(--accent-blue)' }}>any codebase.</span>
        </h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          {features.map((f, i) => (
            <div key={i} className="feature-card glass-card" style={{ padding: '36px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--accent-glass)', border: '1px solid rgba(74, 140, 255, 0.2)', marginBottom: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-blue)', boxShadow: 'inset 0 0 10px rgba(255,255,255,0.05)' }}>
                <f.icon size={24} strokeWidth={1.5} />
              </div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '12px', fontWeight: 600 }}>{f.title}</h3>
              <p style={{ color: 'var(--text-2)', fontSize: '0.9rem', lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}