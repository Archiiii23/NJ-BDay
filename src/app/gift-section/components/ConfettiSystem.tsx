'use client';

import React, { useEffect, useState } from 'react';

interface Confetti {
  id: number;
  x: number;
  color: string;
  size: number;
  duration: number;
  delay: number;
  shape: 'circle' | 'rect' | 'heart';
  rotate: number;
}

const COLORS = ['#F472B6', '#C084FC', '#F59E0B', '#34D399', '#60A5FA', '#FB7185', '#A78BFA'];

export default function ConfettiSystem() {
  const [pieces, setPieces] = useState<Confetti[]>([]);

  useEffect(() => {
    const generated: Confetti[] = Array.from({ length: 60 }, (_, i) => ({
      id: i,
      x: (i * 97 + 13) % 100,
      color: COLORS[i % COLORS.length],
      size: 6 + (i % 5) * 3,
      duration: 2.5 + (i % 6) * 0.5,
      delay: (i % 10) * 0.15,
      shape: (['circle', 'rect', 'heart'] as const)[i % 3],
      rotate: (i * 37) % 360,
    }));
    setPieces(generated);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
      {pieces.map(p => (
        <div
          key={p.id}
          className="absolute"
          style={{
            left: `${p.x}%`,
            top: '-20px',
            width: p.size,
            height: p.shape === 'rect' ? p.size * 0.5 : p.size,
            background: p.shape === 'heart' ? 'transparent' : p.color,
            borderRadius: p.shape === 'circle' ? '50%' : p.shape === 'rect' ? '2px' : '50%',
            animation: `confetti-fall ${p.duration}s ease-in ${p.delay}s forwards`,
            transform: `rotate(${p.rotate}deg)`,
          }}
        >
          {p.shape === 'heart' && (
            <span style={{ fontSize: p.size, color: p.color, lineHeight: 1 }}>♥</span>
          )}
        </div>
      ))}
    </div>
  );
}