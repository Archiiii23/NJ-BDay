'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import ConfettiSystem from './ConfettiSystem';

interface BirthdayCakeModalProps {
  onClose: () => void;
}

export default function BirthdayCakeModal({ onClose }: BirthdayCakeModalProps) {
  const [phase, setPhase] = useState<'appearing' | 'wish' | 'birthday' | 'celebration'>('appearing');
  const [isVisible, setIsVisible] = useState(false);
  const [candlesBlown, setCandlesBlown] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const t1 = setTimeout(() => setIsVisible(true), 50);
    const t2 = setTimeout(() => setPhase('wish'), 600);
    const t3 = setTimeout(() => {
      setPhase('birthday');
      setShowConfetti(true);
    }, 4000);
    const t4 = setTimeout(() => setPhase('celebration'), 5200);

    if (typeof window !== 'undefined') {
      const audio = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3');
      audio.volume = 0.2;
      audio.loop = true;
      audio.play().catch(() => {});
      audioRef.current = audio;
    }

    return () => {
      clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4);
      if (audioRef.current) { audioRef.current.pause(); audioRef.current = null; }
    };
  }, []);

  const handleBlowCandles = useCallback(() => {
    if (!candlesBlown) {
      setCandlesBlown(true);
      setShowConfetti(true);
      setPhase('birthday');
      setTimeout(() => setPhase('celebration'), 1200);
    }
  }, [candlesBlown]);

  const handleClose = useCallback(() => {
    setIsVisible(false);
    setTimeout(onClose, 400);
  }, [onClose]);

  const candles = [
    { color: '#F472B6', x: 22 },
    { color: '#C084FC', x: 38 },
    { color: '#F59E0B', x: 50 },
    { color: '#F472B6', x: 62 },
    { color: '#C084FC', x: 78 },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-overlay"
      style={{
        opacity: isVisible ? 1 : 0,
        transition: 'opacity 0.4s ease',
      }}
      onClick={handleClose}
    >
      {showConfetti && <ConfettiSystem />}

      <div
        className="glass-card-dark relative w-full max-w-sm rounded-3xl p-8 text-center"
        style={{
          transform: isVisible ? 'scale(1) translateY(0)' : 'scale(0.85) translateY(30px)',
          transition: 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-lg"
          style={{ background: 'rgba(244,114,182,0.15)', color: 'var(--rose-deep)' }}
          aria-label="Close"
        >
          ×
        </button>

        {/* Floating hearts bg */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl">
          {['💕', '💗', '✨', '💫', '🌸'].map((e, i) => (
            <span
              key={i}
              className="absolute text-lg opacity-30"
              style={{
                left: `${15 + i * 17}%`,
                top: `${10 + (i % 3) * 25}%`,
                animation: `float-gentle ${4 + i * 0.5}s ease-in-out infinite`,
                animationDelay: `${i * 0.4}s`,
              }}
            >
              {e}
            </span>
          ))}
        </div>

        {/* Cake SVG */}
        <div className="relative mb-6 flex flex-col items-center">
          {/* Candles */}
          <div className="flex items-end justify-center gap-2 mb-1 relative" style={{ height: 50 }}>
            {candles.map((candle, i) => (
              <div key={i} className="flex flex-col items-center" style={{ gap: 0 }}>
                {/* Flame */}
                {!candlesBlown && (
                  <div
                    className="candle-flame"
                    style={{
                      width: 10,
                      height: 16,
                      animationDelay: `${i * 0.15}s`,
                      boxShadow: `0 0 8px 2px ${candle.color}80, 0 0 16px 4px ${candle.color}40`,
                    }}
                  />
                )}
                {candlesBlown && (
                  <div style={{ width: 10, height: 16 }} className="flex items-center justify-center">
                    <span style={{ fontSize: 12 }}>💨</span>
                  </div>
                )}
                {/* Wick */}
                <div style={{ width: 2, height: 4, background: '#78350F', borderRadius: 1 }} />
                {/* Candle body */}
                <div
                  style={{
                    width: 10,
                    height: 28,
                    background: `linear-gradient(180deg, ${candle.color}dd, ${candle.color}88)`,
                    borderRadius: '3px 3px 1px 1px',
                    boxShadow: candlesBlown ? 'none' : `0 0 8px ${candle.color}60`,
                    transition: 'box-shadow 0.5s ease',
                  }}
                />
              </div>
            ))}
          </div>

          {/* Cake tiers */}
          <div className="flex flex-col items-center gap-0">
            {/* Top tier */}
            <div
              className="rounded-xl flex items-center justify-center text-2xl"
              style={{
                width: 100,
                height: 44,
                background: 'linear-gradient(145deg, #FECDD3, #FCA5A5)',
                border: '2px solid rgba(244,114,182,0.4)',
                boxShadow: '0 4px 12px rgba(244,114,182,0.25)',
              }}
            >
              🍓
            </div>
            {/* Bottom tier */}
            <div
              className="rounded-xl flex items-center justify-center gap-2"
              style={{
                width: 140,
                height: 52,
                background: 'linear-gradient(145deg, #FCE7F3, #FBCFE8)',
                border: '2px solid rgba(244,114,182,0.4)',
                boxShadow: '0 6px 16px rgba(244,114,182,0.2)',
                marginTop: -2,
              }}
            >
              <span style={{ fontSize: 18 }}>🌸</span>
              <span style={{ fontSize: 18 }}>🌸</span>
              <span style={{ fontSize: 18 }}>🌸</span>
            </div>
            {/* Plate */}
            <div
              style={{
                width: 160,
                height: 10,
                background: 'linear-gradient(90deg, #E9D5FF, #FECDD3, #E9D5FF)',
                borderRadius: '0 0 8px 8px',
                marginTop: -1,
              }}
            />
          </div>
        </div>

        {/* Text phases */}
        <div className="min-h-[80px] flex flex-col items-center justify-center gap-2">
          {phase === 'appearing' && (
            <div className="text-3xl animate-float-gentle">🎂</div>
          )}

          {phase === 'wish' && (
            <div style={{ animation: 'fade-in-scale 0.6s cubic-bezier(0.16,1,0.3,1) forwards' }}>
              <p className="text-2xl font-bold mb-2" style={{ color: 'var(--rose-deep)' }}>
                Make a wish ✨
              </p>
              <button
                onClick={handleBlowCandles}
                className="mt-2 px-5 py-2 rounded-full text-sm font-semibold"
                style={{
                  background: 'linear-gradient(135deg, var(--primary), var(--accent))',
                  color: 'white',
                  boxShadow: '0 4px 16px rgba(244,114,182,0.4)',
                }}
              >
                Blow the candles 💨
              </button>
            </div>
          )}

          {(phase === 'birthday' || phase === 'celebration') && (
            <div style={{ animation: 'fade-in-scale 0.7s cubic-bezier(0.16,1,0.3,1) forwards' }}>
              <p className="text-2xl font-bold leading-tight" style={{ color: 'var(--rose-deep)' }}>
                Happy Birthday
              </p>
              <p className="text-3xl font-extrabold mt-1 animate-shimmer">
                My Love ❤️
              </p>
              {phase === 'celebration' && (
                <div className="mt-3 flex justify-center gap-2 text-2xl">
                  {['🎉', '🎊', '💖', '🎈', '✨'].map((e, i) => (
                    <span
                      key={i}
                      style={{
                        animation: `sparkle-pop 0.6s cubic-bezier(0.16,1,0.3,1) forwards`,
                        animationDelay: `${i * 0.1}s`,
                        display: 'inline-block',
                        opacity: 0,
                      }}
                    >
                      {e}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}