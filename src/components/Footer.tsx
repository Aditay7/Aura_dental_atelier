'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import RoiCalculator from './RoiCalculator';

export default function Footer() {
  const pathname = usePathname();
  const [isRoiOpen, setIsRoiOpen] = useState(false);

  const isAdmin = pathname?.startsWith('/admin');
  if (isAdmin) return null;

  return (
    <>
      <footer className="bg-primary text-travertine border-t border-gold/20 pt-16 pb-8 px-6 mt-auto">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          <div className="space-y-4">
            <span className="font-serif text-lg font-medium tracking-widest text-gold">
              AURA DENTAL
            </span>
            <p className="text-xs text-travertine/60 leading-relaxed">
              Bespoke restorative, cosmetic, and general dental atelier located in Manhattan, New York. Redefining oral health through artistry and comfort.
            </p>
            <div className="flex items-center gap-1 text-[10px] text-gold font-bold">
              <span>★ 5.0 Rating</span>
              <span className="text-travertine/40">|</span>
              <span>Central Park NYC</span>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold text-gold uppercase tracking-wider">Treatments</h4>
            <ul className="text-xs text-travertine/75 space-y-2">
              <li><Link href="/treatments/cosmetic" className="hover:text-gold transition-colors">Porcelain Veneers</Link></li>
              <li><Link href="/treatments/implants" className="hover:text-gold transition-colors">Dental Implants</Link></li>
              <li><Link href="/treatments" className="hover:text-gold transition-colors">Invisalign Orthodontics</Link></li>
              <li><Link href="/technology" className="hover:text-gold transition-colors">Sedation Concierge</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold text-gold uppercase tracking-wider">Practice Contact</h4>
            <p className="text-xs text-travertine/75 leading-relaxed">
              720 Central Park West<br />
              Suite 4A, New York, NY 10023<br />
              <span className="text-gold font-medium block mt-2">concierge@auradental.com</span>
              <span className="text-gold font-medium block">(212) 555-8910</span>
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-bold text-gold uppercase tracking-wider">B2B Demo Dashboard</h4>
            <p className="text-xs text-travertine/60 leading-relaxed">
              Dentists: test the smart booking flow, then check the incoming patient files in the administrative pipeline.
            </p>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-gold border border-gold/30 hover:bg-gold hover:text-primary transition-all px-4 py-2 rounded-full uppercase tracking-wider"
            >
              Enter Patient CRM <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

        </div>

        <div className="max-w-7xl mx-auto pt-8 border-t border-travertine/10 flex flex-col md:flex-row items-center justify-between text-[11px] text-travertine/40 gap-4">
          <div>
            © {new Date().getFullYear()} Aura Dental Atelier. Fictional B2B Demonstration Website.
          </div>
          <div className="flex gap-6">
            <button onClick={() => setIsRoiOpen(true)} className="hover:text-gold transition-colors cursor-pointer">B2B ROI panel</button>
            <Link href="/admin" className="hover:text-gold transition-colors">Mock CRM Admin</Link>
            <span>ADA Accessible Compliant</span>
          </div>
        </div>
      </footer>

      {/* --- ROI ESTIMATOR PANEL --- */}
      <AnimatePresence>
        {isRoiOpen && (
          <RoiCalculator isOpen={isRoiOpen} onClose={() => setIsRoiOpen(false)} />
        )}
      </AnimatePresence>
    </>
  );
}
