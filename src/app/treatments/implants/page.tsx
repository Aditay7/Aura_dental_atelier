'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Calendar, Activity, CheckCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const IMPLANT_STAGES = [
  {
    phase: 'Phase 1',
    title: '3D CBCT Scan & Virtual Map',
    desc: 'We capture a three-dimensional bone map of your jaw using low-radiation CBCT technology, analyzing nerve paths and bone density to program the implant path beforehand.'
  },
  {
    phase: 'Phase 2',
    title: 'Surgical Guide Printing',
    desc: 'We print a custom biocompatible acrylic template of your mouth. During placement, this guide locks in the exact angle, depth, and placement vector down to a micron.'
  },
  {
    phase: 'Phase 3',
    title: 'Painless Guided Insertion',
    desc: 'Using the guide, the medical post is placed in less than 30 minutes. Guided surgery preserves up to 50% more native tissue compared to standard hand-placed surgery.'
  },
  {
    phase: 'Phase 4',
    title: 'Zirconium Crown Loading',
    desc: 'After integration with the bone, a custom-designed zirconium crown is locked to the post, matching the color and bite alignment of your natural teeth.'
  }
];

export default function ImplantsPage() {
  return (
    <div className="bg-travertine min-h-screen py-16 px-6 md:px-12 selection:bg-gold/30">
      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* Title */}
        <div className="space-y-4 max-w-3xl">
          <span className="text-xs font-semibold tracking-wider text-gold uppercase">Reconstructive Dentistry</span>
          <h1 className="text-4xl md:text-5xl font-serif text-primary font-medium">Computer-Guided Dental Implants</h1>
          <p className="text-sm md:text-base text-obsidian/75 leading-relaxed max-w-2xl">
            The modern standard for tooth replacement. We utilize 3D dental navigation mapping to place biocompatible, permanent implants with minimal discomfort and accelerated recovery.
          </p>
        </div>

        {/* Info Grid (Technology & Care) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
          <div className="bg-white border border-gold/15 p-8 rounded-3xl space-y-4">
            <span className="text-[10px] font-bold text-gold uppercase tracking-wider block">Clinical Safety</span>
            <h2 className="text-xl font-serif text-primary font-medium">Why Computer-Guided Surgery Matters</h2>
            <p className="text-xs text-obsidian/70 leading-relaxed">
              Standard dental implant surgery relies on the clinician’s freehand estimation. At Aura Dental Atelier, we utilize computer-guided templates that eliminate surgical guesswork. This ensures implants are placed in areas with optimal bone density, raising our clinical success rates to over 99% while drastically cutting down on swelling and healing times.
            </p>
            <div className="pt-4 border-t border-gold/10 flex items-center gap-4 text-xs font-semibold text-primary">
              <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-gold" /> Minimally Invasive</span>
              <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-gold" /> 99.2% Success Rate</span>
            </div>
          </div>

          <div className="bg-white border border-gold/15 p-8 rounded-3xl space-y-4">
            <span className="text-[10px] font-bold text-gold uppercase tracking-wider block">FAQs</span>
            <h2 className="text-xl font-serif text-primary font-medium">What to Expect During Care</h2>
            <div className="space-y-3 text-xs">
              <div>
                <strong className="text-primary block">Is the procedure painful?</strong>
                <span className="text-obsidian/60 mt-0.5 block">With local anesthesia and optional IV sedation, most patients report feeling only mild vibration. Post-surgery pain is typically manageable with basic over-the-counter anti-inflammatories.</span>
              </div>
              <div>
                <strong className="text-primary block">How long does recovery take?</strong>
                <span className="text-obsidian/60 mt-0.5 block">Because of guided precision, soft tissue heals within 3-5 days. The bone integration process takes between 2 to 4 months before mounting the permanent tooth crown.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Treatment Pathway Timeline */}
        <div className="space-y-8 pt-8">
          <div className="text-center max-w-lg mx-auto">
            <span className="text-xs font-semibold tracking-wider text-gold uppercase">Clinical Protocol</span>
            <h2 className="text-3xl font-serif text-primary font-medium mt-1">The Guided Implant Process</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {IMPLANT_STAGES.map((s, idx) => (
              <div key={s.phase} className="bg-white border border-gold/10 p-6 rounded-2xl relative">
                <span className="text-xs font-bold text-gold font-serif block mb-2">{s.phase}</span>
                <h3 className="text-base font-serif text-primary font-medium mb-2">{s.title}</h3>
                <p className="text-[11px] text-obsidian/60 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to action */}
        <div className="text-center space-y-4 pt-4">
          <h3 className="text-2xl font-serif text-primary font-medium">Looking to restore structural strength and comfort?</h3>
          <p className="text-xs text-obsidian/60 max-w-md mx-auto">
            Review implant spacing, bone density, and custom crowns during an executive 3D consultation.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-primary text-gold border border-gold/30 px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-primary-light transition-colors"
          >
            Schedule Implant Consultation <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </div>
  );
}
