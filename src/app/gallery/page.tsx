'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Sparkles, Calendar, ChevronRight } from 'lucide-react';
import Link from 'next/link';

// Reusable local compact slider for card grids
interface CompactSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel?: string;
  afterLabel?: string;
}

function CompactSlider({ beforeSrc, afterSrc, beforeLabel = 'Before', afterLabel = 'After' }: CompactSliderProps) {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDrag, setIsDrag] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const move = (clientX: number) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percentage);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDrag) return;
    move(e.clientX);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDrag) return;
    move(e.touches[0].clientX);
  };

  const stop = () => setIsDrag(false);

  useEffect(() => {
    if (isDrag) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', stop);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', stop);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', stop);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', stop);
    };
  }, [isDrag]);

  return (
    <div
      ref={ref}
      className="relative w-full aspect-video rounded-xl overflow-hidden shadow-inner border border-gold/15 select-none cursor-ew-resize bg-slate-100"
      onMouseDown={() => setIsDrag(true)}
      onTouchStart={() => setIsDrag(true)}
    >
      {/* Before (Bg) */}
      <div className="absolute inset-0">
        <Image src={beforeSrc} alt="Before" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover pointer-events-none" />
        <span className="absolute bottom-2 left-2 bg-obsidian/75 backdrop-blur-sm px-2 py-0.5 rounded text-[8px] uppercase tracking-wider text-white">
          {beforeLabel}
        </span>
      </div>

      {/* After (Fg Clipped) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `polygon(0 0, ${sliderPos}% 0, ${sliderPos}% 100%, 0 100%)` }}
      >
        <Image src={afterSrc} alt="After" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover pointer-events-none" />
        <span className="absolute bottom-2 right-2 bg-primary/95 px-2 py-0.5 rounded text-[8px] uppercase tracking-wider text-gold border border-gold/20">
          {afterLabel}
        </span>
      </div>

      {/* Line & Handle */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-gold"
        style={{ left: `${sliderPos}%`, transform: 'translateX(-50%)' }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-primary border border-gold rounded-full flex items-center justify-center shadow-md">
          <svg className="w-3.5 h-3.5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l-3 3 3 3m8-6l3 3-3 3" />
          </svg>
        </div>
      </div>
    </div>
  );
}

const CASES = [
  {
    id: 'case-201',
    category: 'cosmetic',
    title: 'Porcelain Veneers - Shade & Diastema Correction',
    patient: 'Female, Age 32',
    treatment: '10 Feldspathic Porcelain Veneers (Upper Arch)',
    duration: '2 appointments, 14 days total',
    description: 'Patient requested closing a 2mm gap (diastema) and correcting severe intrinsic tetracycline staining. We custom-sculpted veneers maintaining teeth transparency for a lifelike finish.',
    before: '/smile_before.png',
    after: '/smile_after.png'
  },
  {
    id: 'case-304',
    category: 'implant',
    title: 'Guided Implant - Single Tooth Restoration',
    patient: 'Male, Age 45',
    treatment: 'Guided Titanium Implant + Custom Zirconium Crown',
    duration: '3 months bone integration, 2 surgical appts',
    description: 'Replacement of a fractured upper premolar. We used 3D CBCT bone mapping to place a micro-post using a custom printed acrylic guide template. Recovery swelling was minimal.',
    before: '/implant_before.png',
    after: '/implant_after.png'
  },
  {
    id: 'case-412',
    category: 'cosmetic',
    title: 'Full Smile Makeover - Veneers & Alignment',
    patient: 'Female, Age 28',
    treatment: '8 Premium E-Max Veneers (Upper) + Laser Contouring',
    duration: '3 appointments, 21 days total',
    description: 'Correction of microdontia (undersized teeth) and uneven gum borders. We utilized dental lasers to contour the gumline prior to fabricating micro-thin veneers.',
    before: '/makeover_before.png',
    after: '/makeover_after.png'
  },
  {
    id: 'case-108',
    category: 'alignment',
    title: 'Executive Invisalign Orthodontics',
    patient: 'Male, Age 38',
    treatment: 'Invisalign Clear Aligners (Moderate Case)',
    duration: '9 months active alignment progression',
    description: 'Correction of severe lower crowding and minor overjet. Treatment coordinated digitally using weekly tray adjustments. Completed with zero modifications to dental structure.',
    before: '/alignment_before.png',
    after: '/alignment_after.png'
  }
];

export default function GalleryPage() {
  const [filter, setFilter] = useState<'all' | 'cosmetic' | 'implant' | 'alignment'>('all');

  const filteredCases = CASES.filter(c => {
    if (filter === 'all') return true;
    return c.category === filter;
  });

  return (
    <div className="bg-travertine min-h-screen py-16 px-6 md:px-12 selection:bg-gold/30">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-xs font-semibold tracking-wider text-gold uppercase">Smile Archive</span>
          <h1 className="text-4xl md:text-5xl font-serif text-primary font-medium">The Gallery of Transformations</h1>
          <div className="w-12 h-0.5 bg-gold/40 mx-auto mt-4" />
          <p className="text-sm text-obsidian/60 mt-4 leading-relaxed">
            Real clinical case outcomes of cosmetic veneers, reconstructive implants, and orthodontic alignment therapies performed by our team.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex justify-center flex-wrap gap-2 text-xs">
          <div className="flex bg-white border border-gold/15 p-1 rounded-full shadow-md">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-full font-bold uppercase tracking-wider transition-all cursor-pointer ${filter === 'all' ? 'bg-primary text-gold' : 'text-obsidian/60 hover:text-primary'}`}
            >
              All Cases
            </button>
            <button
              onClick={() => setFilter('cosmetic')}
              className={`px-4 py-2 rounded-full font-bold uppercase tracking-wider transition-all cursor-pointer ${filter === 'cosmetic' ? 'bg-primary text-gold' : 'text-obsidian/60 hover:text-primary'}`}
            >
              Veneers
            </button>
            <button
              onClick={() => setFilter('implant')}
              className={`px-4 py-2 rounded-full font-bold uppercase tracking-wider transition-all cursor-pointer ${filter === 'implant' ? 'bg-primary text-gold' : 'text-obsidian/60 hover:text-primary'}`}
            >
              Implants
            </button>
            <button
              onClick={() => setFilter('alignment')}
              className={`px-4 py-2 rounded-full font-bold uppercase tracking-wider transition-all cursor-pointer ${filter === 'alignment' ? 'bg-primary text-gold' : 'text-obsidian/60 hover:text-primary'}`}
            >
              Invisalign
            </button>
          </div>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
          {filteredCases.map(c => (
            <motion.div
              layout
              key={c.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="bg-white border border-gold/15 rounded-3xl p-6 shadow-xl flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Before/After slider element */}
                <CompactSlider beforeSrc={c.before} afterSrc={c.after} />

                <div>
                  <span className="text-[9px] font-bold text-gold uppercase tracking-wider block">Case Portfolio</span>
                  <h2 className="text-lg font-serif text-primary mt-1 font-semibold">{c.title}</h2>
                  <div className="text-[10px] text-obsidian/45 uppercase tracking-wide mt-0.5">
                    Patient Details: {c.patient} | Timeline: {c.duration}
                  </div>
                </div>

                <p className="text-xs text-obsidian/75 leading-relaxed">
                  {c.description}
                </p>

                <div className="p-3 bg-travertine/40 border border-gold/10 rounded-xl text-xs space-y-1">
                  <div>
                    <span className="font-semibold text-primary">Treatment Plan:</span> {c.treatment}
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-gold/10 mt-6 flex justify-between items-center text-xs">
                <span className="text-[10px] uppercase font-bold tracking-wider text-gold bg-gold/10 px-2 py-0.5 rounded">
                  {c.category}
                </span>
                <Link
                  href="/"
                  className="flex items-center gap-1 text-primary hover:text-gold transition-colors font-bold uppercase tracking-wider text-[10px]"
                >
                  Consult on this case <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}
