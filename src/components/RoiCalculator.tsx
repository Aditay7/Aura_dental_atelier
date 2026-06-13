'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, DollarSign, Users, TrendingUp, Sparkles, X, ArrowRight } from 'lucide-react';

interface RoiCalculatorProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function RoiCalculator({ isOpen, onClose }: RoiCalculatorProps) {
  // Inputs
  const [ltv, setLtv] = useState(1500); // Patient Lifetime Value (USD)
  const [traffic, setTraffic] = useState(2000); // Monthly Website Traffic
  const [currentConv, setCurrentConv] = useState(1.0); // Current Conversion Rate (%)
  const [targetConv, setTargetConv] = useState(2.5); // New Website Conversion Rate (%)

  // Calculations
  const currentPatients = (traffic * (currentConv / 100));
  const targetPatients = (traffic * (targetConv / 100));
  const newPatientsGained = Math.max(0, targetPatients - currentPatients);

  const currentRevenue = currentPatients * ltv;
  const targetRevenue = targetPatients * ltv;
  const monthlyIncrease = newPatientsGained * ltv;
  const annualIncrease = monthlyIncrease * 12;

  // Format currency
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(val);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-obsidian/45 backdrop-blur-sm"
      />

      {/* Slide-over panel */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="relative w-full max-w-lg bg-travertine-dark h-full shadow-2xl border-l border-gold/20 p-6 md:p-8 overflow-y-auto flex flex-col z-10"
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2">
            <Calculator className="w-6 h-6 text-gold" />
            <h3 className="text-xl font-serif text-primary font-medium">Practice ROI Analysis</h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full border border-gold/20 flex items-center justify-center text-obsidian/60 hover:text-obsidian hover:border-gold/40 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Introduction */}
        <div className="bg-primary text-travertine p-5 rounded-2xl border border-gold/30 mb-6 text-sm relative overflow-hidden">
          <div className="absolute right-0 bottom-0 translate-x-4 translate-y-4 opacity-10">
            <Sparkles className="w-32 h-32 text-gold" />
          </div>
          <span className="text-[10px] font-semibold tracking-wider text-gold uppercase">B2B Demo Insights</span>
          <h4 className="text-base font-serif font-medium mt-1 mb-2">Reframing Website as an Investment</h4>
          <p className="text-xs text-travertine/80 leading-relaxed">
            Most dental websites fail to convert visitors due to slow loading speeds, generic templates, and confusing scheduling systems. By increasing your conversion rate from 1.0% to 2.5%, look at the dynamic practice growth below:
          </p>
        </div>

        {/* Interactive Controls */}
        <div className="space-y-5 flex-grow">
          {/* LTV Slider */}
          <div className="space-y-2 bg-white/45 border border-gold/10 p-4 rounded-xl">
            <div className="flex justify-between text-xs font-semibold text-primary uppercase">
              <span>Avg Patient Value (LTV)</span>
              <span className="text-gold">{formatCurrency(ltv)}</span>
            </div>
            <input
              type="range"
              min="500"
              max="10000"
              step="250"
              value={ltv}
              onChange={(e) => setLtv(Number(e.target.value))}
              className="w-full h-1 bg-gold/20 rounded-lg appearance-none cursor-pointer accent-gold"
            />
            <p className="text-[10px] text-obsidian/40 italic">Includes implants, veneer packages, or long-term checkups.</p>
          </div>

          {/* Traffic Slider */}
          <div className="space-y-2 bg-white/45 border border-gold/10 p-4 rounded-xl">
            <div className="flex justify-between text-xs font-semibold text-primary uppercase">
              <span>Monthly Website Traffic</span>
              <span className="text-gold">{traffic.toLocaleString()} visitors</span>
            </div>
            <input
              type="range"
              min="500"
              max="10000"
              step="250"
              value={traffic}
              onChange={(e) => setTraffic(Number(e.target.value))}
              className="w-full h-1 bg-gold/20 rounded-lg appearance-none cursor-pointer accent-gold"
            />
            <p className="text-[10px] text-obsidian/40 italic">Estimated unique visitors to your website each month.</p>
          </div>

          {/* Conversion Rates Group */}
          <div className="grid grid-cols-2 gap-4">
            {/* Current Conv Slider */}
            <div className="space-y-2 bg-white/45 border border-gold/10 p-4 rounded-xl">
              <div className="flex flex-col text-xs font-semibold text-primary uppercase">
                <span>Current Conv Rate</span>
                <span className="text-gold text-sm mt-1">{currentConv.toFixed(1)}%</span>
              </div>
              <input
                type="range"
                min="0.2"
                max="5.0"
                step="0.1"
                value={currentConv}
                onChange={(e) => setCurrentConv(Number(e.target.value))}
                className="w-full h-1 bg-gold/20 rounded-lg appearance-none cursor-pointer accent-gold"
              />
            </div>

            {/* Target Conv Slider */}
            <div className="space-y-2 bg-white/45 border border-gold/10 p-4 rounded-xl">
              <div className="flex flex-col text-xs font-semibold text-primary uppercase">
                <span>Target Conv Rate</span>
                <span className="text-gold text-sm mt-1">{targetConv.toFixed(1)}%</span>
              </div>
              <input
                type="range"
                min="1.0"
                max="10.0"
                step="0.1"
                value={targetConv}
                onChange={(e) => setTargetConv(Number(e.target.value))}
                className="w-full h-1 bg-gold/20 rounded-lg appearance-none cursor-pointer accent-gold"
              />
            </div>
          </div>

          {/* Outputs/Growth Cards */}
          <div className="space-y-3 pt-4 border-t border-gold/10">
            <h4 className="text-xs font-bold text-primary uppercase tracking-wider mb-2">Estimated Revenue Gains</h4>
            
            <div className="grid grid-cols-2 gap-3">
              {/* Monthly Growth Card */}
              <div className="bg-white border border-gold/20 p-4 rounded-2xl flex flex-col justify-between">
                <div className="flex items-center gap-1.5 text-obsidian/50 text-[10px] font-bold uppercase tracking-wide">
                  <TrendingUp className="w-3.5 h-3.5 text-gold" />
                  Monthly Gain
                </div>
                <div className="text-xl font-serif text-primary font-medium mt-2">
                  {formatCurrency(monthlyIncrease)}
                </div>
                <div className="text-[10px] text-obsidian/45 mt-1">
                  +{newPatientsGained.toFixed(0)} new patients/mo
                </div>
              </div>

              {/* Annual Growth Card */}
              <div className="bg-white border-2 border-gold p-4 rounded-2xl flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-gold text-primary font-bold text-[8px] uppercase tracking-widest px-2 py-0.5 rounded-bl-lg">
                  Target ROI
                </div>
                <div className="flex items-center gap-1.5 text-obsidian/50 text-[10px] font-bold uppercase tracking-wide">
                  <DollarSign className="w-3.5 h-3.5 text-gold" />
                  Annual Increase
                </div>
                <div className="text-2xl font-serif text-primary font-bold mt-2">
                  {formatCurrency(annualIncrease)}
                </div>
                <div className="text-[10px] text-obsidian/45 mt-1">
                  Projected yearly growth
                </div>
              </div>
            </div>

            {/* Explanatory summary */}
            <div className="p-4 bg-white/40 border border-gold/10 rounded-xl text-xs space-y-2 text-obsidian/70">
              <div className="flex justify-between">
                <span>Current monthly patients:</span>
                <span className="font-semibold text-primary">{currentPatients.toFixed(1)}</span>
              </div>
              <div className="flex justify-between">
                <span>Target monthly patients:</span>
                <span className="font-semibold text-primary">{targetPatients.toFixed(1)}</span>
              </div>
              <div className="flex justify-between border-t border-gold/10 pt-2 font-medium">
                <span>Monthly revenue increase:</span>
                <span className="text-primary font-semibold">{formatCurrency(monthlyIncrease)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Footer */}
        <div className="mt-8 pt-4 border-t border-gold/15 flex flex-col gap-3">
          <p className="text-[10px] text-center text-obsidian/50">
            This ROI calculation represents direct conversion efficiency improvements, excluding secondary word-of-mouth growth.
          </p>
          <button
            onClick={onClose}
            className="w-full bg-primary text-gold border border-gold/30 p-4 rounded-full flex items-center justify-center gap-2 hover:bg-primary-light transition-all font-semibold uppercase tracking-wider text-xs"
          >
            Review Custom Patient Pipeline <ArrowRight className="w-4 h-4 text-gold" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
