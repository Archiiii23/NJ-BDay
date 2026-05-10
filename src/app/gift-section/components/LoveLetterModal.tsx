'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';

interface LoveLetterModalProps {
  onClose: () => void;
}

const LETTER_TEXT = `My Dearest Love,

Today, on your special day, I want you to know just how much you mean to me. Every single moment spent with you feels like a beautiful dream I never want to wake from.

You have this incredible way of making even the most ordinary days feel magical. Your laugh is my favourite sound, and your smile — the thing that makes my whole world brighter.

I am so grateful for every adventure we've shared, every quiet moment, every inside joke, every time you've held my hand and made me feel like everything is going to be okay.

You deserve all the happiness this world has to offer — and I promise to spend every day making sure you know how deeply, truly, endlessly loved you are.

Happy Birthday, my love. This day, like every day, belongs to you.

Forever yours, with all my heart 💌`;

export default function LoveLetterModal({ onClose }: LoveLetterModalProps) {
  const [phase, setPhase] = useState<'envelope' | 'opening' | 'letter'>('envelope');
  const [isVisible, setIsVisible] = useState(false);
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const typingRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setIsVisible(true), 50);
    return () => clearTimeout(t);
  }, []);

  const startTyping = useCallback(() => {
    setIsTyping(true);
    let idx = 0;
    typingRef.current = setInterval(() => {
      if (idx < LETTER_TEXT.length) {
        setDisplayedText(LETTER_TEXT.slice(0, idx + 1));
        idx++;
      } else {
        if (typingRef.current) clearInterval(typingRef.current);
        setIsTyping(false);
      }
    }, 28);
  }, []);

  const handleOpenEnvelope = useCallback(() => {
    if (phase !== 'envelope') return;
    setPhase('opening');

    if (typeof window !== 'undefined') {
      const audio = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3');
      audio.volume = 0.2;
      audio.loop = true;
      audio.play().catch(() => {});
      audioRef.current = audio;
    }

    setTimeout(() => {
      setPhase('letter');
      setTimeout(() => startTyping(), 400);
    }, 1200);
  }, [phase, startTyping]);

  const handleClose = useCallback(() => {
    if (typingRef.current) clearInterval(typingRef.current);
    if (audioRef.current) { audioRef.current.pause(); audioRef.current = null; }
    setIsVisible(false);
    setTimeout(onClose, 400);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-overlay"
      style={{ opacity: isVisible ? 1 : 0, transition: 'opacity 0.4s ease' }}
      onClick={handleClose}
    >
      {/* Falling hearts */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 14 }, (_, i) => (
          <span
            key={i}
            className="absolute"
            style={{
              left: `${(i * 73 + 11) % 100}%`,
              top: '-20px',
              fontSize: 14 + (i % 4) * 4,
              animation: `float-up ${6 + (i % 4) * 1.5}s linear infinite`,
              animationDelay: `${(i % 7) * 0.8}s`,
              opacity: 0.4,
            }}
          >
            {i % 2 === 0 ? '💗' : '✨'}
          </span>
        ))}
      </div>

      <div
        className="glass-card-dark relative w-full max-w-sm rounded-3xl overflow-hidden"
        style={{
          transform: isVisible ? 'scale(1) translateY(0)' : 'scale(0.85) translateY(30px)',
          transition: 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
          maxHeight: '85vh',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-lg z-20"
          style={{ background: 'rgba(244,114,182,0.15)', color: 'var(--rose-deep)' }}
          aria-label="Close"
        >
          ×
        </button>

        {/* Envelope Phase */}
        {(phase === 'envelope' || phase === 'opening') && (
          <div className="p-8 flex flex-col items-center justify-center min-h-64">
            <div className="text-center mb-6">
              <h2 className="text-xl font-bold mb-1" style={{ color: 'var(--rose-deep)' }}>
                A Letter For You 💌
              </h2>
              <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
                {phase === 'envelope' ? 'Tap to open your letter' : 'Opening...'}
              </p>
            </div>

            {/* Envelope SVG */}
            <button
              onClick={handleOpenEnvelope}
              className="relative focus:outline-none"
              style={{ cursor: phase === 'envelope' ? 'pointer' : 'default' }}
              aria-label="Open envelope"
            >
              <div
                className="relative"
                style={{
                  width: 160,
                  height: 110,
                  transition: 'transform 0.3s ease',
                  transform: phase === 'envelope' ? 'scale(1)' : 'scale(1.05)',
                }}
              >
                {/* Envelope body */}
                <div
                  className="absolute inset-0 rounded-xl"
                  style={{
                    background: 'linear-gradient(145deg, #FFF1F5, #FCE7F3)',
                    border: '2px solid rgba(244,114,182,0.35)',
                    boxShadow: '0 8px 24px rgba(244,114,182,0.2)',
                  }}
                />

                {/* Envelope flap */}
                <div
                  className="absolute top-0 left-0 right-0"
                  style={{
                    height: 60,
                    background: 'linear-gradient(160deg, #FECDD3, #FCE7F3)',
                    clipPath: 'polygon(0 0, 100% 0, 50% 60%)',
                    borderRadius: '10px 10px 0 0',
                    transformOrigin: 'top center',
                    transform: phase === 'opening' ? 'rotateX(-160deg)' : 'rotateX(0deg)',
                    transition: 'transform 1s cubic-bezier(0.4, 0, 0.2, 1)',
                    border: '1px solid rgba(244,114,182,0.3)',
                    zIndex: 2,
                  }}
                />

                {/* Envelope bottom fold lines */}
                <div
                  className="absolute bottom-0 left-0 right-0"
                  style={{
                    height: 55,
                    clipPath: 'polygon(0 100%, 50% 40%, 100% 100%)',
                    background: 'linear-gradient(180deg, #FECDD3, #FCE7F3)',
                    borderRadius: '0 0 10px 10px',
                    zIndex: 1,
                  }}
                />

                {/* Heart seal */}
                <div
                  className="absolute z-10 flex items-center justify-center"
                  style={{
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    fontSize: 28,
                    filter: 'drop-shadow(0 2px 8px rgba(244,114,182,0.4))',
                    animation: phase === 'envelope' ? 'float-gentle 3s ease-in-out infinite' : 'none',
                  }}
                >
                  💌
                </div>

                {/* Sparkles */}
                {phase === 'envelope' && (
                  <>
                    <span className="absolute -top-3 -right-2 text-sm animate-twinkle">✨</span>
                    <span className="absolute -bottom-2 -left-2 text-sm animate-twinkle" style={{ animationDelay: '0.7s' }}>💫</span>
                  </>
                )}
              </div>
            </button>

            {phase === 'envelope' && (
              <p className="mt-4 text-xs animate-float-gentle-2" style={{ color: 'var(--muted-foreground)' }}>
                tap to open 💗
              </p>
            )}
          </div>
        )}

        {/* Letter Phase */}
        {phase === 'letter' && (
          <div
            className="paper-texture relative"
            style={{
              maxHeight: '85vh',
              overflowY: 'auto',
              animation: 'slide-up-in 0.6s cubic-bezier(0.16,1,0.3,1) forwards',
            }}
          >
            {/* Letter header */}
            <div
              className="px-6 pt-6 pb-2 text-center border-b"
              style={{ borderColor: 'rgba(244,114,182,0.15)' }}
            >
              <div className="text-2xl mb-1 animate-float-gentle">💌</div>
              <h2 className="text-lg font-bold" style={{ color: 'var(--rose-deep)' }}>
                A letter for you
              </h2>
              {/* Decorative line */}
              <div
                className="mx-auto mt-2 h-px w-24"
                style={{ background: 'linear-gradient(90deg, transparent, rgba(244,114,182,0.5), transparent)' }}
              />
            </div>

            {/* Letter body */}
            <div className="px-6 py-5">
              <div
                className="text-sm leading-relaxed whitespace-pre-line"
                style={{
                  color: 'var(--rose-deep)',
                  fontFamily: 'Georgia, serif',
                  lineHeight: 2,
                  opacity: 0.9,
                }}
              >
                {displayedText}
                {isTyping && <span className="typewriter-cursor" />}
              </div>

              {/* Sparkles at bottom */}
              {!isTyping && displayedText.length > 0 && (
                <div className="mt-4 flex justify-center gap-3 text-xl">
                  {['💕', '✨', '💖', '🌸', '💫'].map((e, i) => (
                    <span
                      key={i}
                      style={{
                        animation: `sparkle-pop 0.5s cubic-bezier(0.16,1,0.3,1) forwards`,
                        animationDelay: `${i * 0.12}s`,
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
          </div>
        )}
      </div>
    </div>
  );
}