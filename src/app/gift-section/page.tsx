'use client';

import React, { useState, useEffect } from 'react';
import AtmosphericBackground from '../components/AtmosphericBackground';
import FloatingParticles from '../components/FloatingParticles';
import GiftBoxes from './components/GiftBoxes';
import BirthdayCakeModal from './components/BirthdayCakeModal';
import MemoriesModal from './components/MemoriesModal';
import LoveLetterModal from './components/LoveLetterModal';
import Link from 'next/link';

export type GiftType = 'cake' | 'memories' | 'letter' | null;

export default function GiftSection() {
  const [activeGift, setActiveGift] = useState<GiftType>(null);
  const [mounted, setMounted] = useState(false);
  const [pageVisible, setPageVisible] = useState(false);

  useEffect(() => {
    setMounted(true);
    const t = setTimeout(() => setPageVisible(true), 50);
    return () => clearTimeout(t);
  }, []);

  if (!mounted) return null;

  return (
    <div
      className="relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-center py-12 px-4"
      style={{
        opacity: pageVisible ? 1 : 0,
        transform: pageVisible ? 'scale(1)' : 'scale(0.96)',
        filter: pageVisible ? 'blur(0)' : 'blur(8px)',
        transition: 'all 0.9s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      <AtmosphericBackground />
      <FloatingParticles count={16} />

      {/* Main content */}
      <div className="relative z-10 w-full max-w-2xl mx-auto text-center">
        {/* Heading */}
        <div
          className="mb-3"
          style={{
            opacity: pageVisible ? 1 : 0,
            transform: pageVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s',
          }}
        >
          <div className="text-5xl mb-3 animate-float-gentle">🎀</div>
          <h1
            className="text-4xl md:text-5xl font-bold mb-2"
            style={{ color: 'var(--rose-deep)' }}
          >
            Gift for you{' '}
            <span className="animate-shimmer">🎀</span>
          </h1>
        </div>

        {/* Subtitle */}
        <p
          className="text-base md:text-lg mb-10 font-medium"
          style={{
            color: 'var(--muted-foreground)',
            opacity: pageVisible ? 1 : 0,
            transform: pageVisible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.35s',
          }}
        >
          Click any gift to open 💝
        </p>

        {/* Gift boxes */}
        <GiftBoxes
          onSelect={setActiveGift}
          pageVisible={pageVisible}
        />

        {/* Footer hearts */}
        <div
          className="mt-10 flex justify-center gap-4"
          style={{
            opacity: pageVisible ? 0.6 : 0,
            transition: 'opacity 0.8s ease 0.8s',
          }}
        >
          {['💗', '💖', '💕', '💓', '💗'].map((h, i) => (
            <span
              key={i}
              className="text-xl"
              style={{
                animation: `float-gentle ${3 + i * 0.5}s ease-in-out infinite`,
                animationDelay: `${i * 0.25}s`,
              }}
            >
              {h}
            </span>
          ))}
        </div>

        {/* Birthday Song link */}
        <div
          className="mt-8"
          style={{
            opacity: pageVisible ? 1 : 0,
            transform: pageVisible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 1s',
          }}
        >
          <Link href="/birthday-song">
            <button
              className="glass-card px-6 py-3 rounded-2xl font-semibold text-base cursor-pointer"
              style={{
                color: 'var(--rose-deep)',
                border: '1.5px solid rgba(244,114,182,0.35)',
                boxShadow: '0 4px 20px rgba(244,114,182,0.2)',
                transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
              }}
            >
              🎵 Play Birthday Song
            </button>
          </Link>
        </div>
      </div>

      {/* Modals */}
      {activeGift === 'cake' && (
        <BirthdayCakeModal onClose={() => setActiveGift(null)} />
      )}
      {activeGift === 'memories' && (
        <MemoriesModal onClose={() => setActiveGift(null)} />
      )}
      {activeGift === 'letter' && (
        <LoveLetterModal onClose={() => setActiveGift(null)} />
      )}
    </div>
  );
}