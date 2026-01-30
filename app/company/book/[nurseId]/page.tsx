'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter, useParams } from 'next/navigation';
import { ArrowLeft, Calendar, Clock, CreditCard, Shield, CheckCircle2, Star, Zap } from 'lucide-react';
import { useApp } from '@/context/app-context';
import { Card, Badge, Avatar, Button, Select } from '@/components/ui';
import { formatCurrency, calculatePayment, cn } from '@/lib/utils';
import { mockNurses, mockCompanies } from '@/lib/mock-data';
import { RATE_60_MIN, RATE_90_MIN, CallDuration } from '@/lib/types';

export default function BookingPage() {
  const router = useRouter();
  const params = useParams();
  const { currentUser, demoMode, createEngagement } = useApp();
  
  const [step, setStep] = useState<'details' | 'payment' | 'success'>('details');
  const [duration, setDuration] = useState<CallDuration>(60);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [loading, setLoading] = useState(false);

  const nurseId = params.nurseId as string;
  const nurse = mockNurses.find(n => n.id === nurseId);
  const company = demoMode ? mockCompanies[0] : currentUser.company;

  if (!nurse) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Card className="p-8 text-center max-w-md">
          <h2 className="font-display text-xl text-slate-900 mb-2">Expert Not Found</h2>
          <p className="text-slate-600 mb-6">The requested expert could not be found.</p>
          <Link href="/company/match" className="btn-primary">Browse Experts</Link>
        </Card>
      </div>
    );
  }

  const amount = duration === 60 ? RATE_60_MIN : RATE_90_MIN;
  const payment = calculatePayment(amount);

  const availableDates = nurse.availability?.map(slot => ({
    value: slot.date,
    label: new Date(slot.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
  })) || [
    { value: '2025-02-03', label: 'Mon, Feb 3' },
    { value: '2025-02-04', label: 'Tue, Feb 4' },
    { value: '2025-02-05', label: 'Wed, Feb 5' },
  ];

  const availableTimes = [
    { value: '09:00', label: '9:00 AM' },
    { value: '10:00', label: '10:00 AM' },
    { value: '11:00', label: '11:00 AM' },
    { value: '14:00', label: '2:00 PM' },
    { value: '15:00', label: '3:00 PM' },
  ];

  const handleContinueToPayment = () => {
    if (selectedDate && selectedTime) {
      setStep('payment');
    }
  };

  const handlePayment = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    if (company) {
      createEngagement({
        nurseId: nurse.id,
        nurseName: nurse.name,
        companyId: company.id,
        companyName: company.name,
        type: 'advisory-call',
        status: 'scheduled',
        duration,
        scheduledDate: new Date(selectedDate),
        scheduledTime: availableTimes.find(t => t.value === selectedTime)?.label,
        totalAmount: payment.total,
        nursePayout: payment.nursePayout,
        platformFee: payment.platformFee,
        useCase: 'Advisory call booked via platform',
        goals: 'Clinical feedback and insights',
      });
    }
    
    setLoading(false);
    setStep('success');
  };

  if (step === 'success') {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <Card className="max-w-lg w-full p-8 text-center">
          <div className="w-16 h-16 rounded-full bg-clinical-100 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-8 h-8 text-clinical-600" />
          </div>
          <h1 className="font-display text-2xl text-slate-900 mb-2">Call Booked!</h1>
          <p className="text-slate-600 mb-6">
            Your advisory call with {nurse.name} has been scheduled for{' '}
            {new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })} at{' '}
            {availableTimes.find(t => t.value === selectedTime)?.label}.
          </p>
          <div className="bg-slate-50 rounded-lg p-4 mb-6 text-left">
            <h3 className="font-medium text-slate-900 mb-2">What happens next?</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li className="flex items-start gap-2"><span className="text-clinical-600 font-medium">1.</span>Calendar invite sent to both parties</li>
              <li className="flex items-start gap-2"><span className="text-clinical-600 font-medium">2.</span>NDA sent for signatures</li>
              <li className="flex items-start gap-2"><span className="text-clinical-600 font-medium">3.</span>Video call link provided 24h before</li>
            </ul>
          </div>
          <div className="flex flex-col gap-3">
            <Link href="/company/dashboard" className="btn-primary w-full">Go to Dashboard</Link>
            <Link href="/company/match" className="text-sm text-slate-500 hover:text-slate-700">Book Another Expert</Link>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link href="/company/match" className="inline-flex items-center text-sm text-slate-500 hover:text-slate-700 mb-4">
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back to Experts
          </Link>
          <h1 className="font-display text-3xl text-slate-900 mb-2">Book Advisory Call</h1>
          <p className="text-slate-600">Schedule your session with {nurse.name}</p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3">
            {step === 'details' && (
              <Card className="p-6 md:p-8">
                <h2 className="font-display text-xl text-slate-900 mb-6">Session Details</h2>
                
                <div className="space-y-6">
                  <div>
                    <label className="label">Call Duration</label>
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { value: 60, label: '60 minutes', price: RATE_60_MIN, desc: 'Standard session' },
                        { value: 90, label: '90 minutes', price: RATE_90_MIN, desc: 'Deep dive' },
                      ].map((option) => (
                        <button
                          key={option.value}
                          onClick={() => setDuration(option.value as CallDuration)}
                          className={cn(
                            'p-4 rounded-xl border-2 text-left transition-all',
                            duration === option.value
                              ? 'border-clinical-500 bg-clinical-50'
                              : 'border-slate-200 hover:border-slate-300'
                          )}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium text-slate-900">{option.label}</span>
                            <span className="font-display font-semibold text-clinical-600">{formatCurrency(option.price)}</span>
                          </div>
                          <span className="text-sm text-slate-500">{option.desc}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <Select
                    label="Select Date"
                    options={availableDates}
                    placeholder="Choose a date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                  />

                  <Select
                    label="Select Time"
                    options={availableTimes}
                    placeholder="Choose a time"
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                  />

                  <div className="pt-4">
                    <Button 
                      onClick={handleContinueToPayment} 
                      className="w-full" 
                      size="lg"
                      disabled={!selectedDate || !selectedTime}
                    >
                      Continue to Payment
                    </Button>
                  </div>
                </div>
              </Card>
            )}

            {step === 'payment' && (
              <Card className="p-6 md:p-8">
                <h2 className="font-display text-xl text-slate-900 mb-6">Payment</h2>
                
                {demoMode && (
                  <div className="bg-accent-50 border border-accent-200 rounded-lg p-4 mb-6">
                    <div className="flex items-center gap-2 text-sm text-accent-700">
                      <Zap className="w-4 h-4" />
                      <span><strong>Demo Mode:</strong> No real charge will be made</span>
                    </div>
                  </div>
                )}

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between py-3 border-b border-slate-100">
                    <span className="text-slate-600">Advisory Call ({duration} min)</span>
                    <span className="font-medium text-slate-900">{formatCurrency(payment.subtotal)}</span>
                  </div>
                  <div className="space-y-2 py-3 border-b border-slate-100 bg-slate-50 -mx-6 px-6">
                    <div className="text-xs text-slate-500 uppercase tracking-wide mb-2">Payment Breakdown</div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600">Nurse Payout</span>
                      <span className="text-slate-900">{formatCurrency(payment.nursePayout)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600">Platform Fee ({payment.platformFeePercent}%)</span>
                      <span className="text-slate-900">{formatCurrency(payment.platformFee)}</span>
                    </div>
                  </div>
                  <div className="flex justify-between pt-2">
                    <span className="font-medium text-slate-900">Total</span>
                    <span className="font-display text-xl font-semibold text-slate-900">{formatCurrency(payment.total)}</span>
                  </div>
                </div>

                <div className="bg-slate-50 rounded-lg p-4 mb-6">
                  <div className="flex items-center gap-3 mb-3">
                    <CreditCard className="w-5 h-5 text-slate-600" />
                    <span className="font-medium text-slate-900">Payment Method</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white rounded border border-slate-200">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-5 bg-gradient-to-r from-blue-600 to-blue-400 rounded text-white text-[8px] flex items-center justify-center font-bold">VISA</div>
                      <span className="text-sm text-slate-600">•••• 4242</span>
                    </div>
                    <button className="text-sm text-clinical-600 hover:text-clinical-700">Change</button>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button variant="secondary" onClick={() => setStep('details')} className="flex-1">Back</Button>
                  <Button onClick={handlePayment} loading={loading} className="flex-1">
                    {loading ? 'Processing...' : `Pay ${formatCurrency(payment.total)}`}
                  </Button>
                </div>

                <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-500">
                  <Shield className="w-3.5 h-3.5" />
                  Secure payment via Stripe Connect
                </div>
              </Card>
            )}
          </div>

          <div className="lg:col-span-2">
            <Card className="p-6 sticky top-24">
              <div className="flex items-center gap-4 mb-4 pb-4 border-b border-slate-100">
                <Avatar name={nurse.name} size="lg" />
                <div>
                  <h3 className="font-medium text-slate-900">{nurse.name}</h3>
                  <div className="flex items-center gap-1 text-sm text-slate-500">
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                    4.9 • {nurse.completedCalls} calls
                  </div>
                </div>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-600">{duration} minute call</span>
                </div>
                {selectedDate && (
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="w-4 h-4 text-slate-400" />
                    <span className="text-slate-600">
                      {new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                      {selectedTime && ` at ${availableTimes.find(t => t.value === selectedTime)?.label}`}
                    </span>
                  </div>
                )}
              </div>

              <div className="text-xs text-slate-500 uppercase tracking-wide mb-2">Expertise</div>
              <div className="flex flex-wrap gap-1 mb-4">
                {nurse.specialties.map((s) => (
                  <span key={s} className="tag text-xs">{s}</span>
                ))}
              </div>

              <div className="bg-clinical-50 rounded-lg p-4">
                <h4 className="font-medium text-slate-900 text-sm mb-2">What's Included</h4>
                <ul className="space-y-1.5 text-xs text-slate-600">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-clinical-600" />Video call via Zoom</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-clinical-600" />Standard NDA included</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-clinical-600" />Calendar coordination</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-clinical-600" />Post-call feedback form</li>
                </ul>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
