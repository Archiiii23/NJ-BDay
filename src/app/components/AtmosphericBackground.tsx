'use client';

import React, { useEffect, useRef } from 'react';

export default function AtmosphericBackground() {
  const gradientRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    let rafId: number;

    const tick = () => {
      frame += 0.003;
      if (gradientRef.current) {
        const x = 50 + Math.sin(frame) * 15;
        const y = 50 + Math.cos(frame * 0.7) * 12;
        gradientRef.current.style.background = `
          radial-gradient(ellipse at ${x}% ${y}%, rgba(244,114,182,0.28) 0%, rgba(192,132,252,0.18) 35%, rgba(253,186,116,0.1) 60%, rgba(255,241,245,0.95) 100%)
        `;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden">
      {/* Animated gradient base */}
      <div
        ref={gradientRef}
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, rgba(244,114,182,0.28) 0%, rgba(192,132,252,0.18) 35%, rgba(255,241,245,0.95) 100%)',
          transition: 'background 0.5s ease',
        }}
      />

      {/* Blob 1 — large pink */}
      <div
        className="absolute blob-primary animate-blob-1"
        style={{
          width: '55vw',
          height: '55vw',
          top: '-10%',
          left: '-5%',
          maxWidth: 600,
          maxHeight: 600,
        }}
      />

      {/* Blob 2 — lavender */}
      <div
        className="absolute blob-secondary animate-blob-2"
        style={{
          width: '50vw',
          height: '50vw',
          bottom: '-8%',
          right: '-8%',
          maxWidth: 560,
          maxHeight: 560,
          animationDelay: '4s',
        }}
      />

      {/* Blob 3 — warm peach */}
      <div
        className="absolute blob-accent animate-blob-3"
        style={{
          width: '40vw',
          height: '40vw',
          top: '40%',
          left: '30%',
          maxWidth: 440,
          maxHeight: 440,
          animationDelay: '8s',
        }}
      />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(244,114,182,0.15) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Noise texture */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
          mixBlendMode: 'multiply',
        }}
      />
    </div>
  );
}