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
        end: '+=3000', // Pinned for 3000px of scrolling
        scrub: 1,
        pin: stickyRef.current,
      }
    });

    // Phase 2: Scanner sweeps down (0% to 40% of timeline)
    tl.to(scannerRef.current, {
      top: '100%',
      ease: 'none',
      duration: 4
    }, 0);

    // Phase 3: Annotation cards slide in (40% to 60%)
    tl.fromTo(card1Ref.current, 
      { opacity: 0, x: 30 }, 
      { opacity: 1, x: 0, duration: 1 }, 
    4);
    
    tl.fromTo(card2Ref.current, 
      { opacity: 0, x: 30 }, 
      { opacity: 1, x: 0, duration: 1 }, 
    4.5);

    // Phase 4: The Transformation Flash (70% mark)
    tl.to(editorRef.current, {
      opacity: 0.3,
      duration: 0.5,
      onComplete: () => setIsTransformed(true),
      onReverseComplete: () => setIsTransformed(false)
    }, 6);
    
    tl.to(editorRef.current, {
      opacity: 1,
      boxShadow: '0 0 40px var(--accent-glow)',
      borderColor: 'var(--accent-blue)',
      duration: 0.5
    }, 6.5);

  }, { scope: containerRef });

  return (
    <section ref={containerRef} style={{ background: 'var(--bg)' }}>
      {/* Tall container to allow scrolling */}
      <div style={{ height: '400vh' }}>
        
        {/* Sticky viewport */}
        <div ref={stickyRef} style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
          
          {/* Main Editor Window */}
          <div ref={editorRef} style={{ 
            width: '680px', 
            background: 'var(--surface)', 
            border: '1px solid var(--border)', 
            borderRadius: '10px', 
            position: 'relative',
            transition: 'border-color 0.3s'
          }}>
            
            {/* Editor Header */}
            <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', background: 'var(--surface-2)' }}>
              <div style={{ display: 'flex', gap: '6px' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ff5f57' }}></div>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#febc2e' }}></div>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#28c840' }}></div>
              </div>
              <span className="mono" style={{ margin: '0 auto', fontSize: '0.75rem', color: isTransformed ? 'var(--accent-blue)' : 'var(--text-3)' }}>
                {isTransformed ? 'analyzer.js — RepoMind Analysis ✓' : 'src/server/analyzer.js'}
              </span>
            </div>

            {/* Editor Body */}
            <div style={{ padding: '20px', position: 'relative', overflow: 'hidden' }}>
              
              {/* The Red Scanner Line */}
              {!isTransformed && (
                <div ref={scannerRef} style={{
                  position: 'absolute',
                  top: '0%', left: 0, width: '100%', height: '2px',
                  background: 'var(--accent-blue)',
                  boxShadow: '0 0 10px var(--accent-blue)',
                  zIndex: 10
                }}></div>
              )}

              {/* Code Content */}
              <pre className="mono" style={{ fontSize: '0.85rem', lineHeight: 1.6, color: isTransformed ? 'var(--text-1)' : 'var(--text-2)' }}>
                <code>
                  <span style={{ color: isTransformed ? 'var(--code-bright-kw)' : 'var(--code-dim-kw)' }}>const</span> github = require(<span style={{ color: isTransformed ? 'var(--code-bright-str)' : 'var(--code-dim-str)' }}>'./github-client'</span>){'\n'}
                  <span style={{ color: isTransformed ? 'var(--code-bright-kw)' : 'var(--code-dim-kw)' }}>async function</span> <span style={{ color: isTransformed ? 'var(--code-bright-fn)' : 'inherit' }}>analyzeRepository</span>(repoUrl) {'{\n'}
                  {isTransformed && <span style={{ color: 'var(--text-3)', fontStyle: 'italic' }}>  // → Orchestrates API fetching and context building{'\n'}</span>}
                  {'  '}const files = await github.fetchTree(repoUrl){'\n'}
                  {'  '}const ctx = buildContext(files){'\n'}
                  {'  '}return executeLLM(ctx){'\n'}
                  {'}'}
                </code>
              </pre>
            </div>
          </div>

          {/* Annotation Cards (Absolute positioned relative to sticky container) */}
          <div ref={card1Ref} style={{
            position: 'absolute', right: '10%', top: '35%', width: '220px',
            background: 'var(--surface)', border: '1px solid var(--accent-blue)',
            padding: '16px', borderRadius: '8px', zIndex: 20
          }}>
            <span className="mono" style={{ fontSize: '0.6rem', color: 'var(--accent-blue)' }}>FUNCTION</span>
            <h4 style={{ fontSize: '0.9rem', margin: '8px 0 4px' }}>Core Analyzer</h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-2)', lineHeight: 1.5 }}>Entry point for analysis. Orchestrates GitHub fetching.</p>
          </div>

          <div ref={card2Ref} style={{
            position: 'absolute', right: '10%', top: '55%', width: '220px',
            background: 'var(--surface)', border: '1px solid var(--accent-blue)',
            padding: '16px', borderRadius: '8px', zIndex: 20
          }}>
            <span className="mono" style={{ fontSize: '0.6rem', color: 'var(--accent-blue)' }}>PIPELINE</span>
            <h4 style={{ fontSize: '0.9rem', margin: '8px 0 4px' }}>Context Builder</h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-2)', lineHeight: 1.5 }}>Compresses repo data into an 8k token window efficiently.</p>
          </div>

        </div>
      </div>
    </section>
  );
}