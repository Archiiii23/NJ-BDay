'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import FloatingParticles from './FloatingParticles';
import AtmosphericBackground from './AtmosphericBackground';

const CORRECT_PASSWORD = '1234';

export default function PasswordScreen() {
  const router = useRouter();
  const [input, setInput] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [isPlaying, setIsPlaying] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    if (typeof window !== 'undefined') {
      const audio = new Audio();
      audio.src = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';
      audio.loop = true;
      audio.volume = 0.3;
      audioRef.current = audio;
    }
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const handleToggleMusic = useCallback(() => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  }, [isPlaying]);

  const handleKey = useCallback((digit: string) => {
    if (status === 'success' || isExiting) return;
    if (status === 'error') setStatus('idle');

    if (digit === 'del') {
      setInput(prev => prev.slice(0, -1));
      return;
    }

    if (input.length >= 4) return;
    const newInput = input + digit;
    setInput(newInput);

    if (newInput.length === 4) {
      if (newInput === CORRECT_PASSWORD) {
        setStatus('success');
        setTimeout(() => {
          setIsExiting(true);
          setTimeout(() => {
            router.push('/gift-section');
          }, 700);
        }, 800);
      } else {
        setStatus('error');
        setTimeout(() => {
          setInput('');
          setStatus('idle');
        }, 700);
      }
    }
  }, [input, status, isExiting, router]);

  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del'];

  if (!mounted) return null;

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden flex items-center justify-center"
      style={{
        transition: isExiting ? 'all 0.7s cubic-bezier(0.4,0,0.2,1)' : undefined,
        opacity: isExiting ? 0 : 1,
        transform: isExiting ? 'scale(1.06)' : 'scale(1)',
        filter: isExiting ? 'blur(12px)' : 'blur(0)',
      }}
    >
      {/* Atmospheric background */}
      <AtmosphericBackground />

      {/* Floating particles */}
      <FloatingParticles count={22} />

      {/* Music toggle */}
      <button
        onClick={handleToggleMusic}
        className={`music-btn fixed top-5 right-5 z-50 ${isPlaying ? 'playing' : ''}`}
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
      >
        {isPlaying ? (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <rect x="6" y="4" width="4" height="16" rx="1" fill="var(--rose-deep)" />
            <rect x="14" y="4" width="4" height="16" rx="1" fill="var(--rose-deep)" />
          </svg>
        ) : (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M8 5.14v14l11-7-11-7z" fill="var(--rose-deep)" />
          </svg>
        )}
        {isPlaying && (
          <span className="absolute inset-0 rounded-full border-2 border-primary opacity-60" style={{ animation: 'pulse-ring 1.5s ease-out infinite' }} />
        )}
      </button>

      {/* Main card */}
      <div
        className="glass-card-dark relative z-10 w-full max-w-sm mx-4 rounded-3xl p-8 animate-slide-up"
        style={{ animationDelay: '0.1s', animationFillMode: 'both' }}
      >
        {/* Sparkle decorations */}
        <span className="absolute -top-3 -left-2 text-2xl animate-twinkle" style={{ animationDelay: '0s' }}>✨</span>
        <span className="absolute -top-2 right-4 text-xl animate-twinkle" style={{ animationDelay: '0.6s' }}>💫</span>
        <span className="absolute bottom-4 -right-2 text-xl animate-twinkle" style={{ animationDelay: '1.2s' }}>⭐</span>

        {/* Heading */}
        <div className="text-center mb-8">
          <div className="text-4xl mb-3 animate-float-gentle">💌</div>
          <h1 className="text-2xl font-bold leading-tight mb-2" style={{ color: 'var(--rose-deep)' }}>
            A little surprise
            <br />
            <span className="animate-shimmer text-3xl">for you 💌</span>
          </h1>
          <p className="text-sm mt-3" style={{ color: 'var(--muted-foreground)' }}>
            Enter the secret code to unlock
          </p>
        </div>

        {/* Password display boxes */}
        <div
          className={`flex justify-center gap-3 mb-8 ${status === 'error' ? 'animate-shake' : ''} ${status === 'success' ? 'animate-unlock' : ''}`}
        >
          {[0, 1, 2, 3].map(i => (
            <div
              key={i}
              className={`pw-box ${i < input.length ? (status === 'error' ? 'error' : status === 'success' ? 'success' : 'filled') : ''}`}
            >
              {i < input.length ? (
                status === 'success' ? (
                  <span style={{ fontSize: 20 }}>💖</span>
                ) : (
                  <span style={{ color: 'var(--rose-deep)', fontWeight: 800, fontSize: 20 }}>●</span>
                )
              ) : null}
            </div>
          ))}
        </div>

        {/* Status message */}
        <div className="text-center h-5 mb-3">
          {status === 'error' && (
            <p className="text-sm font-medium" style={{ color: '#EF4444' }}>
              Oops! Try again 🥺
            </p>
          )}
          {status === 'success' && (
            <p className="text-sm font-semibold" style={{ color: '#10B981' }}>
              Opening your surprise... 🎀
            </p>
          )}
        </div>

        {/* Numeric Keypad */}
        <div className="grid grid-cols-3 gap-3 justify-items-center">
          {keys.map((key, idx) => {
            if (key === '') {
              return <div key={idx} className="w-[72px] h-[72px]" />;
            }
            return (
              <button
                key={idx}
                onClick={() => handleKey(key)}
                className={`keypad-btn ${key === 'del' ? 'delete-btn' : ''}`}
                aria-label={key === 'del' ? 'Delete' : key}
              >
                {key === 'del' ? (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path d="M21 4H8l-7 8 7 8h13a2 2 0 002-2V6a2 2 0 00-2-2z" stroke="var(--rose-deep)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <line x1="18" y1="9" x2="12" y2="15" stroke="var(--rose-deep)" strokeWidth="2" strokeLinecap="round"/>
                    <line x1="12" y1="9" x2="18" y2="15" stroke="var(--rose-deep)" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                ) : (
                  key
                )}
              </button>
            );
          })}
        </div>

        {/* Hint text */}
        <div className="text-center mt-6">
          <p className="text-xs" style={{ color: 'var(--muted-foreground)', opacity: 0.7 }}>
            💡 Hint: The year we first met... or maybe 1234 😉
          </p>
        </div>
      </div>

      {/* Bottom floating hearts row */}
      <div className="fixed bottom-6 left-0 right-0 flex justify-center gap-6 z-10 pointer-events-none">
        {['💕', '💗', '💓', '💖', '💝'].map((heart, i) => (
          <span
            key={i}
            className="text-xl opacity-60"
            style={{
              animation: `float-gentle ${3 + i * 0.4}s ease-in-out infinite`,
              animationDelay: `${i * 0.3}s`,
            }}
          >
            {heart}
          </span>
        ))}
      </div>
    </div>
  );
}