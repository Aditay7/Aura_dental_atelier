'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Calendar, Settings, ArrowRight, Menu, X } from 'lucide-react';

import BookingWizard from './BookingWizard';
import RoiCalculator from './RoiCalculator';

export default function Navigation() {
  const pathname = usePathname();
  const [isRoiOpen, setIsRoiOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Don't show public navigation on admin routes to maintain clean layout separation
  const isAdmin = pathname?.startsWith('/admin');

  const navLinks = [
    { href: '/about', label: 'The Experience' },
    { href: '/treatments', label: 'Treatments' },
    { href: '/gallery', label: 'Smile Gallery' },
    { href: '/technology', label: 'Tech & Comfort' }
  ];

  if (isAdmin) return null;

  return (
    <>
      {/* --- B2B DEMO HEADER BAR --- */}
      <div className="bg-primary text-gold px-4 py-2 text-xs flex flex-wrap items-center justify-between gap-2 border-b border-gold/20 sticky top-0 z-40 backdrop-blur-md bg-opacity-95">
        <div className="flex items-center gap-2">
          <Settings className="w-3.5 h-3.5 animate-spin-slow text-gold-light" />
          <span><strong>B2B Pitch Demo Mode:</strong> Showcase practice acquisition metrics.</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsRoiOpen(true)}
            className="bg-gold text-primary font-bold px-3 py-1 rounded hover:bg-secondary-light transition-all cursor-pointer uppercase tracking-wider text-[10px]"
          >
            Open ROI Panel
          </button>
          <Link
            href="/admin"
            className="border border-gold/40 text-gold hover:border-gold px-3 py-1 rounded transition-all uppercase tracking-wider font-bold text-[10px]"
          >
            Visit CRM Admin (/admin)
          </Link>
        </div>
      </div>

      {/* --- PUBLIC HEADER --- */}
      <header className="w-full bg-travertine/80 backdrop-blur-md border-b border-gold/10 sticky top-[33px] z-30">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-1.5 group">
            <div className="w-8 h-8 rounded-full border border-gold flex items-center justify-center bg-primary text-gold text-sm font-serif font-bold group-hover:scale-105 transition-transform">
              A
            </div>
            <span className="font-serif text-lg md:text-xl font-medium tracking-widest text-primary">
              AURA <span className="text-gold text-xs md:text-sm font-sans font-light tracking-normal ml-0.5 uppercase">Dental Atelier</span>
            </span>
          </Link>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-semibold uppercase tracking-wider text-obsidian/75">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={`transition-colors hover:text-primary ${pathname === link.href ? 'text-primary border-b border-gold pb-0.5' : ''}`}
              >
                {link.label}
              </Link>
            ))}
            <button
              onClick={() => setIsRoiOpen(true)}
              className="text-gold hover:text-secondary-light transition-colors cursor-pointer flex items-center gap-1"
            >
              ROI Estimator <span className="text-[9px] bg-gold/10 px-1 rounded">B2B</span>
            </button>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <button
              onClick={() => setIsBookingOpen(true)}
              className="bg-primary text-gold border border-gold/30 hover:bg-primary-light transition-all px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider shadow-sm cursor-pointer"
            >
              Book Session
            </button>
          </div>

          {/* Hamburger Mobile Trigger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden w-10 h-10 rounded-full border border-gold/25 flex items-center justify-center text-primary hover:border-gold transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden fixed inset-x-0 top-[88px] bg-travertine border-b border-gold/20 shadow-2xl z-20 px-6 py-8 space-y-6 flex flex-col"
          >
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-sm font-bold uppercase tracking-wider text-primary border-b border-gold/5 pb-2 ${pathname === link.href ? 'text-gold' : ''}`}
              >
                {link.label}
              </Link>
            ))}
            <button
              onClick={() => { setIsMobileMenuOpen(false); setIsRoiOpen(true); }}
              className="text-left text-sm font-bold uppercase tracking-wider text-gold border-b border-gold/5 pb-2 cursor-pointer"
            >
              ROI Estimator (B2B Demo)
            </button>
            <button
              onClick={() => { setIsMobileMenuOpen(false); setIsBookingOpen(true); }}
              className="w-full bg-primary text-gold border border-gold/30 py-4 rounded-full text-xs font-bold uppercase tracking-widest text-center shadow-lg"
            >
              Book Session
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- ROI ESTIMATOR PANEL --- */}
      <AnimatePresence>
        {isRoiOpen && (
          <RoiCalculator isOpen={isRoiOpen} onClose={() => setIsRoiOpen(false)} />
        )}
      </AnimatePresence>

      {/* --- BOOKING MODAL --- */}
      <AnimatePresence>
        {isBookingOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsBookingOpen(false)}
              className="absolute inset-0 bg-obsidian/45 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative z-10 w-full max-w-2xl"
            >
              <BookingWizard onClose={() => setIsBookingOpen(false)} />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
