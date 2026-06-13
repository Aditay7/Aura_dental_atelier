'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, User, Shield, Briefcase, ChevronRight, ChevronLeft, Check, Sparkles } from 'lucide-react';

interface BookingData {
  patientType: 'new' | 'returning' | '';
  treatment: string;
  insurance: string;
  date: string;
  timeSlot: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  concerns: string;
}

const TREATMENTS = [
  { id: 'veneers', name: 'Porcelain Veneers & Aesthetics', duration: '60 mins', description: 'Bespoke smile design and veneer consultation' },
  { id: 'implants', name: 'Dental Implants Restoration', duration: '90 mins', description: 'Permanent tooth replacement consultation' },
  { id: 'invisalign', name: 'Invisalign® Clear Aligners', duration: '45 mins', description: 'Advanced orthodontic alignment assessment' },
  { id: 'wellness', name: 'Executive Wellness & Clean', duration: '60 mins', description: 'Comprehensive diagnostic scan, clean & polish' },
  { id: 'emergency', name: 'Urgent Care & Pain Relief', duration: '45 mins', description: 'Immediate diagnosis and discomfort management' }
];

const INSURANCES = [
  'Delta Dental Premier',
  'Cigna PPO',
  'Aetna Dental',
  'MetLife PDP Plus',
  'Blue Cross Blue Shield',
  'Private Pay / Flexible Financing (CareCredit, Cherry)'
];

const TIME_SLOTS = [
  { time: '09:00 AM', period: 'Morning' },
  { time: '10:30 AM', period: 'Morning' },
  { time: '11:15 AM', period: 'Morning' },
  { time: '01:30 PM', period: 'Afternoon' },
  { time: '03:00 PM', period: 'Afternoon' },
  { time: '04:30 PM', period: 'Afternoon' }
];

interface BookingWizardProps {
  onClose?: () => void;
}

export default function BookingWizard({ onClose }: BookingWizardProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<BookingData>({
    patientType: '',
    treatment: '',
    insurance: '',
    date: '',
    timeSlot: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    concerns: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSelect = (field: keyof BookingData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    setStep(prev => prev + 1);
  };

  const prevStep = () => {
    setStep(prev => Math.max(1, prev - 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call to the server
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Save to localStorage so it populates our Mock CRM Admin Panel
    const existingBookingsStr = localStorage.getItem('aura_appointments');
    const existingBookings = existingBookingsStr ? JSON.parse(existingBookingsStr) : [];
    
    const newBooking = {
      id: `booking-${Date.now()}`,
      status: 'pending_verification',
      timestamp: new Date().toISOString(),
      ...formData
    };

    localStorage.setItem('aura_appointments', JSON.stringify([newBooking, ...existingBookings]));
    
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const stepVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.3 }
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 100 : -100,
      opacity: 0,
      transition: { duration: 0.2 }
    })
  };

  return (
    <div className="w-full max-w-2xl bg-travertine border border-gold/20 rounded-3xl shadow-2xl p-6 md:p-8 relative overflow-hidden">
      {/* Absolute gold highlight */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-primary via-gold to-primary" />

      {!isSuccess ? (
        <form onSubmit={handleSubmit} className="flex flex-col min-h-[480px]">
          {/* Header */}
          <div className="mb-6 flex justify-between items-center">
            <div>
              <span className="text-xs font-semibold tracking-wider text-gold uppercase">Step {step} of 5</span>
              <h4 className="text-2xl font-serif text-primary mt-1 font-medium">Schedule Consultation</h4>
            </div>
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-full border border-gold/20 flex items-center justify-center text-obsidian/60 hover:text-obsidian hover:border-gold/40 transition-colors"
              >
                ✕
              </button>
            )}
          </div>

          {/* Progress Bar */}
          <div className="w-full h-1 bg-obsidian/5 rounded-full mb-8 relative">
            <div
              className="absolute left-0 top-0 bottom-0 bg-gold rounded-full transition-all duration-300"
              style={{ width: `${(step / 5) * 100}%` }}
            />
          </div>

          {/* Step Container */}
          <div className="flex-grow flex flex-col justify-center">
            <AnimatePresence mode="wait" custom={step}>
              {step === 1 && (
                <motion.div
                  key="step1"
                  variants={stepVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="space-y-6"
                >
                  <p className="text-sm text-obsidian/60">Welcome. Let’s start by defining your status at Aura Dental Atelier.</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => { handleSelect('patientType', 'new'); nextStep(); }}
                      className={`p-6 rounded-2xl border text-left transition-all hover:scale-[1.01] ${
                        formData.patientType === 'new'
                          ? 'border-gold bg-primary/5 shadow-md'
                          : 'border-gold/20 bg-white/40 hover:border-gold/40'
                      }`}
                    >
                      <User className="w-8 h-8 text-gold mb-3" />
                      <div className="font-medium text-primary">New Patient</div>
                      <div className="text-xs text-obsidian/60 mt-1">First-time visitor looking to schedule a consultation or appointment.</div>
                    </button>
                    <button
                      type="button"
                      onClick={() => { handleSelect('patientType', 'returning'); nextStep(); }}
                      className={`p-6 rounded-2xl border text-left transition-all hover:scale-[1.01] ${
                        formData.patientType === 'returning'
                          ? 'border-gold bg-primary/5 shadow-md'
                          : 'border-gold/20 bg-white/40 hover:border-gold/40'
                      }`}
                    >
                      <Check className="w-8 h-8 text-gold mb-3" />
                      <div className="font-medium text-primary">Returning Patient</div>
                      <div className="text-xs text-obsidian/60 mt-1">Existing patient of our practice looking for follow-ups or checkups.</div>
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  variants={stepVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="space-y-4"
                >
                  <p className="text-sm text-obsidian/60">Select the premium service you wish to schedule.</p>
                  <div className="space-y-3 max-h-[320px] overflow-y-auto pr-1">
                    {TREATMENTS.map(t => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => { handleSelect('treatment', t.name); nextStep(); }}
                        className={`w-full p-4 rounded-xl border text-left flex items-center justify-between transition-all ${
                          formData.treatment === t.name
                            ? 'border-gold bg-primary/5'
                            : 'border-gold/20 bg-white/40 hover:border-gold/40'
                        }`}
                      >
                        <div>
                          <div className="font-medium text-primary text-sm">{t.name}</div>
                          <div className="text-xs text-obsidian/60 mt-0.5">{t.description}</div>
                        </div>
                        <span className="text-xs text-gold font-medium bg-gold/10 px-2 py-1 rounded">
                          {t.duration}
                        </span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  variants={stepVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="space-y-4"
                >
                  <p className="text-sm text-obsidian/60">How would you like to handle coverage/payment?</p>
                  <div className="grid grid-cols-1 gap-3">
                    {INSURANCES.map(ins => (
                      <button
                        key={ins}
                        type="button"
                        onClick={() => { handleSelect('insurance', ins); nextStep(); }}
                        className={`w-full p-4 rounded-xl border text-left flex items-center gap-3 transition-all ${
                          formData.insurance === ins
                            ? 'border-gold bg-primary/5'
                            : 'border-gold/20 bg-white/40 hover:border-gold/40'
                        }`}
                      >
                        <Shield className="w-5 h-5 text-gold flex-shrink-0" />
                        <span className="text-sm font-medium text-primary">{ins}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  key="step4"
                  variants={stepVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="space-y-4"
                >
                  <p className="text-sm text-obsidian/60">Select your preferred date & time slot.</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Date Input Mock */}
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-primary uppercase">Select Date</label>
                      <input
                        type="date"
                        required
                        value={formData.date}
                        onChange={(e) => handleSelect('date', e.target.value)}
                        className="w-full p-3 rounded-xl border border-gold/20 bg-white text-sm focus:outline-none focus:border-gold text-primary font-medium"
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>
                    {/* Time Slots */}
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-primary uppercase">Available Slots</label>
                      <div className="grid grid-cols-2 gap-2">
                        {TIME_SLOTS.map(slot => (
                          <button
                            key={slot.time}
                            type="button"
                            onClick={() => handleSelect('timeSlot', slot.time)}
                            className={`p-3 text-xs rounded-xl border font-medium text-center transition-all ${
                              formData.timeSlot === slot.time
                                ? 'border-gold bg-primary/5 text-primary'
                                : 'border-gold/20 bg-white/40 text-obsidian/70 hover:border-gold/40'
                            }`}
                          >
                            <div>{slot.time}</div>
                            <div className="text-[10px] text-obsidian/40 mt-0.5">{slot.period}</div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 5 && (
                <motion.div
                  key="step5"
                  variants={stepVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="space-y-4"
                >
                  <p className="text-sm text-obsidian/60">Provide your contact credentials to finalize the booking.</p>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="First Name"
                      required
                      value={formData.firstName}
                      onChange={(e) => handleSelect('firstName', e.target.value)}
                      className="p-3 text-sm rounded-xl border border-gold/20 bg-white text-primary focus:outline-none focus:border-gold"
                    />
                    <input
                      type="text"
                      placeholder="Last Name"
                      required
                      value={formData.lastName}
                      onChange={(e) => handleSelect('lastName', e.target.value)}
                      className="p-3 text-sm rounded-xl border border-gold/20 bg-white text-primary focus:outline-none focus:border-gold"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <input
                      type="email"
                      placeholder="Email Address"
                      required
                      value={formData.email}
                      onChange={(e) => handleSelect('email', e.target.value)}
                      className="p-3 text-sm rounded-xl border border-gold/20 bg-white text-primary focus:outline-none focus:border-gold"
                    />
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      required
                      value={formData.phone}
                      onChange={(e) => handleSelect('phone', e.target.value)}
                      className="p-3 text-sm rounded-xl border border-gold/20 bg-white text-primary focus:outline-none focus:border-gold"
                    />
                  </div>
                  <textarea
                    placeholder="Specific requests, comfort notes or dental history..."
                    rows={2}
                    value={formData.concerns}
                    onChange={(e) => handleSelect('concerns', e.target.value)}
                    className="w-full p-3 text-sm rounded-xl border border-gold/20 bg-white text-primary focus:outline-none focus:border-gold resize-none"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Navigation Footer */}
          <div className="mt-8 pt-4 border-t border-gold/10 flex justify-between items-center">
            {step > 1 ? (
              <button
                type="button"
                onClick={prevStep}
                className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary hover:text-gold transition-colors"
              >
                <ChevronLeft className="w-4 h-4" /> Back
              </button>
            ) : (
              <div />
            )}

            {step < 5 ? (
              <button
                type="button"
                onClick={nextStep}
                disabled={
                  (step === 1 && !formData.patientType) ||
                  (step === 2 && !formData.treatment) ||
                  (step === 3 && !formData.insurance) ||
                  (step === 4 && (!formData.date || !formData.timeSlot))
                }
                className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider bg-primary text-gold border border-gold/30 px-5 py-3 rounded-full hover:bg-primary-light transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continue <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={isSubmitting || !formData.firstName || !formData.lastName || !formData.email || !formData.phone}
                className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider bg-gold text-primary px-6 py-3 rounded-full hover:bg-secondary-light transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-4.5 w-4.5 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Verifying Schedule...
                  </>
                ) : (
                  <>
                    Request Appointment <Sparkles className="w-4 h-4 text-primary" />
                  </>
                )}
              </button>
            )}
          </div>
        </form>
      ) : (
        /* Success Screen */
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center py-10 px-4 flex flex-col items-center justify-center min-h-[480px]"
        >
          <div className="w-20 h-20 bg-primary/10 border border-gold/30 rounded-full flex items-center justify-center mb-6">
            <Check className="w-10 h-10 text-gold" />
          </div>
          <span className="text-xs font-semibold tracking-wider text-gold uppercase">Request Received</span>
          <h4 className="text-3xl font-serif text-primary mt-2 font-medium">Bespoke Slot Reserved</h4>
          <p className="text-sm text-obsidian/60 mt-3 max-w-md">
            Thank you, {formData.firstName}. We have provisionally reserved your session on{' '}
            <strong className="text-primary font-medium">{formData.date}</strong> at{' '}
            <strong className="text-primary font-medium">{formData.timeSlot}</strong>.
          </p>
          <div className="mt-8 p-4 bg-white/40 border border-gold/10 rounded-2xl w-full max-w-sm text-left text-xs space-y-2 text-obsidian/75">
            <div className="font-semibold text-primary uppercase text-[10px] tracking-wider mb-2 text-center border-b border-gold/10 pb-1.5">
              Appointment Summary
            </div>
            <div><span className="font-medium text-primary">Treatment:</span> {formData.treatment}</div>
            <div><span className="font-medium text-primary">Insurance:</span> {formData.insurance}</div>
            <div><span className="font-medium text-primary">Contact:</span> {formData.phone} | {formData.email}</div>
          </div>
          <p className="text-[11px] text-obsidian/40 mt-6 max-w-xs">
            Our concierge will contact you shortly to verify credentials and complete onboarding.
          </p>

          <div className="mt-8 flex gap-4">
            <button
              type="button"
              onClick={() => {
                setStep(1);
                setIsSuccess(false);
                setFormData({
                  patientType: '',
                  treatment: '',
                  insurance: '',
                  date: '',
                  timeSlot: '',
                  firstName: '',
                  lastName: '',
                  email: '',
                  phone: '',
                  concerns: ''
                });
              }}
              className="text-xs font-semibold uppercase tracking-wider text-primary border border-gold/20 hover:border-gold px-5 py-3 rounded-full transition-colors"
            >
              Book Another
            </button>
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="text-xs font-semibold uppercase tracking-wider bg-primary text-gold px-5 py-3 rounded-full hover:bg-primary-light transition-all"
              >
                Close Window
              </button>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
}
