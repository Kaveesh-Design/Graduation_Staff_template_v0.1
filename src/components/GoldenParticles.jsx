import React, { useMemo } from 'react';

const PARTICLE_COUNT = 28;

export default function GoldenParticles() {
  const particles = useMemo(() => {
    // Deterministic pseudo-random distribution for consistent luxury look
    const seed = (i, factor) => {
      const x = Math.sin(i * 127.1 + factor * 311.7) * 43758.5453123;
      return x - Math.floor(x);
    };

    return Array.from({ length: PARTICLE_COUNT }, (_, i) => {
      const size = 2 + seed(i, 1) * 4.5;
      return {
        id: i,
        left: `${6 + seed(i, 2) * 88}%`,
        top: `${16 + seed(i, 3) * 78}%`,
        size: `${size.toFixed(1)}px`,
        delay: `${(seed(i, 4) * 7.5).toFixed(2)}s`,
        duration: `${(7.5 + seed(i, 5) * 6.5).toFixed(2)}s`,
        driftX: `${(-24 + seed(i, 6) * 48).toFixed(0)}px`,
        opacity: (0.28 + seed(i, 7) * 0.42).toFixed(2),
      };
    });
  }, []);

  return (
    <div className="golden-particles" aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className="golden-particle"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            animationDelay: p.delay,
            animationDuration: p.duration,
            '--drift-x': p.driftX,
            '--particle-opacity': p.opacity,
          }}
        />
      ))}
    </div>
  );
}
