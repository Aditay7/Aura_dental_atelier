'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';

export default function SmileSlider() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging]);

  return (
    <div className="flex flex-col items-center">
      <div className="text-center mb-6">
        <span className="text-xs font-semibold tracking-wider text-gold uppercase">Case Study #402</span>
        <h3 className="text-3xl font-serif text-primary mt-1 font-medium">Smile Atelier Transformation</h3>
        <p className="text-sm text-obsidian/60 mt-2 max-w-md mx-auto">
          Drag the gold slider to see the outcome of custom porcelain veneer restorations.
        </p>
      </div>

      <div
        ref={containerRef}
        className="relative w-full max-w-2xl aspect-square rounded-2xl overflow-hidden shadow-2xl border border-gold/20 select-none cursor-ew-resize"
        onMouseDown={() => setIsDragging(true)}
        onTouchStart={() => setIsDragging(true)}
      >
        {/* Before Image (Background) */}
        <div className="absolute inset-0 w-full h-full">
          <Image
            src="/smile_before.png"
            alt="Before Cosmetic Dentistry Treatment"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover pointer-events-none"
            priority
          />
          <div className="absolute bottom-4 left-4 bg-obsidian/75 backdrop-blur-sm border border-white/10 px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wider uppercase text-white">
            Before Care
          </div>
        </div>

        {/* After Image (Foreground - Clipped) */}
        <div
          className="absolute inset-0 w-full h-full overflow-hidden"
          style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
        >
          <Image
            src="/smile_after.png"
            alt="After Premium Porcelain Veneers Treatment"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover pointer-events-none"
            priority
          />
          <div className="absolute bottom-4 right-4 bg-primary/90 border border-gold/30 px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wider uppercase text-gold">
            Aura Atelier Result
          </div>
        </div>

        {/* Slider Line & Handle */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-gradient-to-b from-gold/50 via-gold to-gold/50 cursor-ew-resize"
          style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-primary border-2 border-gold rounded-full shadow-2xl flex items-center justify-center transition-transform duration-200 hover:scale-110 active:scale-95">
            <svg
              className="w-6 h-6 text-gold"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 9l-3 3 3 3m8-6l3 3-3 3"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
