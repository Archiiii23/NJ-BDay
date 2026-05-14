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

        {/* Cake Image */}
        <div className="relative mb-6 flex flex-col items-center">
          <img 
            src={candlesBlown ? "/assets/cake_unlit_1778412228890.png" : "/assets/cake_lit_1778412185674.png"} 
            alt="Birthday Cake" 
            className="w-48 h-48 object-contain drop-shadow-2xl"
            style={{
              transition: 'all 0.5s ease',
              transform: phase === 'appearing' ? 'scale(0.9) translateY(20px)' : 'scale(1) translateY(0)',
              opacity: phase === 'appearing' ? 0 : 1,
            }}
          />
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
              <p className="text-3xl font-extrabold mt-1">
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