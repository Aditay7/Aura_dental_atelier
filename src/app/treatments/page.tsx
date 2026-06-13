'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, ShieldCheck, Heart, Award, Eye } from 'lucide-react';
import Link from 'next/link';

const CORE_SERVICES = [
  {
    href: '/treatments/cosmetic',
    title: 'Micro-Aesthetic Cosmetic Veneers',
    tag: 'Signature Aesthetic Service',
    description: 'We construct handcrafted porcelain restorations custom-guided to your facial skeletal geometry. Achieve natural luminescence, perfect alignment, and lifetime durability.',
    bullets: ['Facially-Guided Smile Design', 'Conservative 0.3mm Prep options', 'Signature premium Swiss ceramics']
  },
  {
    href: '/treatments/implants',
    title: 'Guided Dental Implantology',
    tag: 'Advanced Reconstructive Service',
    description: 'Permanent, structural replacement of missing teeth using biocompatible titanium and porcelain crowns. We use 3D guided diagnostic navigation for absolute accuracy and zero pain.',
    bullets: ['3D Computer-Guided Placement', 'Guided Bone Regeneration', 'Full-Arch Rehabilitation (All-on-4)']
  },
  {
    href: '/technology',
    title: 'Executive Clean & Orthodontics',
    tag: 'Prevention & Wellness Suite',
    description: 'Comprehensive oral diagnostic scan, mineral polishing, and advanced alignment therapies. Keep your alignment and enamel in peak health.',
    bullets: ['Executive diagnostic dental scan', 'Invisalign Clear Orthodontics', 'Painless dental laser care']
  }
];

export default function TreatmentsPage() {
  return (
    <div className="bg-travertine min-h-screen py-16 px-6 md:px-12 selection:bg-gold/30">
      <div className="max-w-5xl mx-auto space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-xs font-semibold tracking-wider text-gold uppercase">Services Portfolio</span>
          <h1 className="text-4xl md:text-5xl font-serif text-primary font-medium">Bespoke Restorations & Dental Therapies</h1>
          <div className="w-12 h-0.5 bg-gold/40 mx-auto mt-4" />
          <p className="text-sm text-obsidian/60 mt-4 leading-relaxed">
            Every clinical procedure at Aura Dental Atelier is curated around biological health, micro-precision engineering, and absolute patient comfort.
          </p>
        </div>

        {/* Services Cards */}
        <div className="grid grid-cols-1 gap-8 pt-8">
          {CORE_SERVICES.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white border border-gold/15 rounded-3xl p-6 md:p-10 shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-8 hover:border-gold transition-colors group"
            >
              <div className="space-y-4 max-w-2xl">
                <div>
                  <span className="text-[10px] font-bold text-gold uppercase tracking-wider bg-gold/10 px-2 py-0.5 rounded">
                    {service.tag}
                  </span>
                  <h2 className="text-2xl font-serif text-primary mt-2 font-medium">{service.title}</h2>
                </div>
                
                <p className="text-xs md:text-sm text-obsidian/75 leading-relaxed">
                  {service.description}
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-medium text-primary">
                  {service.bullets.map(b => (
                    <li key={b} className="flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={service.href}
                className="flex items-center gap-2 bg-primary text-gold border border-gold/30 hover:bg-primary-light transition-all px-6 py-4 rounded-full text-xs font-bold uppercase tracking-wider self-start md:self-center cursor-pointer shadow-md group-hover:scale-[1.02]"
              >
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Bottom banner */}
        <div className="bg-primary text-travertine border border-gold/30 p-8 rounded-3xl text-center space-y-4">
          <h3 className="text-xl font-serif font-medium">Seeking a Custom Treatment Plan?</h3>
          <p className="text-xs text-travertine/75 max-w-lg mx-auto">
            Book an onboarding consultation. Our clinic utilizes digital scanners to map out a precise blueprint of your mouth within 15 minutes.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-gold text-primary font-bold px-6 py-3.5 rounded-full text-xs uppercase tracking-wider shadow-md hover:bg-secondary-light transition-colors"
          >
            Book Session Now <ArrowRight className="w-4.5 h-4.5" />
          </Link>
        </div>

      </div>
    </div>
  );
}
