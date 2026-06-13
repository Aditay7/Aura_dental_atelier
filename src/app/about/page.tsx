'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Award, GraduationCap, ShieldCheck, Heart, Sparkles, Star } from 'lucide-react';
import Image from 'next/image';

const CLINICIANS = [
  {
    name: 'Dr. Alexander Sterling, DDS',
    title: 'Founder & Master of Cosmetic Dentistry',
    role: 'Aesthetic smile design, custom porcelain veneers, facially-guided restorations.',
    school: 'Harvard School of Dental Medicine (DDS)',
    residency: 'Columbia University Presbyterian Medical Center',
    fellowship: 'Fellow of the American Academy of Cosmetic Dentistry (AACD)',
    bio: 'Dr. Sterling has spent the last 15 years at the intersection of dental science and visual art. Believing that a smile should be as unique as a fingerprint, he custom-designs every veneer case to align with the patient’s facial architecture, lip symmetry, and skin tone.',
    credentials: [
      'Fellow, American Academy of Cosmetic Dentistry (AACD)',
      'Member, American Dental Association (ADA)',
      'Clinical Instructor in Aesthetic Dentistry (Post-Grad, NYU)'
    ]
  },
  {
    name: 'Dr. Evelyn Mercer, DDS, MS',
    title: 'Director of Implantology & Periodontics',
    role: 'Guided dental implants, bone regeneration, digital structural reconstructions.',
    school: 'Columbia University College of Dental Medicine',
    residency: 'NYU Langone Dental Medicine (Implantology Specialization)',
    fellowship: 'Diplomate of the International Congress of Oral Implantologists (ICOI)',
    bio: 'Dr. Mercer is a leading authority in digital, guided implant placement in the United States. She specializes in minimally-invasive, computer-guided implant restorations, helping patients regain permanent confidence and structural alignment with zero stress.',
    credentials: [
      'Diplomate, International Congress of Oral Implantologists (ICOI)',
      'Board Certified, American Board of Periodontology',
      'Published researcher in 3D CBCT bone diagnostics'
    ]
  }
];

const VALUES = [
  {
    icon: ShieldCheck,
    title: 'Bespoke Patient Autonomy',
    desc: 'We map out digital smile mockups in 3D beforehand. You review, edit, and approve your smile blueprint before we ever touch a tooth.'
  },
  {
    icon: Award,
    title: 'Bio-Compatible Materials Only',
    desc: 'We exclusively source highest-tier Swiss ceramics, state-of-the-art zirconium, and completely mercury-free materials for long-term health compatibility.'
  },
  {
    icon: Heart,
    title: 'Anxiety-Free Concierge Support',
    desc: 'From custom sedation choices to noise-canceling headphones and soothing spa amenities, we structure clinical visits to prioritize absolute mental peace.'
  }
];

export default function AboutPage() {
  return (
    <div className="bg-travertine min-h-screen py-16 px-6 md:px-12 selection:bg-gold/30">
      <div className="max-w-6xl mx-auto space-y-20">
        
        {/* Editorial Title Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-xs font-semibold tracking-wider text-gold uppercase">Master Artisans</span>
          <h1 className="text-4xl md:text-5xl font-serif text-primary font-medium">The Minds Behind Aura Dental Atelier</h1>
          <div className="w-12 h-0.5 bg-gold/40 mx-auto mt-4" />
          <p className="text-sm text-obsidian/60 mt-4 leading-relaxed">
            Our clinicians combine Ivy League dental credentials with the refined eye of custom sculptors, positioning Aura Dental Atelier at the forefront of US cosmetic dentistry.
          </p>
        </div>

        {/* Clinicians Profiles */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-8">
          {CLINICIANS.map((dr, index) => (
            <motion.div
              key={dr.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-white border border-gold/15 rounded-3xl p-8 shadow-xl flex flex-col justify-between"
            >
              <div className="space-y-6">
                <div>
                  <span className="text-[10px] font-bold text-gold uppercase tracking-wider block mb-1">Clinician Bio</span>
                  <h2 className="text-2xl font-serif text-primary font-medium">{dr.name}</h2>
                  <h3 className="text-xs text-obsidian/60 mt-1 font-semibold uppercase tracking-wider">{dr.title}</h3>
                </div>

                <div className="border-t border-gold/10 pt-4 text-sm text-obsidian/75 leading-relaxed">
                  <p>{dr.bio}</p>
                </div>

                {/* Academic credentials list */}
                <div className="space-y-3 pt-4 border-t border-gold/10">
                  <h4 className="text-xs font-bold text-primary uppercase tracking-wider">Education & Credentials</h4>
                  
                  <div className="flex gap-2.5 text-xs text-obsidian/75">
                    <GraduationCap className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-primary block">Undergraduate & Doctoral</strong>
                      <span>{dr.school}</span>
                    </div>
                  </div>

                  <div className="flex gap-2.5 text-xs text-obsidian/75">
                    <Star className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-primary block">Clinical Residency</strong>
                      <span>{dr.residency}</span>
                    </div>
                  </div>

                  <div className="flex gap-2.5 text-xs text-obsidian/75">
                    <Award className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-primary block">Board Fellowships</strong>
                      <span>{dr.fellowship}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Badges footer */}
              <div className="mt-8 pt-4 border-t border-gold/10 flex flex-wrap gap-2">
                {dr.credentials.map(c => (
                  <span key={c} className="text-[9px] font-bold text-primary bg-primary/5 border border-gold/20 px-2.5 py-1 rounded-full uppercase tracking-wider">
                    {c}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Clinical Values Section */}
        <div className="pt-16 border-t border-gold/15 space-y-12">
          <div className="text-center max-w-lg mx-auto">
            <span className="text-xs font-semibold tracking-wider text-gold uppercase">Clinical Standard</span>
            <h2 className="text-3xl font-serif text-primary font-medium mt-1">Our Philosophy of Healthcare Excellence</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {VALUES.map(val => (
              <div key={val.title} className="p-6 bg-white border border-gold/10 rounded-2xl space-y-4">
                <div className="w-10 h-10 rounded-xl bg-primary/5 border border-gold/35 flex items-center justify-center text-gold">
                  <val.icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-serif text-primary font-medium">{val.title}</h3>
                <p className="text-xs text-obsidian/65 leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
