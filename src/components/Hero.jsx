import React, { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

// The Interactive Rippling Particle Sphere
function AntigravitySphere() {
  const geomRef = useRef();
  const groupRef = useRef();
  const { viewport } = useThree();

  const particleCount = 2500;
  
  // Store the original mathematically perfect sphere positions
  const basePositions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    const phi = Math.PI * (3 - Math.sqrt(5)); 
    for (let i = 0; i < particleCount; i++) {
      const y = 1 - (i / (particleCount - 1)) * 2; 
      const radius = Math.sqrt(1 - y * y);
      const theta = phi * i;
      pos[i * 3] = Math.cos(theta) * radius * 3.5;     // x
      pos[i * 3 + 1] = y * 3.5;                        // y
      pos[i * 3 + 2] = Math.sin(theta) * radius * 3.5; // z
    }
    return pos;
  }, []);

  // Create a working copy for the active animations
  const positions = useMemo(() => new Float32Array(basePositions), [basePositions]);

  useFrame((state) => {
    if (!geomRef.current) return;

    // Map the -1 to 1 pointer to actual 3D space units
    const mouseX = (state.pointer.x * viewport.width) / 2;
    const mouseY = (state.pointer.y * viewport.height) / 2;

    const currentPositions = geomRef.current.attributes.position.array;

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const bx = basePositions[i3];
      const by = basePositions[i3 + 1];
      const bz = basePositions[i3 + 2];

      // Calculate distance from cursor to particle (ignoring Z for the trigger area)
      const dx = bx - mouseX;
      const dy = by - mouseY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      // RIPPLE PHYSICS: Push particles away if cursor is within radius
      const maxDist = 2.0; 
      let pushX = 0;
      let pushY = 0;
      let pushZ = 0;

      if (dist < maxDist) {
        const force = (maxDist - dist) / maxDist; // Stronger force closer to cursor
        pushX = (dx / dist) * force * 1.5; // push horizontally
        pushY = (dy / dist) * force * 1.5; // push vertically
        pushZ = force * 2.0;               // push outward toward camera
      }

      // Smoothly lerp particles to their new pushed positions, or back to base
      currentPositions[i3] = THREE.MathUtils.lerp(currentPositions[i3], bx + pushX, 0.1);
      currentPositions[i3 + 1] = THREE.MathUtils.lerp(currentPositions[i3 + 1], by + pushY, 0.1);
      currentPositions[i3 + 2] = THREE.MathUtils.lerp(currentPositions[i3 + 2], bz + pushZ, 0.1);
    }

    geomRef.current.attributes.position.needsUpdate = true;
    
    // Constant, slow ambient rotation
    groupRef.current.rotation.y += 0.001;
    groupRef.current.rotation.x += 0.0005;
  });

  return (
    <group ref={groupRef}>
      <points>
        <bufferGeometry ref={geomRef}>
          <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial size={0.02} color="#4a8cff" transparent opacity={0.6} sizeAttenuation depthWrite={false} blending={THREE.AdditiveBlending} />
      </points>
    </group>
  );
}

export default function Hero() {
  const [typedText, setTypedText] = useState('');
  const fullText = "Understand Any Codebase.";
  
  // Typewriter Effect
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setTypedText(fullText.slice(0, i + 1));
      i++;
      if (i === fullText.length) clearInterval(interval);
    }, 60); // Speed of typing
    return () => clearInterval(interval);
  }, []);

  return (
    <section style={{ position: 'relative', height: '100vh', width: '100%', overflow: 'hidden', display: 'flex', alignItems: 'center' }}>
      
      {/* Interactive 3D Background */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
        <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
          <ambientLight intensity={0.5} />
          <AntigravitySphere />
        </Canvas>
      </div>

      {/* Content strictly aligned to the left */}
      <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: '1200px', margin: '0 auto', padding: '0 40px' }}>
        <div style={{ maxWidth: '650px' }}>
          
          <h1 style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', lineHeight: 1.1, marginBottom: '24px', letterSpacing: '-0.03em', minHeight: '120px' }}>
            {typedText}
            <span style={{ opacity: typedText.length === fullText.length ? 1 : 0, transition: 'opacity 0.5s' }}><br />
            <span style={{ color: 'var(--accent-blue)' }}>Instantly.</span></span>
          </h1>
          
          <p style={{ fontSize: '1.1rem', color: 'var(--text-2)', lineHeight: 1.6, marginBottom: '40px', maxWidth: '480px' }}>
            Paste a GitHub URL. RepoMind fetches the structure, analyzes the logic, and delivers a complete architectural breakdown.
          </p>
          
          <div style={{ display: 'flex', gap: '16px' }}>
            <button className="btn-pill-primary">Try Now</button>
            <button className="btn-pill-secondary">View Demo</button>
          </div>
          
        </div>
      </div>
    </section>
  );
}