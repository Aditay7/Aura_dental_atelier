'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Zap, VolumeX, Eye } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const TECH_PILLARS = [
  {
    icon: Zap,
    img: '/tech_cbct.png',
    title: '3D CBCT Cone-Beam Imaging',
    desc: 'Provides instant, high-definition three-dimensional scans of your entire oral skeletal architecture. We analyze bone volume, density, and nerve positions down to a fraction of a millimeter using 90% less radiation than standard CT scanners.'
  },
  {
    icon: Eye,
    img: '/tech_intraoral.png',
    title: 'High-Definition Intraoral Scanning',
    desc: 'Eradicates the need for cold, gag-inducing physical impression molds. Our hand-held scanners capture a precise digital replica of your teeth in under 60 seconds, displaying instant smile contours on-screen.'
  },
  {
    icon: VolumeX,
    img: '/tech_laser.png',
    title: 'WaterLase® Precision Dental Lasers',
    desc: 'Replaces noisy drills for many decay removals and gum contouring treatments. By combining laser light energy with water, it treats teeth without heat, friction, or vibration, often eliminating the need for injections.'
  }
];

const COMFORT_AMENITIES = [
  {
    category: 'Anxiety Reductions',
    title: 'Advanced Sedation Suites',
    desc: 'Select from Nitrous Oxide (laughing gas), oral conscious sedation, or full IV sleep sedation. Every advanced sedation session is coordinated with licensed anesthesiologists for absolute safety.'
  },
  {
    category: 'Sensory Comfort',
    title: 'Audiological Shielding',
    desc: 'Block clinical sounds using Bose noise-canceling headphones. Stream custom music, audiobooks, or watch Netflix on ceiling-mounted flat screens during treatment.'
  },
  {
    category: 'Spa Comforts',
    title: 'Atelier Refresh Suite',
    desc: 'Relax in heated massage chairs, warm up with lavender-scented steam towels post-treatment, and choose from our premium herbal tea and espresso bar.'
  }
];

export default function TechnologyPage() {
  return (
    <div className="bg-travertine min-h-screen py-16 px-6 md:px-12 selection:bg-gold/30">
      <div className="max-w-6xl mx-auto space-y-20">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-xs font-semibold tracking-wider text-gold uppercase">Clinical Innovation</span>
          <h1 className="text-4xl md:text-5xl font-serif text-primary font-medium">Leading-Edge Diagnostics & Bespoke Comfort</h1>
          <div className="w-12 h-0.5 bg-gold/40 mx-auto mt-4" />
          <p className="text-sm text-obsidian/60 mt-4 leading-relaxed">
            By combining advanced diagnostic medical technology with the sensory comforts of a luxury spa, we eliminate dental anxiety and ensure micro-precise clinical outcomes.
          </p>
        </div>

        {/* Technology Machinery Section */}
        <div className="space-y-10">
          <div className="text-center md:text-left">
            <span className="text-xs font-semibold tracking-wider text-gold uppercase">Diagnostics</span>
            <h2 className="text-2xl md:text-3xl font-serif text-primary font-medium mt-1">State-of-the-Art Clinical Tech</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TECH_PILLARS.map((tech, idx) => (
              <motion.div
                key={tech.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white border border-gold/15 rounded-3xl overflow-hidden shadow-xl hover:border-gold transition-colors flex flex-col"
              >
                {/* Tech Image */}
                <div className="relative w-full aspect-video border-b border-gold/10">
                  <Image
                    src={tech.img}
                    alt={tech.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>

                <div className="p-6 flex flex-col justify-between flex-grow space-y-4">
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/5 border border-gold/25 flex items-center justify-center text-gold">
                      <tech.icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-serif text-primary font-medium">{tech.title}</h3>
                    <p className="text-xs text-obsidian/65 leading-relaxed">{tech.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Comfort Concierge Menu Section */}
        <div className="pt-16 border-t border-gold/15 space-y-10">
          <div className="text-center md:text-left">
            <span className="text-xs font-semibold tracking-wider text-gold uppercase">Concierge Menu</span>
            <h2 className="text-2xl md:text-3xl font-serif text-primary font-medium mt-1">Bespoke Comfort Offerings</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {COMFORT_AMENITIES.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white border border-gold/15 rounded-3xl p-8 shadow-xl flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] font-bold text-gold uppercase tracking-wider block mb-1">
                      {item.category}
                    </span>
                    <h3 className="text-lg font-serif text-primary font-medium">{item.title}</h3>
                  </div>
                  <p className="text-xs text-obsidian/65 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom banner */}
        <div className="bg-primary text-travertine border border-gold/30 p-8 rounded-3xl text-center space-y-4">
          <h3 className="text-xl font-serif font-medium">Experience Painless, Luxury Care Today</h3>
          <p className="text-xs text-travertine/75 max-w-lg mx-auto">
            Schedule an onboarding appointment. Tour our Central Park office and discover how advanced technology makes dentistry a peaceful experience.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-gold text-primary font-bold px-6 py-3.5 rounded-full text-xs uppercase tracking-wider shadow-md hover:bg-secondary-light transition-colors"
          >
            Request Consultation <Sparkles className="w-4 h-4 text-primary" />
          </Link>
        </div>

      </div>
    </div>
  );
}
