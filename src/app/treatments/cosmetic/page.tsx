'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Calendar, DollarSign, Clock, HelpCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function CosmeticPage() {
  const [totalCost, setTotalCost] = useState(15000); // Treatment Cost (default $15k)
  const [downPayment, setDownPayment] = useState(3000); // Default down payment

  // Financing calculation (e.g. 7.9% APR for 24mo or 36mo, or interest-free 12mo)
  const calculatePayment = (months: number, apr: number) => {
    const principal = Math.max(0, totalCost - downPayment);
    if (principal === 0) return 0;
    
    if (apr === 0) {
      return principal / months;
    }
    
    const monthlyRate = (apr / 100) / 12;
    return (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(val);
  };

  const steps = [
    { num: '01', title: 'Facial-Guided Mockup', desc: 'We take 3D digital scans to construct a trial wax smile. You test the shapes and colors in your mouth before any preparation.' },
    { num: '02', title: 'Micro-Preparation', desc: 'We prepare the teeth under 10x clinical magnification, removing only 0.3mm of enamel (less than a fingernail width).' },
    { num: '03', title: 'Atelier Fabrication', desc: 'Our dental ceramists sculpt and bake your veneers block by block, creating natural translucency and micro-textures.' },
    { num: '04', title: 'Secure Adhesion', desc: 'The porcelain is chemically bonded using biological resins, creating a cohesive bond that behaves exactly like native enamel.' }
  ];

  return (
    <div className="bg-travertine min-h-screen py-16 px-6 md:px-12 selection:bg-gold/30">
      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* Title */}
        <div className="space-y-4 max-w-3xl">
          <span className="text-xs font-semibold tracking-wider text-gold uppercase">Aesthetic Dentistry</span>
          <h1 className="text-4xl md:text-5xl font-serif text-primary font-medium">Micro-Aesthetic Porcelain Veneers</h1>
          <p className="text-sm md:text-base text-obsidian/75 leading-relaxed max-w-2xl">
            A permanent solution to discoloration, chips, minor gaps, and structural alignment issues. Every veneer is hand-layered to replicate natural tooth anatomy and provide a lifetime of brightness.
          </p>
        </div>

        {/* Info Grid (Porcelain vs. Composite) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
          <div className="bg-white border border-gold/15 p-8 rounded-3xl space-y-4">
            <span className="text-[10px] font-bold text-gold uppercase tracking-wider block">Clinical Comparison</span>
            <h2 className="text-xl font-serif text-primary font-medium">Why Porcelain Beats Composite</h2>
            <p className="text-xs text-obsidian/70 leading-relaxed">
              Unlike composite bonding, premium porcelain is highly stain-resistant, retains its glossy surface for 15+ years, and reflects light identically to natural enamel. We utilize Feldspathic and Lithium Disilicate (E-Max) ceramics to ensure maximum structural strength.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gold/10 text-xs">
              <div>
                <span className="font-semibold text-primary block">Porcelain Veneers</span>
                <span className="text-obsidian/60 block mt-1">15 - 20 Year Longevity</span>
                <span className="text-obsidian/60 block">Stain Proof & High Gloss</span>
              </div>
              <div>
                <span className="font-semibold text-primary block">Composite Bonding</span>
                <span className="text-obsidian/60 block mt-1">3 - 5 Year Longevity</span>
                <span className="text-obsidian/60 block">Porous, subject to discoloration</span>
              </div>
            </div>
          </div>

          {/* PROCESS TIMELINE */}
          <div className="space-y-4 bg-white border border-gold/15 p-8 rounded-3xl">
            <span className="text-[10px] font-bold text-gold uppercase tracking-wider block">Treatment Pathway</span>
            <h2 className="text-xl font-serif text-primary font-medium">The Veneer Protocol</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              {steps.map(s => (
                <div key={s.num} className="space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-primary">
                    <span className="text-gold font-serif text-sm">{s.num}</span>
                    <span>{s.title}</span>
                  </div>
                  <p className="text-obsidian/60 leading-relaxed text-[11px]">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* --- INTERACTIVE FINANCING CALCULATOR --- */}
        <div className="bg-primary text-travertine border border-gold/30 p-8 md:p-12 rounded-3xl shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Calculator Inputs */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="text-xs font-semibold tracking-wider text-gold uppercase">Financing Care</span>
                <h3 className="text-3xl font-serif mt-1 font-medium text-white">Treatment Cost Estimator</h3>
                <p className="text-xs text-travertine/75 mt-2 max-w-md">
                  Veneers are a highly customized cosmetic investment. Estimate monthly payment options via major healthcare providers (Cherry, CareCredit).
                </p>
              </div>

              {/* Cost slider */}
              <div className="space-y-2 bg-primary-dark p-4 rounded-xl border border-gold/10">
                <div className="flex justify-between text-xs font-semibold uppercase">
                  <span>Treatment Total Cost</span>
                  <span className="text-gold">{formatCurrency(totalCost)}</span>
                </div>
                <input
                  type="range"
                  min="5000"
                  max="40000"
                  step="1000"
                  value={totalCost}
                  onChange={(e) => setTotalCost(Number(e.target.value))}
                  className="w-full h-1 bg-gold/20 rounded-lg appearance-none cursor-pointer accent-gold"
                />
                <div className="flex justify-between text-[10px] text-travertine/50 italic mt-1">
                  <span>$5,000 (2 Veneers)</span>
                  <span>$15,000 (Average case)</span>
                  <span>$40,000 (Full restoration)</span>
                </div>
              </div>

              {/* Downpayment slider */}
              <div className="space-y-2 bg-primary-dark p-4 rounded-xl border border-gold/10">
                <div className="flex justify-between text-xs font-semibold uppercase">
                  <span>Down Payment</span>
                  <span className="text-gold">{formatCurrency(downPayment)}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max={totalCost}
                  step="500"
                  value={downPayment}
                  onChange={(e) => setDownPayment(Math.min(totalCost, Number(e.target.value)))}
                  className="w-full h-1 bg-gold/20 rounded-lg appearance-none cursor-pointer accent-gold"
                />
              </div>
            </div>

            {/* Calculator Outputs */}
            <div className="lg:col-span-6 space-y-4">
              <h4 className="text-xs font-bold text-gold uppercase tracking-wider text-center lg:text-left">Monthly Financing Estimates</h4>

              <div className="grid grid-cols-2 gap-4">
                
                {/* 12mo 0% Interest */}
                <div className="bg-primary-dark border border-gold/20 p-4 rounded-2xl">
                  <div className="text-[10px] text-gold uppercase font-bold tracking-wide">12 Months (0% APR)</div>
                  <div className="text-xl font-serif text-white font-bold mt-2">
                    {formatCurrency(calculatePayment(12, 0))}/mo
                  </div>
                  <span className="text-[9px] text-travertine/40 block mt-1">Interest-free plan</span>
                </div>

                {/* 24mo Low APR */}
                <div className="bg-primary-dark border border-gold/20 p-4 rounded-2xl">
                  <div className="text-[10px] text-gold uppercase font-bold tracking-wide">24 Months (7.9% APR)</div>
                  <div className="text-xl font-serif text-white font-bold mt-2">
                    {formatCurrency(calculatePayment(24, 7.9))}/mo
                  </div>
                  <span className="text-[9px] text-travertine/40 block mt-1">Guided cosmetic rate</span>
                </div>

                {/* 36mo Low APR */}
                <div className="bg-primary-dark border border-gold/20 p-4 rounded-2xl">
                  <div className="text-[10px] text-gold uppercase font-bold tracking-wide">36 Months (7.9% APR)</div>
                  <div className="text-xl font-serif text-white font-bold mt-2">
                    {formatCurrency(calculatePayment(36, 7.9))}/mo
                  </div>
                  <span className="text-[9px] text-travertine/40 block mt-1">Flexible budget rate</span>
                </div>

                {/* 60mo Standard */}
                <div className="bg-primary-dark border-2 border-gold p-4 rounded-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 bg-gold text-primary font-bold text-[8px] uppercase tracking-widest px-2 py-0.5 rounded-bl-lg">
                    Extended
                  </div>
                  <div className="text-[10px] text-gold uppercase font-bold tracking-wide">60 Months (9.9% APR)</div>
                  <div className="text-xl font-serif text-white font-bold mt-2">
                    {formatCurrency(calculatePayment(60, 9.9))}/mo
                  </div>
                  <span className="text-[9px] text-travertine/40 block mt-1">Minimum monthly payment</span>
                </div>

              </div>

              <div className="text-[10px] text-center lg:text-left text-travertine/50 italic pt-2">
                * Rates are calculated provisionally for B2B demo. Actual financing contracts depend on individual patient credit check approval.
              </div>
            </div>

          </div>
        </div>

        {/* Call to action */}
        <div className="text-center space-y-4 pt-4">
          <h3 className="text-2xl font-serif text-primary font-medium">Ready for your customized cosmetic consultation?</h3>
          <p className="text-xs text-obsidian/60 max-w-md mx-auto">
            Our clinicians will generate a full 3D mock smile preview during your onboarding session.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-primary text-gold border border-gold/30 px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-primary-light transition-colors"
          >
            Schedule Veneers Consultation <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </div>
  );
}
