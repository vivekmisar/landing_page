import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export default function CodeTransformation() {
  const containerRef = useRef();
  const stickyRef = useRef();
  const scannerRef = useRef();
  const editorRef = useRef();
  const card1Ref = useRef();
  const card2Ref = useRef();
  const [isTransformed, setIsTransformed] = useState(false);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: '+=4000', 
        scrub: 1,
        pin: stickyRef.current,
      }
    });

    // Scanner sweeps down
    tl.to(scannerRef.current, { top: '100%', ease: 'none', duration: 10 }, 0);

    // Card 1 pops 
    tl.fromTo(card1Ref.current, 
      { opacity: 0, x: 50, scale: 0.9 }, 
      { opacity: 1, x: 0, scale: 1, duration: 1, ease: 'back.out(1.7)' }, 3);

    // Card 2 pops 
    tl.fromTo(card2Ref.current, 
      { opacity: 0, x: 50, scale: 0.9 }, 
      { opacity: 1, x: 0, scale: 1, duration: 1, ease: 'back.out(1.7)' }, 6);

    // The Flash & Green Transformation
    tl.to(editorRef.current, {
      opacity: 0.2, duration: 0.5,
      onComplete: () => setIsTransformed(true),
      onReverseComplete: () => setIsTransformed(false)
    }, 9);
    
    tl.to(editorRef.current, {
      opacity: 1,
      boxShadow: '0 0 50px var(--success-glow)',
      borderColor: 'var(--success)',
      duration: 0.5
    }, 9.5);

  }, { scope: containerRef });

  return (
    <section ref={containerRef} style={{ background: 'var(--bg)' }}>
      <div style={{ height: '500vh' }}>
        <div ref={stickyRef} style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', overflow: 'hidden' }}>
          
          {/* Constrained Wrapper to keep cards attached to the editor */}
          <div style={{ position: 'relative', width: '100%', maxWidth: '1050px', display: 'flex', alignItems: 'center' }}>
            
            <div ref={editorRef} style={{ width: '720px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '12px', position: 'relative', transition: 'all 0.4s ease', zIndex: 10 }}>
              
              <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', display: 'flex', background: 'var(--surface-2)', borderTopLeftRadius: '12px', borderTopRightRadius: '12px' }}>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff5f57' }}></div>
                  <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#febc2e' }}></div>
                  <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#28c840' }}></div>
                </div>
                <span className="mono" style={{ margin: '0 auto', fontSize: '0.8rem', color: isTransformed ? 'var(--success)' : 'var(--text-3)' }}>
                  {isTransformed ? 'analyzer.js — Analyzed Successfully ✓' : 'src/server/analyzer.js'}
                </span>
              </div>

              <div style={{ padding: '32px', position: 'relative', overflow: 'hidden', minHeight: '300px' }}>
                {!isTransformed && (
                  <div ref={scannerRef} style={{ position: 'absolute', top: '0%', left: 0, width: '100%', height: '2px', background: 'var(--accent-blue)', boxShadow: '0 0 15px var(--accent-blue)', zIndex: 5 }}></div>
                )}

                <pre className="mono" style={{ fontSize: '0.9rem', lineHeight: 1.7, color: isTransformed ? 'var(--text-1)' : 'var(--text-2)' }}>
                  <code>
                    <span style={{ color: isTransformed ? 'var(--code-bright-kw)' : 'var(--code-dim-kw)' }}>const</span> github = require(<span style={{ color: isTransformed ? 'var(--code-bright-str)' : 'var(--code-dim-str)' }}>'./github-client'</span>){'\n\n'}
                    <span style={{ color: isTransformed ? 'var(--code-bright-kw)' : 'var(--code-dim-kw)' }}>async function</span> <span style={{ color: isTransformed ? 'var(--code-bright-fn)' : 'inherit' }}>analyzeRepository</span>(repoUrl) {'{\n'}
                    {isTransformed && <span style={{ color: 'var(--success)', fontStyle: 'italic' }}>  // → Orchestrates API fetching and context building{'\n'}</span>}
                    {'  '}const files = await github.fetchTree(repoUrl){'\n'}
                    {'  '}const ctx = buildContext(files){'\n'}
                    {'  '}return executeLLM(ctx){'\n'}
                    {'}'}
                  </code>
                </pre>
              </div>
            </div>

            {/* Restored Floating Cards using the soothing glass-card style */}
            <div ref={card1Ref} className="glass-card" style={{ position: 'absolute', right: '40px', top: '15%', width: '260px', padding: '24px', zIndex: 20 }}>
              <span className="mono" style={{ fontSize: '0.65rem', color: 'var(--accent-blue)', border: '1px solid var(--accent-glow)', background: 'var(--accent-glass)', padding: '4px 8px', borderRadius: '6px' }}>ENTRY POINT</span>
              <h4 style={{ fontSize: '1.1rem', margin: '16px 0 8px', color: 'var(--text-1)' }}>Core Analyzer</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-2)', lineHeight: 1.6 }}>Initiates the fetching protocol and prepares the raw data tree.</p>
            </div>

            <div ref={card2Ref} className="glass-card" style={{ position: 'absolute', right: '0px', top: '55%', width: '260px', padding: '24px', zIndex: 20 }}>
              <span className="mono" style={{ fontSize: '0.65rem', color: 'var(--accent-blue)', border: '1px solid var(--accent-glow)', background: 'var(--accent-glass)', padding: '4px 8px', borderRadius: '6px' }}>OPTIMIZATION</span>
              <h4 style={{ fontSize: '1.1rem', margin: '16px 0 8px', color: 'var(--text-1)' }}>Context Builder</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-2)', lineHeight: 1.6 }}>Compresses repository data to fit within an 8k token window efficiently.</p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}