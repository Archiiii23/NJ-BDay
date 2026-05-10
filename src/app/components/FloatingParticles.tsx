'use client';

import React, { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  emoji: string;
  duration: number;
  delay: number;
  opacity: number;
}

interface FloatingParticlesProps {
  count?: number;
}

const EMOJIS = ['💗', '💕', '✨', '💫', '🌸', '💖', '⭐', '🌷', '💝', '✿'];

export default function FloatingParticles({ count = 18 }: FloatingParticlesProps) {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const generated: Particle[] = Array.from({ length: count }, (_, i) => ({
      id: i,
      x: (i * 97 + 13) % 100,
      y: (i * 61 + 7) % 100,
      size: 12 + (i % 5) * 4,
      emoji: EMOJIS[i % EMOJIS.length],
      duration: 5 + (i % 6) * 1.5,
      delay: (i % 8) * 0.8,
      opacity: 0.3 + (i % 4) * 0.15,
    }));
    setParticles(generated);
  }, [count]);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {particles.map(p => (
        <span
          key={p.id}
          className="absolute select-none"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            fontSize: p.size,
            opacity: p.opacity,
            animation: `float-gentle ${p.duration}s ease-in-out infinite`,
            animationDelay: `${p.delay}s`,
            filter: 'drop-shadow(0 2px 4px rgba(244,114,182,0.2))',
          }}
        >
          {p.emoji}
        </span>
      ))}
    </div>
  );
}