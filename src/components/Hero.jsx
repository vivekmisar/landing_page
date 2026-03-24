import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as random from 'maath/random/dist/maath-random.esm';

// 3D Particle Background
function ParticleField(props) {
  const ref = useRef();
  // Generate 500 particles in a sphere
  const sphere = random.inSphere(new Float32Array(500 * 3), { radius: 1.5 });

  useFrame((state, delta) => {
    ref.current.rotation.x -= delta / 10;
    ref.current.rotation.y -= delta / 15;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
        <PointMaterial
          transparent
          color="#2563eb"
          size={0.005}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.6}
        />
      </Points>
    </group>
  );
}

export default function Hero() {
  return (
    <section style={{ position: 'relative', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      
      {/* 3D Canvas Layer */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, pointerEvents: 'none' }}>
        <Canvas camera={{ position: [0, 0, 1] }}>
          <ParticleField />
        </Canvas>
      </div>

      {/* Content Layer */}
      <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', maxWidth: '800px', padding: '0 24px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'var(--surface)', border: '1px solid var(--border)', padding: '6px 16px', borderRadius: '999px', fontSize: '0.8rem', color: 'var(--text-2)', marginBottom: '24px' }}>
          <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--success)' }}></div>
          Now supports private repositories via token
        </div>
        
        <h1 style={{ fontSize: 'clamp(2.8rem, 7vw, 5.5rem)', lineHeight: 1.05, marginBottom: '24px' }}>
          Understand Any Codebase.<br />
          <span style={{ color: 'var(--accent-blue)' }}>In Seconds.</span>
        </h1>
        
        <p style={{ fontSize: '1.1rem', color: 'var(--text-2)', lineHeight: 1.6, maxWidth: '520px', margin: '0 auto 36px' }}>
          Paste a GitHub URL. RepoMind fetches the structure, reads the logic, and delivers a complete architectural breakdown — instantly.
        </p>
        
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
          <button className="btn-primary">Analyze a Repository →</button>
          <button style={{ background: 'transparent', border: '1px solid var(--border)', color: 'var(--text-2)', padding: '12px 28px', borderRadius: '6px', fontWeight: 500 }}>
            View an Example
          </button>
        </div>
      </div>
    </section>
  );
}