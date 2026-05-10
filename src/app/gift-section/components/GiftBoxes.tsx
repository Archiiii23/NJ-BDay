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
            <div
              className="relative w-28 h-24 md:w-36 md:h-28 rounded-2xl flex items-end justify-center pb-3 overflow-hidden"
              style={{
                background: `linear-gradient(145deg, rgba(255,255,255,0.9), ${gift.color})`,
                border: `2px solid ${gift.ribbonColor}40`,
                boxShadow: hoveredId === gift.id
                  ? `0 20px 50px ${gift.ribbonColor}50, 0 8px 20px rgba(0,0,0,0.08)`
                  : `0 8px 24px rgba(0,0,0,0.06), 0 2px 8px rgba(0,0,0,0.04)`,
                backdropFilter: 'blur(12px)',
                transition: 'box-shadow 0.3s ease',
              }}
            >
              {/* Ribbon horizontal */}
              <div
                className="absolute inset-x-0 top-1/2 h-5 -translate-y-1/2"
                style={{ background: `linear-gradient(90deg, transparent 0%, ${gift.ribbonColor}60 20%, ${gift.ribbonColor}80 50%, ${gift.ribbonColor}60 80%, transparent 100%)` }}
              />
              {/* Ribbon vertical */}
              <div
                className="absolute inset-y-0 left-1/2 w-4 -translate-x-1/2"
                style={{ background: `linear-gradient(180deg, transparent 0%, ${gift.ribbonColor}60 20%, ${gift.ribbonColor}80 50%, ${gift.ribbonColor}60 80%, transparent 100%)` }}
              />

              {/* Emoji */}
              <span
                className="relative z-10 text-3xl md:text-4xl"
                style={{
                  filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.1))',
                  transform: hoveredId === gift.id ? 'scale(1.15)' : 'scale(1)',
                  transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                  display: 'block',
                }}
              >
                {gift.emoji}
              </span>

              {/* Sparkle on hover */}
              {hoveredId === gift.id && (
                <>
                  <span className="absolute top-1 right-2 text-xs animate-twinkle">✨</span>
                  <span className="absolute top-2 left-2 text-xs animate-twinkle" style={{ animationDelay: '0.3s' }}>💫</span>
                </>
              )}
            </div>

            {/* Box lid */}
            <div
              className="w-32 h-6 md:w-40 md:h-7 -mt-1 rounded-xl flex items-center justify-center"
              style={{
                background: `linear-gradient(145deg, rgba(255,255,255,0.95), ${gift.color})`,
                border: `2px solid ${gift.ribbonColor}50`,
                boxShadow: `0 -2px 8px ${gift.ribbonColor}20`,
              }}
            >
              {/* Bow */}
              <div className="flex items-center gap-0.5">
                <div
                  className="w-5 h-5 rounded-full opacity-80"
                  style={{ background: gift.ribbonColor, transform: 'rotate(-20deg) scale(0.7)' }}
                />
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ background: gift.ribbonColor, opacity: 0.9 }}
                />
                <div
                  className="w-5 h-5 rounded-full opacity-80"
                  style={{ background: gift.ribbonColor, transform: 'rotate(20deg) scale(0.7)' }}
                />
              </div>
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