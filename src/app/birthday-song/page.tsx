'use client';

import React, { useState, useEffect, useRef } from 'react';
import AtmosphericBackground from '../components/AtmosphericBackground';
import FloatingParticles from '../components/FloatingParticles';
import Link from 'next/link';

const NOTES = ['🎵', '🎶', '♪', '♫', '🎼', '🎹'];

interface MusicNote {
  id: number;
  x: number;
  note: string;
  duration: number;
  delay: number;
  size: number;
}

export default function BirthdaySongPage() {
  const [mounted, setMounted] = useState(false);
  const [pageVisible, setPageVisible] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [musicNotes, setMusicNotes] = useState<MusicNote[]>([]);
  const [noteCounter, setNoteCounter] = useState(0);
  const [photoLoaded, setPhotoLoaded] = useState(false);
  const [pulseRing, setPulseRing] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const noteIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    setMounted(true);
    const t = setTimeout(() => setPageVisible(true), 50);

    // Create audio element with a birthday song melody using Web Audio API
    return () => {
      clearTimeout(t);
      if (noteIntervalRef.current) clearInterval(noteIntervalRef.current);
    };
  }, []);

  const spawnNote = (counter: number) => {
    const newNote: MusicNote = {
      id: counter,
      x: 10 + (counter * 37) % 80,
      note: NOTES[counter % NOTES.length],
      duration: 3 + (counter % 4),
      delay: 0,
      size: 18 + (counter % 4) * 6,
    };
    setMusicNotes(prev => [...prev.slice(-14), newNote]);
  };

  const playBirthdaySong = () => {
    if (isPlaying) {
      // Stop
      setIsPlaying(false);
      setPulseRing(false);
      if (noteIntervalRef.current) {
        clearInterval(noteIntervalRef.current);
        noteIntervalRef.current = null;
      }
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
      return;
    }

    setIsPlaying(true);
    setPulseRing(true);

    // Spawn floating notes
    let c = noteCounter;
    noteIntervalRef.current = setInterval(() => {
      c += 1;
      setNoteCounter(c);
      spawnNote(c);
    }, 600);

    // Play birthday melody via Web Audio API
    try {
      const AudioContext = window.AudioContext || (window as unknown as { webkitAudioContext: typeof window.AudioContext }).webkitAudioContext;
      const ctx = new AudioContext();

      // Happy Birthday melody: notes (frequency, duration in beats)
      const melody: [number, number][] = [
        [261.63, 0.5], [261.63, 0.5], [293.66, 1], [261.63, 1], [349.23, 1], [329.63, 2],
        [261.63, 0.5], [261.63, 0.5], [293.66, 1], [261.63, 1], [392.00, 1], [349.23, 2],
        [261.63, 0.5], [261.63, 0.5], [523.25, 1], [440.00, 1], [349.23, 1], [329.63, 1], [293.66, 2],
        [466.16, 0.5], [466.16, 0.5], [440.00, 1], [349.23, 1], [392.00, 1], [349.23, 2],
      ];

      const bpm = 100;
      const beatDuration = 60 / bpm;
      let time = ctx.currentTime + 0.1;

      melody.forEach(([freq, beats]) => {
        const osc = ctx.createOscillator();
        const gainNode = ctx.createGain();
        osc.connect(gainNode);
        gainNode.connect(ctx.destination);

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, time);

        gainNode.gain.setValueAtTime(0, time);
        gainNode.gain.linearRampToValueAtTime(0.18, time + 0.05);
        gainNode.gain.linearRampToValueAtTime(0.12, time + beats * beatDuration - 0.1);
        gainNode.gain.linearRampToValueAtTime(0, time + beats * beatDuration);

        osc.start(time);
        osc.stop(time + beats * beatDuration);

        time += beats * beatDuration;
      });

      // Stop after melody ends
      const totalDuration = melody.reduce((sum, [, beats]) => sum + beats * beatDuration, 0) * 1000 + 200;
      setTimeout(() => {
        setIsPlaying(false);
        setPulseRing(false);
        if (noteIntervalRef.current) {
          clearInterval(noteIntervalRef.current);
          noteIntervalRef.current = null;
        }
      }, totalDuration);
    } catch {
      // Audio not supported, just show visual
    }
  };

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
      <FloatingParticles count={12} />

      {/* Floating music notes */}
      <div className="fixed inset-0 z-10 pointer-events-none overflow-hidden">
        {musicNotes.map(n => (
          <span
            key={n.id}
            className="absolute select-none"
            style={{
              left: `${n.x}%`,
              bottom: '-10%',
              fontSize: n.size,
              animation: `float-note ${n.duration}s ease-out forwards`,
              filter: 'drop-shadow(0 2px 8px rgba(244,114,182,0.5))',
            }}
          >
            {n.note}
          </span>
        ))}
      </div>

      {/* Back button */}
      <div
        className="absolute top-6 left-6 z-20"
        style={{
          opacity: pageVisible ? 1 : 0,
          transition: 'opacity 0.6s ease 0.3s',
        }}
      >
        <Link href="/gift-section">
          <button
            className="glass-card flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-semibold cursor-pointer"
            style={{ color: 'var(--rose-deep)', border: '1.5px solid rgba(244,114,182,0.3)' }}
          >
            ← Back to Gifts
          </button>
        </Link>
      </div>

      {/* Main content */}
      <div className="relative z-10 w-full max-w-lg mx-auto text-center flex flex-col items-center gap-8">

        {/* Heading */}
        <div
          style={{
            opacity: pageVisible ? 1 : 0,
            transform: pageVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s',
          }}
        >
          <div className="text-5xl mb-3" style={{ animation: 'float-gentle 3s ease-in-out infinite' }}>🎂</div>
          <h1
            className="text-4xl md:text-5xl font-bold mb-2 text-glow-rose"
            style={{ color: 'var(--rose-deep)' }}
          >
            Happy Birthday 🎉
          </h1>
          <p className="text-base md:text-lg font-medium mt-2" style={{ color: 'var(--muted-foreground)' }}>
            A song just for you, my love 💕
          </p>
        </div>

        {/* Photo frame */}
        <div
          style={{
            opacity: pageVisible ? 1 : 0,
            transform: pageVisible ? 'translateY(0) rotate(-2deg)' : 'translateY(40px) rotate(-2deg)',
            transition: 'all 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.4s',
          }}
        >
          <div
            className="relative"
            style={{
              filter: isPlaying ? 'drop-shadow(0 0 32px rgba(244,114,182,0.7))' : 'drop-shadow(0 8px 32px rgba(244,114,182,0.3))',
              transition: 'filter 0.6s ease',
            }}
          >
            {/* Polaroid frame */}
            <div
              className="polaroid rounded-2xl"
              style={{
                background: 'white',
                padding: '14px 14px 56px 14px',
                boxShadow: '0 12px 48px rgba(190,24,93,0.18), 0 2px 8px rgba(0,0,0,0.08)',
                transform: isPlaying ? 'scale(1.03)' : 'scale(1)',
                transition: 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
              }}
            >
              {/* Photo area */}
              <div
                className="relative overflow-hidden"
                style={{ width: 260, height: 280, borderRadius: 12, background: 'linear-gradient(135deg, #FECDD3 0%, #E9D5FF 50%, #FECDD3 100%)' }}
              >
                {/* Placeholder photo with aesthetic design */}
                {!photoLoaded && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                    <div className="text-6xl" style={{ animation: 'float-gentle 2s ease-in-out infinite' }}>🌸</div>
                    <p className="text-sm font-semibold" style={{ color: 'var(--rose-deep)' }}>Your Photo Here</p>
                    <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>Add your picture to /public/assets/images/birthday-photo.jpg</p>
                  </div>
                )}
                <img
                  src="/assets/images/birthday-photo.jpg"
                  alt="Birthday photo of the person being celebrated"
                  className="w-full h-full object-cover"
                  style={{ display: photoLoaded ? 'block' : 'none', objectPosition: '20% center' }}
                  onLoad={() => setPhotoLoaded(true)}
                  onError={() => setPhotoLoaded(false)}
                />

                {/* Sparkle overlays when playing */}
                {isPlaying && (
                  <>
                    <div className="absolute top-2 right-2 text-xl" style={{ animation: 'float-gentle 1.2s ease-in-out infinite' }}>✨</div>
                    <div className="absolute bottom-3 left-3 text-lg" style={{ animation: 'float-gentle 1.8s ease-in-out infinite 0.4s' }}>💫</div>
                    <div className="absolute top-1/2 left-2 text-base" style={{ animation: 'float-gentle 1.5s ease-in-out infinite 0.8s' }}>🌸</div>
                  </>
                )}
              </div>

              {/* Polaroid caption */}
              <div className="mt-3 text-center">
                <p
                  className="text-sm font-semibold"
                  style={{
                    color: 'var(--rose-deep)',
                    fontFamily: 'cursive',
                    fontSize: 15,
                  }}
                >
                  My Love 💗
                </p>
              </div>
            </div>

            {/* Decorative tape */}
            <div
              className="absolute -top-3 left-1/2"
              style={{
                transform: 'translateX(-50%) rotate(-3deg)',
                width: 60,
                height: 22,
                background: 'rgba(244,114,182,0.35)',
                borderRadius: 4,
                backdropFilter: 'blur(4px)',
              }}
            />
          </div>
        </div>

        {/* Music player */}
        <div
          className="glass-card rounded-3xl px-8 py-6 flex flex-col items-center gap-5 w-full"
          style={{
            opacity: pageVisible ? 1 : 0,
            transform: pageVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.6s',
            maxWidth: 340,
          }}
        >
          {/* Song title */}
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: 'var(--muted-foreground)' }}>Now Playing</p>
            <p className="text-lg font-bold" style={{ color: 'var(--rose-deep)' }}>Happy Birthday To You 🎂</p>
            <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>A melody of love 💕</p>
          </div>

          {/* Waveform visualizer */}
          <div className="flex items-end gap-1 h-10">
            {Array.from({ length: 16 }).map((_, i) => (
              <div
                key={i}
                className="rounded-full"
                style={{
                  width: 4,
                  background: 'linear-gradient(to top, var(--primary), var(--lavender))',
                  height: isPlaying ? `${20 + Math.sin(i * 0.8) * 16}px` : '6px',
                  animation: isPlaying ? `wave-bar ${0.6 + (i % 5) * 0.15}s ease-in-out infinite alternate` : 'none',
                  animationDelay: `${i * 0.06}s`,
                  transition: 'height 0.3s ease',
                  opacity: isPlaying ? 1 : 0.4,
                }}
              />
            ))}
          </div>

          {/* Play/Pause button */}
          <div className="relative">
            {/* Pulse rings */}
            {pulseRing && (
              <>
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: 'rgba(244,114,182,0.2)',
                    animation: 'pulse-ring 1.5s ease-out infinite',
                    transform: 'scale(1.5)',
                  }}
                />
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: 'rgba(244,114,182,0.15)',
                    animation: 'pulse-ring 1.5s ease-out infinite 0.5s',
                    transform: 'scale(2)',
                  }}
                />
              </>
            )}
            <button
              onClick={playBirthdaySong}
              className="relative glow-primary rounded-full flex items-center justify-center cursor-pointer"
              style={{
                width: 72,
                height: 72,
                background: 'linear-gradient(135deg, var(--primary), var(--lavender))',
                border: 'none',
                boxShadow: isPlaying
                  ? '0 0 32px rgba(244,114,182,0.7), 0 0 64px rgba(244,114,182,0.3)'
                  : '0 8px 24px rgba(244,114,182,0.4)',
                transform: isPlaying ? 'scale(1.08)' : 'scale(1)',
                transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
              }}
            >
              <span className="text-white text-2xl select-none">
                {isPlaying ? '⏸' : '▶'}
              </span>
            </button>
          </div>

          <p className="text-xs font-medium" style={{ color: 'var(--muted-foreground)' }}>
            {isPlaying ? 'Playing... 🎵' : 'Tap to play the birthday song 🎶'}
          </p>
        </div>

        {/* Footer hearts */}
        <div
          className="flex justify-center gap-4"
          style={{
            opacity: pageVisible ? 0.6 : 0,
            transition: 'opacity 0.8s ease 0.9s',
          }}
        >
          {['💗', '🎂', '💕', '🎵', '💖'].map((h, i) => (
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
      </div>

      <style jsx>{`
        @keyframes float-note {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(-110vh) rotate(20deg); opacity: 0; }
        }
        @keyframes wave-bar {
          0% { transform: scaleY(0.5); }
          100% { transform: scaleY(1.4); }
        }
        @keyframes pulse-ring {
          0% { transform: scale(1.4); opacity: 0.6; }
          100% { transform: scale(2.2); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
