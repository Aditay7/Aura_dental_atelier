'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Calendar, ShieldCheck, Award, Star, ArrowRight } from 'lucide-react';
import Link from 'next/link';

import SmileSlider from '../components/SmileSlider';
import BookingWizard from '../components/BookingWizard';
import RoiCalculator from '../components/RoiCalculator';

export default function HomePage() {
  const [isRoiOpen, setIsRoiOpen] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  // Smooth scroll helper
  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-travertine text-obsidian flex flex-col selection:bg-gold/30">
      
      {/* --- HERO SECTION --- */}
      <section className="relative flex-grow flex flex-col justify-center items-center text-center px-6 pt-16 pb-24 max-w-5xl mx-auto z-10">
        
        {/* Decorative Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-gold/30 bg-white/40 backdrop-blur-sm mb-6 text-xs font-semibold tracking-wider text-gold uppercase"
        >
          <Sparkles className="w-3.5 h-3.5 text-gold animate-pulse" />
          Central Park Concierge Practice
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-serif text-primary font-medium tracking-tight leading-[1.1]"
        >
          Where Dental Artistry <br />
          <span className="gold-text-gradient font-light italic">Meets Master Science</span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-sm md:text-base lg:text-lg text-obsidian/75 max-w-2xl mt-6 leading-relaxed"
        >
          We create flawless smiles through highly customized porcelain restorations and advanced non-invasive diagnostics. Indulge in an atmosphere designed entirely around bespoke patient comfort and trust.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4 mt-10 w-full sm:w-auto"
        >
          <button
            onClick={() => setIsBookingModalOpen(true)}
            className="w-full sm:w-auto bg-primary text-gold border border-gold/30 px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-primary-light transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
          >
            Schedule Consultation <Calendar className="w-4 h-4 text-gold" />
          </button>
          <button
            onClick={() => setIsRoiOpen(true)}
            className="w-full sm:w-auto bg-white/50 backdrop-blur-sm border border-gold/20 px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest text-primary hover:border-gold transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            Calculate ROI Growth <ArrowRight className="w-4 h-4 text-gold" />
          </button>
        </motion.div>

        {/* Trust Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-3 gap-4 md:gap-12 mt-16 border-t border-gold/15 pt-8 w-full max-w-3xl"
        >
          <div className="text-center">
            <div className="flex justify-center text-gold mb-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
            </div>
            <div className="text-xs font-bold text-primary uppercase tracking-wide">5.0 Star Rated</div>
            <div className="text-[10px] text-obsidian/50 mt-0.5">300+ Verified Patient Reviews</div>
          </div>
          <div className="text-center border-x border-gold/15 px-2">
            <div className="text-sm md:text-base font-serif font-bold text-primary">3D Scan Tech</div>
            <div className="text-xs font-bold text-primary uppercase tracking-wide mt-1">100% Pain-Free Scan</div>
            <div className="text-[10px] text-obsidian/50 mt-0.5">Zero messy dental molds</div>
          </div>
          <div className="text-center">
            <div className="text-sm md:text-base font-serif font-bold text-primary">VIP Care Suite</div>
            <div className="text-xs font-bold text-primary uppercase tracking-wide mt-1">Concierge Amenities</div>
            <div className="text-[10px] text-obsidian/50 mt-0.5">Sedation, noise-canceling audio</div>
          </div>
        </motion.div>

      </section>

      {/* --- EXPERIENCE PILLARS SECTION --- */}
      <section id="experience" className="bg-white py-24 border-y border-gold/10">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <span className="text-xs font-semibold tracking-wider text-gold uppercase">The Atelier Standard</span>
            <h2 className="text-3xl md:text-4xl font-serif text-primary mt-2 font-medium">Bespoke Services Engineered for Trust</h2>
            <p className="text-sm text-obsidian/60 mt-3">
              We focus on premium patient care, leveraging medical technology to deliver flawless results and absolute comfort.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Pillar 1 */}
            <div className="p-8 rounded-3xl border border-gold/15 bg-travertine/20 hover:border-gold transition-all duration-350 flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-primary/5 border border-gold/25 flex items-center justify-center text-gold mb-6 group-hover:scale-105 transition-transform">
                  <Award className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-serif text-primary font-medium">Micro-Aesthetic Veneers</h3>
                <p className="text-xs text-obsidian/65 mt-3 leading-relaxed">
                  Hand-sculpted, hyper-thin porcelain restorations curated to match your facial skeletal profile and natural coloration. Experience permanent brightness and flawless symmetry.
                </p>
              </div>
              <Link href="/treatments/cosmetic" className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold mt-8 group-hover:text-primary transition-colors cursor-pointer">
                Explore Veneers <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Pillar 2 */}
            <div className="p-8 rounded-3xl border border-gold/15 bg-travertine/20 hover:border-gold transition-all duration-350 flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-primary/5 border border-gold/25 flex items-center justify-center text-gold mb-6 group-hover:scale-105 transition-transform">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-serif text-primary font-medium">Advanced 3D Diagnostics</h3>
                <p className="text-xs text-obsidian/65 mt-3 leading-relaxed">
                  Say goodbye to standard messy gels. We utilize low-radiation CBCT scanning and high-definition intraoral scanners to map out your structural dentition instantly.
                </p>
              </div>
              <Link href="/technology" className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold mt-8 group-hover:text-primary transition-colors cursor-pointer">
                View Technology <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Pillar 3 */}
            <div className="p-8 rounded-3xl border border-gold/15 bg-travertine/20 hover:border-gold transition-all duration-350 flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-primary/5 border border-gold/25 flex items-center justify-center text-gold mb-6 group-hover:scale-105 transition-transform">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-serif text-primary font-medium">Executive Sedation Suite</h3>
                <p className="text-xs text-obsidian/65 mt-3 leading-relaxed">
                  Tailored around dental anxiety, our luxury suites provide warm blankets, aromatherapy, noise-canceling headphones, and custom sedation regimens to ensure a peaceful visit.
                </p>
              </div>
              <Link href="/technology" className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold mt-8 group-hover:text-primary transition-colors cursor-pointer">
                Comfort Amenities <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

          </div>

        </div>
      </section>

      {/* --- TRANSFORMATION SLIDER SECTION --- */}
      <section id="transformation" className="py-24 max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-semibold tracking-wider text-gold uppercase">Artistry in Practice</span>
            <h2 className="text-4xl font-serif text-primary font-medium leading-tight">Crafting Permanent, Natural Radiance</h2>
            <p className="text-sm text-obsidian/75 leading-relaxed">
              Every porcelain veneer is custom-milled to preserve healthy tooth structure while creating optimal alignment, occlusion, and cosmetic brilliance. We design smiles that look naturally spectacular, never artificial.
            </p>
            
            <div className="space-y-4 pt-4 border-t border-gold/15 text-xs">
              <div className="flex gap-3">
                <div className="w-5 h-5 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center text-gold font-bold">1</div>
                <div>
                  <span className="font-semibold text-primary block">Bespoke Facially-Guided Blueprint</span>
                  <span className="text-obsidian/60 mt-1 block">We analyze facial symmetry, lip lines, and jaw movement before sculpting.</span>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-5 h-5 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center text-gold font-bold">2</div>
                <div>
                  <span className="font-semibold text-primary block">Micro-Thin Preservation Prep</span>
                  <span className="text-obsidian/60 mt-1 block">Conservative tooth preparation preserving up to 95% of healthy enamel.</span>
                </div>
              </div>
            </div>
            
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 bg-primary text-gold border border-gold/30 px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-primary-light transition-colors"
            >
              Browse Case Gallery <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:col-span-7 bg-white p-6 md:p-8 rounded-3xl border border-gold/15 shadow-xl">
            <SmileSlider />
          </div>
        </div>
      </section>

      {/* --- INLINE CONVERSION BOOKING SECTION --- */}
      <section id="booking" className="py-24 bg-white border-t border-gold/10 w-full">
        <div className="max-w-4xl mx-auto px-6 flex flex-col items-center">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold tracking-wider text-gold uppercase font-semibold">Concierge Service</span>
            <h2 className="text-3xl md:text-4xl font-serif text-primary mt-2 font-medium">Reserve Your Appointment</h2>
            <p className="text-sm text-obsidian/60 mt-3 max-w-lg mx-auto">
              Select your services, specify insurance credentials, and book a dedicated time. Our clinic concierge will contact you immediately.
            </p>
          </div>
          
          <BookingWizard />
        </div>
      </section>

      {/* --- ROI ESTIMATOR PANEL --- */}
      <AnimatePresence>
        {isRoiOpen && (
          <RoiCalculator isOpen={isRoiOpen} onClose={() => setIsRoiOpen(false)} />
        )}
      </AnimatePresence>

      {/* --- BOOKING MODAL --- */}
      <AnimatePresence>
        {isBookingModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsBookingModalOpen(false)}
              className="absolute inset-0 bg-obsidian/45 backdrop-blur-sm"
            />
            {/* Wizard Modal */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative z-10 w-full max-w-2xl"
            >
              <BookingWizard onClose={() => setIsBookingModalOpen(false)} />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
