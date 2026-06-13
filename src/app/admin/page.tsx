'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Users, Calendar, Shield, CreditCard, Check, X, PhoneCall, ArrowLeft, Trash2, CheckCircle2, AlertCircle } from 'lucide-react';

interface Appointment {
  id: string;
  patientType: string;
  treatment: string;
  insurance: string;
  date: string;
  timeSlot: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  concerns?: string;
  status: 'pending_verification' | 'confirmed' | 'needs_review';
  timestamp: string;
}

const DEFAULT_MOCK_APPOINTMENTS: Appointment[] = [
  {
    id: 'mock-1',
    patientType: 'new',
    firstName: 'Marcus',
    lastName: 'Vanderbilt',
    email: 'marcus.v@vanderbilt-holdings.com',
    phone: '(212) 555-0192',
    treatment: 'Porcelain Veneers & Aesthetics',
    insurance: 'Private Pay / Flexible Financing (CareCredit, Cherry)',
    date: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0], // 2 days from now
    timeSlot: '10:30 AM',
    status: 'confirmed',
    concerns: 'Requesting sedation. High sensitivity to dental light.',
    timestamp: new Date(Date.now() - 3600000 * 3).toISOString() // 3 hours ago
  },
  {
    id: 'mock-2',
    patientType: 'new',
    firstName: 'Charlotte',
    lastName: 'Thorne',
    email: 'c.thorne@thornegroup.net',
    phone: '(917) 555-8831',
    treatment: 'Dental Implants Restoration',
    insurance: 'Delta Dental Premier',
    date: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0], // 3 days from now
    timeSlot: '01:30 PM',
    status: 'pending_verification',
    concerns: 'Consulting for single front tooth crown replacement after trauma.',
    timestamp: new Date(Date.now() - 3600000 * 12).toISOString() // 12 hours ago
  },
  {
    id: 'mock-3',
    patientType: 'returning',
    firstName: 'Julian',
    lastName: 'Crest',
    email: 'jcrest@crestlaw.com',
    phone: '(212) 555-4029',
    treatment: 'Invisalign® Clear Aligners',
    insurance: 'Cigna PPO',
    date: new Date(Date.now() + 86400000 * 5).toISOString().split('T')[0], // 5 days from now
    timeSlot: '04:30 PM',
    status: 'needs_review',
    concerns: 'Replacing lost tray number 14. Requesting urgent scan.',
    timestamp: new Date(Date.now() - 3600000 * 24).toISOString() // 1 day ago
  }
];

export default function AdminPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'confirmed'>('all');

  // Load appointments
  useEffect(() => {
    const loadAppointments = () => {
      const storedStr = localStorage.getItem('aura_appointments');
      if (storedStr) {
        setAppointments(JSON.parse(storedStr));
      } else {
        // First load: seed defaults
        localStorage.setItem('aura_appointments', JSON.stringify(DEFAULT_MOCK_APPOINTMENTS));
        setAppointments(DEFAULT_MOCK_APPOINTMENTS);
      }
    };
    loadAppointments();
  }, []);

  // Update Status
  const handleStatusChange = (id: string, newStatus: Appointment['status']) => {
    const updated = appointments.map(app => {
      if (app.id === id) {
        return { ...app, status: newStatus };
      }
      return app;
    });
    setAppointments(updated);
    localStorage.setItem('aura_appointments', JSON.stringify(updated));
  };

  // Delete appointment
  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this patient request?')) {
      const updated = appointments.filter(app => app.id !== id);
      setAppointments(updated);
      localStorage.setItem('aura_appointments', JSON.stringify(updated));
    }
  };

  // Reset defaults
  const resetDemoData = () => {
    localStorage.setItem('aura_appointments', JSON.stringify(DEFAULT_MOCK_APPOINTMENTS));
    setAppointments(DEFAULT_MOCK_APPOINTMENTS);
  };

  // Filtered Appointments
  const filteredAppointments = appointments.filter(app => {
    if (activeTab === 'all') return true;
    if (activeTab === 'pending') return app.status === 'pending_verification';
    if (activeTab === 'confirmed') return app.status === 'confirmed';
    return true;
  });

  // Calculate metrics
  const totalLeads = appointments.length;
  const pendingLeads = appointments.filter(a => a.status === 'pending_verification').length;
  const confirmedLeads = appointments.filter(a => a.status === 'confirmed').length;
  const conversionRate = totalLeads > 0 ? ((confirmedLeads / totalLeads) * 100).toFixed(0) : '0';
  
  // Calculate projected revenue (Veneers = $15k, Implants = $8k, Invisalign = $5k, wellness = $500, emergency = $600)
  const calculateRevenue = () => {
    return appointments
      .filter(a => a.status === 'confirmed')
      .reduce((sum, app) => {
        if (app.treatment.includes('Veneers')) return sum + 15000;
        if (app.treatment.includes('Implants')) return sum + 8000;
        if (app.treatment.includes('Invisalign')) return sum + 5500;
        if (app.treatment.includes('Wellness')) return sum + 500;
        return sum + 600; // Emergency
      }, 0);
  };

  return (
    <div className="min-h-screen bg-obsidian text-slate-100 flex flex-col font-sans selection:bg-gold/30">
      
      {/* Top Header */}
      <header className="bg-obsidian-light border-b border-slate-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="flex items-center gap-1.5 text-xs text-gold border border-gold/25 hover:border-gold px-3.5 py-1.5 rounded-full transition-all"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Public Site
          </Link>
          <span className="text-slate-500">|</span>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-gold/10 border border-gold flex items-center justify-center text-gold text-xs font-serif font-semibold">
              A
            </div>
            <h1 className="text-md font-serif font-bold text-slate-100 tracking-wider">
              AURA CLINIC PORTAL
            </h1>
            <span className="text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">
              Live Demo
            </span>
          </div>
        </div>

        <button
          onClick={resetDemoData}
          className="text-xs text-slate-400 hover:text-gold border border-slate-700 hover:border-gold/35 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
        >
          Reset Demo Data
        </button>
      </header>

      {/* Main Administrative Layout */}
      <main className="flex-grow p-6 max-w-7xl mx-auto w-full space-y-6">
        
        {/* Pitch Callout */}
        <div className="bg-gradient-to-r from-primary-dark via-primary to-primary-dark border border-gold/25 p-5 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-gold uppercase tracking-wider">Acquisition Automation Demo</span>
            <h2 className="text-base font-serif text-slate-100 font-medium">B2B Dashboard Walkthrough</h2>
            <p className="text-xs text-slate-300 max-w-3xl leading-relaxed">
              When a patient books on your public site using the <strong>Bespoke Scheduling Flow</strong>, their data is instantly parsed and posted here. This interface is optimized for dental treatment coordinators to triage leads, review insurance eligibility, and schedule high-value treatments with zero administrative friction.
            </p>
          </div>
        </div>

        {/* Metrics Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          
          <div className="bg-obsidian-light border border-slate-800 p-5 rounded-2xl">
            <div className="flex justify-between items-start text-slate-400 text-xs font-bold uppercase tracking-wider">
              Leads Captured
              <Users className="w-4 h-4 text-gold" />
            </div>
            <div className="text-2xl font-semibold text-slate-100 mt-2">{totalLeads}</div>
            <div className="text-[10px] text-emerald-400 mt-1">↑ 100% Organic traffic</div>
          </div>

          <div className="bg-obsidian-light border border-slate-800 p-5 rounded-2xl">
            <div className="flex justify-between items-start text-slate-400 text-xs font-bold uppercase tracking-wider">
              Pending Action
              <AlertCircle className="w-4 h-4 text-orange-400" />
            </div>
            <div className="text-2xl font-semibold text-slate-100 mt-2">{pendingLeads}</div>
            <div className="text-[10px] text-slate-500 mt-1">Awaiting coordinator verification</div>
          </div>

          <div className="bg-obsidian-light border border-slate-800 p-5 rounded-2xl">
            <div className="flex justify-between items-start text-slate-400 text-xs font-bold uppercase tracking-wider">
              Conversion rate
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-2xl font-semibold text-slate-100 mt-2">{conversionRate}%</div>
            <div className="text-[10px] text-slate-500 mt-1">Proportion of bookings confirmed</div>
          </div>

          <div className="bg-obsidian-light border-2 border-gold p-5 rounded-2xl flex flex-col justify-between">
            <div className="flex justify-between items-start text-slate-300 text-xs font-bold uppercase tracking-wider">
              Projected Revenue
              <CreditCard className="w-4 h-4 text-gold" />
            </div>
            <div className="text-2xl font-bold text-gold mt-2">
              {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(calculateRevenue())}
            </div>
            <div className="text-[9px] text-slate-400 mt-1">Calculated from confirmed cases</div>
          </div>

        </div>

        {/* Data Table */}
        <div className="bg-obsidian-light border border-slate-800 rounded-2xl overflow-hidden">
          
          {/* Table Controls */}
          <div className="px-6 py-4 border-b border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Filter Leads:</span>
              <div className="flex bg-obsidian border border-slate-800 p-0.5 rounded-lg text-xs">
                <button
                  onClick={() => setActiveTab('all')}
                  className={`px-3 py-1.5 rounded-md font-medium transition-all ${activeTab === 'all' ? 'bg-primary text-gold' : 'text-slate-400 hover:text-slate-200'}`}
                >
                  All ({totalLeads})
                </button>
                <button
                  onClick={() => setActiveTab('pending')}
                  className={`px-3 py-1.5 rounded-md font-medium transition-all ${activeTab === 'pending' ? 'bg-primary text-gold' : 'text-slate-400 hover:text-slate-200'}`}
                >
                  Pending ({pendingLeads})
                </button>
                <button
                  onClick={() => setActiveTab('confirmed')}
                  className={`px-3 py-1.5 rounded-md font-medium transition-all ${activeTab === 'confirmed' ? 'bg-primary text-gold' : 'text-slate-400 hover:text-slate-200'}`}
                >
                  Confirmed ({confirmedLeads})
                </button>
              </div>
            </div>
            <p className="text-[10px] text-slate-500 italic">Book a slot on the home page to test real-time loading.</p>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            {filteredAppointments.length > 0 ? (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 bg-obsidian/45 text-[10px] uppercase font-bold tracking-wider text-slate-400">
                    <th className="px-6 py-3.5">Patient Details</th>
                    <th className="px-6 py-3.5">Treatment Requested</th>
                    <th className="px-6 py-3.5">Insurance / Cost Type</th>
                    <th className="px-6 py-3.5">Session Target</th>
                    <th className="px-6 py-3.5 text-center">Status</th>
                    <th className="px-6 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-xs">
                  {filteredAppointments.map(app => (
                    <tr key={app.id} className="hover:bg-slate-800/25 transition-colors">
                      {/* Name & Contact */}
                      <td className="px-6 py-4">
                        <div>
                          <div className="font-semibold text-slate-200">
                            {app.lastName}, {app.firstName}
                          </div>
                          <div className="text-[10px] text-slate-500 mt-0.5">
                            {app.phone} | {app.email}
                          </div>
                          {app.concerns && (
                            <div className="text-[10px] bg-slate-800 border border-slate-700/65 px-2 py-1 rounded mt-2 text-slate-400 max-w-xs font-light">
                              {app.concerns}
                            </div>
                          )}
                        </div>
                      </td>
                      
                      {/* Treatment */}
                      <td className="px-6 py-4">
                        <span className="font-medium text-slate-300 block">{app.treatment}</span>
                        <span className="text-[10px] text-slate-500 block mt-0.5">
                          {app.patientType === 'new' ? 'New Patient Onboarding' : 'Follow-up Treatment'}
                        </span>
                      </td>

                      {/* Insurance */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1 text-slate-300">
                          <Shield className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                          <span className="truncate max-w-[150px]">{app.insurance}</span>
                        </div>
                      </td>

                      {/* Date & Time */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1.5 text-slate-300">
                          <Calendar className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                          <span>{app.date}</span>
                        </div>
                        <span className="text-[10px] text-slate-500 block mt-0.5">{app.timeSlot}</span>
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4 text-center">
                        <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                          app.status === 'confirmed'
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                            : app.status === 'pending_verification'
                            ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                            : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                        }`}>
                          {app.status.replace('_', ' ')}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          {app.status !== 'confirmed' && (
                            <button
                              onClick={() => handleStatusChange(app.id, 'confirmed')}
                              title="Confirm Session"
                              className="w-7 h-7 rounded border border-slate-700 hover:border-emerald-500/40 text-slate-400 hover:text-emerald-400 flex items-center justify-center transition-all bg-slate-900 cursor-pointer"
                            >
                              <Check className="w-4 h-4" />
                            </button>
                          )}
                          {app.status !== 'pending_verification' && (
                            <button
                              onClick={() => handleStatusChange(app.id, 'pending_verification')}
                              title="Mark Pending"
                              className="w-7 h-7 rounded border border-slate-700 hover:border-amber-500/40 text-slate-400 hover:text-amber-400 flex items-center justify-center transition-all bg-slate-900 cursor-pointer"
                            >
                              <PhoneCall className="w-4 h-4" />
                            </button>
                          )}
                          <button
                            onClick={() => handleDelete(app.id)}
                            title="Delete Request"
                            className="w-7 h-7 rounded border border-slate-700 hover:border-rose-500/40 text-slate-400 hover:text-rose-400 flex items-center justify-center transition-all bg-slate-900 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="text-center py-16 text-slate-500 text-xs">
                No patient bookings found in this filter range.
              </div>
            )}
          </div>

        </div>

      </main>

      {/* Dashboard Footer */}
      <footer className="bg-obsidian-light border-t border-slate-800 py-6 px-6 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between text-[11px] text-slate-500 gap-4">
          <div>
            Aura Dental Atelier Portal. Fictional B2B Demonstration Board.
          </div>
          <div className="flex gap-4">
            <span className="text-gold">HIPAA Compliance Mock System</span>
            <span>|</span>
            <span>Real-Time Leads Trigger</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
