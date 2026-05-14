'use client';

import React, { useState } from 'react';
import type { GiftType } from '../page';

interface GiftBoxesProps {
  onSelect: (gift: GiftType) => void;
  pageVisible: boolean;
}

interface GiftConfig {
  id: GiftType;
  emoji: string;
  label: string;
  color: string;
  ribbonColor: string;
  delay: number;
  animDelay: string;
}

const gifts: GiftConfig[] = [
  {
    id: 'cake',
    emoji: '🎂',
    label: 'Birthday\nCake',
    color: 'rgba(253,186,116,0.25)',
    ribbonColor: '#F59E0B',
    delay: 0.4,
    animDelay: '0s',
  },
  {
    id: 'memories',
    emoji: '📸',
    label: 'Our\nMemories',
    color: 'rgba(244,114,182,0.2)',
    ribbonColor: '#F472B6',
    delay: 0.55,
    animDelay: '0.3s',
  },
  {
    id: 'letter',
    emoji: '💌',
    label: 'Love\nLetter',
    color: 'rgba(192,132,252,0.2)',
    ribbonColor: '#C084FC',
    delay: 0.7,
    animDelay: '0.6s',
  },
];

export default function GiftBoxes({ onSelect, pageVisible }: GiftBoxesProps) {
  const [hoveredId, setHoveredId] = useState<GiftType>(null);

  return (
    <div className="flex flex-row justify-center gap-4 md:gap-8 flex-wrap">
      {gifts.map((gift) => (
        <div
          key={gift.id}
          className="flex flex-col items-center gap-3"
          style={{
            opacity: pageVisible ? 1 : 0,
            transform: pageVisible ? 'translateY(0) scale(1)' : 'translateY(40px) scale(0.9)',
            transition: `all 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) ${gift.delay}s`,
          }}
        >
          {/* Gift box */}
          <button
            className="gift-box relative flex flex-col items-center focus:outline-none"
            onClick={() => onSelect(gift.id)}
            onMouseEnter={() => setHoveredId(gift.id)}
            onMouseLeave={() => setHoveredId(null)}
            aria-label={`Open ${gift.label} gift`}
            style={{
              animation: `bounce-gift ${2.5 + (gifts.indexOf(gift) * 0.3)}s cubic-bezier(0.34, 1.56, 0.64, 1) infinite`,
              animationDelay: gift.animDelay,
            }}
          >
            {/* Box body */}
            <div className="relative w-28 h-28 md:w-36 md:h-36 flex items-center justify-center">
              <img 
                src="/assets/gift_box_1778412136483.png" 
                alt="Gift Box" 
                className="w-full h-full object-contain drop-shadow-xl"
                style={{
                  transform: hoveredId === gift.id ? 'scale(1.1)' : 'scale(1)',
                  transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                }}
              />
              
              {/* Sparkle on hover */}
              {hoveredId === gift.id && (
                <>
                  <span className="absolute top-0 right-0 text-lg animate-twinkle">✨</span>
                  <span className="absolute bottom-2 left-0 text-lg animate-twinkle" style={{ animationDelay: '0.3s' }}>💫</span>
                </>
              )}
            </div>
          </button>

          {/* Label */}
          <p
            className="text-center text-xs md:text-sm font-semibold whitespace-pre-line"
            style={{ color: 'var(--rose-deep)', lineHeight: 1.3 }}
          >
            {gift.label}
          </p>
        </div>
      ))}
    </div>
  );
}