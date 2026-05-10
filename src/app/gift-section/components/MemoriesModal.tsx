'use client';

import React, { useState, useEffect, useCallback } from 'react';
import AppImage from '@/components/ui/AppImage';

interface MemoriesModalProps {
  onClose: () => void;
}

interface Memory {
  id: number;
  src: string;
  alt: string;
  caption: string;
  sticker: string;
  rotation: string;
}

const memories: Memory[] = [
{
  id: 1,
  src: "https://images.unsplash.com/photo-1695852280006-c475550bc17f",
  alt: 'Two people sharing a warm embrace outdoors, golden hour light, soft bokeh background',
  caption: 'our first adventure 🌅',
  sticker: '💕',
  rotation: 'polaroid-1'
},
{
  id: 2,
  src: "https://img.rocket.new/generatedImages/rocket_gen_img_158548326-1771036167265.png",
  alt: 'Couple laughing together at a cozy cafe, warm light, coffee cups on table',
  caption: 'coffee & giggles ☕',
  sticker: '✨',
  rotation: 'polaroid-2'
},
{
  id: 3,
  src: "https://images.unsplash.com/photo-1598067505764-9184bb4948ab",
  alt: 'Two silhouettes watching a beautiful sunset over the ocean, warm orange sky',
  caption: 'watching sunsets 🌄',
  sticker: '🌸',
  rotation: 'polaroid-3'
},
{
  id: 4,
  src: "https://images.unsplash.com/photo-1594104117767-ae44cde33cad",
  alt: 'Two people sharing a sweet moment in a flower garden, pink blossoms surrounding them',
  caption: 'flower picking day 🌺',
  sticker: '💗',
  rotation: 'polaroid-4'
},
{
  id: 5,
  src: "https://images.unsplash.com/photo-1689783096050-68aa85153138",
  alt: 'Hands holding together in warm golden light, delicate and loving gesture',
  caption: 'always together 🤝',
  sticker: '💖',
  rotation: 'polaroid-5'
},
{
  id: 6,
  src: "https://images.unsplash.com/photo-1636212538650-1d81bdd7879b",
  alt: 'Two people dancing under fairy lights at night, magical glowing atmosphere',
  caption: 'dancing under stars 💫',
  sticker: '🌟',
  rotation: 'polaroid-6'
}];


export default function MemoriesModal({ onClose }: MemoriesModalProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState<'left' | 'right'>('right');
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setIsVisible(true), 50);
    return () => clearTimeout(t);
  }, []);

  const goTo = useCallback((idx: number, dir: 'left' | 'right') => {
    if (isTransitioning) return;
    setDirection(dir);
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrent(idx);
      setIsTransitioning(false);
    }, 300);
  }, [isTransitioning]);

  const prev = useCallback(() => {
    goTo((current - 1 + memories.length) % memories.length, 'left');
  }, [current, goTo]);

  const next = useCallback(() => {
    goTo((current + 1) % memories.length, 'right');
  }, [current, goTo]);

  const handleClose = useCallback(() => {
    setIsVisible(false);
    setTimeout(onClose, 400);
  }, [onClose]);

  const mem = memories[current];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-overlay"
      style={{ opacity: isVisible ? 1 : 0, transition: 'opacity 0.4s ease' }}
      onClick={handleClose}>
      
      {/* Floating hearts background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {['💕', '💗', '🌸', '✨', '💫', '💖'].map((e, i) =>
        <span
          key={i}
          className="absolute text-2xl opacity-20"
          style={{
            left: `${10 + i * 15}%`,
            top: `${20 + i % 3 * 20}%`,
            animation: `float-gentle ${5 + i * 0.6}s ease-in-out infinite`,
            animationDelay: `${i * 0.5}s`
          }}>
          
            {e}
          </span>
        )}
      </div>

      <div
        className="glass-card-dark relative w-full max-w-md rounded-3xl p-6"
        style={{
          transform: isVisible ? 'scale(1) translateY(0)' : 'scale(0.85) translateY(30px)',
          transition: 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)'
        }}
        onClick={(e) => e.stopPropagation()}>
        
        {/* Close */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-lg z-10"
          style={{ background: 'rgba(244,114,182,0.15)', color: 'var(--rose-deep)' }}
          aria-label="Close">
          
          ×
        </button>

        {/* Title */}
        <div className="text-center mb-5">
          <h2 className="text-xl font-bold" style={{ color: 'var(--rose-deep)' }}>
            Our Memories 📸
          </h2>
          <p className="text-xs mt-1" style={{ color: 'var(--muted-foreground)' }}>
            {current + 1} / {memories.length}
          </p>
        </div>

        {/* Polaroid card */}
        <div className="flex justify-center mb-5">
          <div
            className={`polaroid ${mem.rotation} relative`}
            style={{
              maxWidth: 260,
              width: '100%',
              opacity: isTransitioning ? 0 : 1,
              transform: isTransitioning ?
              `translateX(${direction === 'right' ? '-30px' : '30px'}) scale(0.95) ${mem.rotation.includes('1') ? 'rotate(-3deg)' : 'rotate(1.5deg)'}` :
              undefined,
              transition: 'opacity 0.3s ease, transform 0.3s ease'
            }}>
            
            {/* Tape top */}
            <div
              className="tape"
              style={{
                top: -10,
                left: '50%',
                transform: 'translateX(-50%) rotate(-5deg)'
              }} />
            

            {/* Photo */}
            <div className="overflow-hidden rounded-sm" style={{ height: 200 }}>
              <AppImage
                src={mem.src}
                alt={mem.alt}
                width={260}
                height={200}
                className="w-full h-full object-cover" />
              
            </div>

            {/* Caption */}
            <div className="pt-3 pb-1 text-center">
              <p
                className="text-sm font-medium"
                style={{
                  fontFamily: 'cursive',
                  color: 'var(--rose-deep)',
                  letterSpacing: '0.02em'
                }}>
                
                {mem.caption}
              </p>
            </div>

            {/* Sticker */}
            <span
              className="sticker-heart"
              style={{ bottom: 8, right: 8, animationDelay: '0.5s' }}>
              
              {mem.sticker}
            </span>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between px-4">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all"
            style={{
              background: 'rgba(244,114,182,0.12)',
              border: '1.5px solid rgba(244,114,182,0.3)',
              color: 'var(--rose-deep)'
            }}
            aria-label="Previous memory">
            
            ←
          </button>

          {/* Dots */}
          <div className="flex gap-2">
            {memories.map((_, i) =>
            <button
              key={i}
              onClick={() => goTo(i, i > current ? 'right' : 'left')}
              className="rounded-full transition-all"
              style={{
                width: i === current ? 20 : 8,
                height: 8,
                background: i === current ? 'var(--primary)' : 'rgba(244,114,182,0.3)',
                border: 'none',
                cursor: 'pointer'
              }}
              aria-label={`Go to memory ${i + 1}`} />

            )}
          </div>

          <button
            onClick={next}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all"
            style={{
              background: 'rgba(244,114,182,0.12)',
              border: '1.5px solid rgba(244,114,182,0.3)',
              color: 'var(--rose-deep)'
            }}
            aria-label="Next memory">
            
            →
          </button>
        </div>

        {/* Bottom note */}
        <p
          className="text-center text-xs mt-4"
          style={{ color: 'var(--muted-foreground)', fontFamily: 'cursive', opacity: 0.8 }}>
          
          Every moment with you is a treasure 💝
        </p>
      </div>
    </div>);

}