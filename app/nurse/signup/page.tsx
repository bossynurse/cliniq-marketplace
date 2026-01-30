'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle2, 
  Shield, 
  DollarSign,
  Clock,
  Loader2
} from 'lucide-react';
import { useApp } from '@/context/app-context';
import { Input, Textarea, Select, TagSelect, Button, Card, Badge } from '@/components/ui';
import { SPECIALTIES, DOMAINS, US_STATES } from '@/lib/types';

export default function NurseSignupPage() {
  const router = useRouter();
  const { registerNurse, demoMode } = useApp();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  
  const [form, setForm] = useState({
    name: '',
    email: '',
    licenseState: '',
    licenseNumber: '',
    yearsExperience: '',
    specialties: [] as string[],
    domains: [] as string[],
    linkedinUrl: '',
    communicationSample: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const updateForm = (field: string, value: string | string[]) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateStep1 = () => {
    const newErrors: Record<string, string> = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.email.trim()) newErrors.email = 'Email is required';
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!form.licenseState) newErrors.licenseState = 'License state is required';
    if (!form.licenseNumber.trim()) newErrors.licenseNumber = 'License number is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors: Record<string, string> = {};
    const years = parseInt(form.yearsExperience);
    if (!form.yearsExperience || years < 3) {
      newErrors.yearsExperience = 'Minimum 3 years experience required';
    }
    if (form.specialties.length === 0) {
      newErrors.specialties = 'Select at least one specialty';
    }
    if (form.domains.length === 0) {
      newErrors.domains = 'Select at least one domain';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    } else if (step === 2 && validateStep2()) {
      setStep(3);
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    registerNurse({
      name: form.name,
      email: form.email,
      licenseState: form.licenseState,
      licenseNumber: form.licenseNumber,
      yearsExperience: parseInt(form.yearsExperience),
      specialties: form.specialties,
      domains: form.domains,
      linkedinUrl: form.linkedinUrl || undefined,
      communicationSample: form.communicationSample || undefined,
    });
    
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <Card className="max-w-lg w-full p-8 text-center">
          <div className="w-16 h-16 rounded-full bg-clinical-100 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-8 h-8 text-clinical-600" />
          </div>
          <h1 className="font-display text-2xl text-slate-900 mb-2">Application Submitted!</h1>
          <p className="text-slate-600 mb-6">
            Thank you for applying to join the ClinIQ expert network. 
            Our team will review your application and get back to you within 7 business days.
          </p>
          <div className="bg-slate-50 rounded-lg p-4 mb-6 text-left">
            <h3 className="font-medium text-slate-900 mb-2">What happens next?</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li className="flex items-start gap-2">
                <span className="text-clinical-600 font-medium">1.</span>
                License verification (1-2 days)
              </li>
              <li className="flex items-start gap-2">
                <span className="text-clinical-600 font-medium">2.</span>
                Experience review by our clinical team
              </li>
              <li className="flex items-start gap-2">
                <span className="text-clinical-600 font-medium">3.</span>
                Approval notification via email
              </li>
            </ul>
          </div>
          
          {demoMode && (
            <div className="bg-accent-50 border border-accent-200 rounded-lg p-4 mb-6">
              <p className="text-sm text-accent-700">
                <strong>Demo Mode:</strong> Your application is auto-approved! 
                Click below to access your dashboard.
              </p>
            </div>
          )}
          
          <div className="flex flex-col gap-3">
            {demoMode && (
              <Button onClick={() => router.push('/nurse/dashboard')} className="w-full">
                Go to Dashboard
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            )}
            <Link href="/" className="text-sm text-slate-500 hover:text-slate-700">
              Return to Home
            </Link>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link 
            href="/" 
            className="inline-flex items-center text-sm text-slate-500 hover:text-slate-700 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back to Home
          </Link>
          <h1 className="font-display text-3xl text-slate-900 mb-2">Apply as Expert Nurse</h1>
          <p className="text-slate-600">
            Join our vetted network of clinical advisors helping shape the future of health technology.
          </p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center gap-2 mb-8">
          {[1, 2, 3].map((s) => (
            <React.Fragment key={s}>
              <div 
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
                  s < step 
                    ? 'bg-clinical-600 text-white' 
                    : s === step 
                    ? 'bg-clinical-100 text-clinical-700 ring-2 ring-clinical-600' 
                    : 'bg-slate-100 text-slate-400'
                }`}
              >
                {s < step ? <CheckCircle2 className="w-4 h-4" /> : s}
              </div>
              {s < 3 && (
                <div className={`flex-1 h-0.5 ${s < step ? 'bg-clinical-600' : 'bg-slate-200'}`} />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Form Card */}
        <Card className="p-6 md:p-8">
          {/* Step 1: Basic Info */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-xl text-slate-900 mb-1">Basic Information</h2>
                <p className="text-sm text-slate-500">Tell us about yourself and your nursing credentials.</p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <Input
                  label="Full Name"
                  placeholder="Sarah Chen, RN, BSN"
                  value={form.name}
                  onChange={(e) => updateForm('name', e.target.value)}
                  error={errors.name}
                />
                <Input
                  label="Email Address"
                  type="email"
                  placeholder="sarah@example.com"
                  value={form.email}
                  onChange={(e) => updateForm('email', e.target.value)}
                  error={errors.email}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <Select
                  label="License State"
                  options={US_STATES.map(s => ({ value: s, label: s }))}
                  placeholder="Select state"
                  value={form.licenseState}
                  onChange={(e) => updateForm('licenseState', e.target.value)}
                  error={errors.licenseState}
                />
                <Input
                  label="License Number"
                  placeholder="RN-1234567"
                  value={form.licenseNumber}
                  onChange={(e) => updateForm('licenseNumber', e.target.value)}
                  error={errors.licenseNumber}
                />
              </div>

              <div className="bg-slate-50 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-clinical-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-medium text-slate-900">License Verification</p>
                    <p className="text-slate-600">
                      We verify all nursing licenses through state board databases. 
                      Your information is encrypted and secure.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Expertise */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-xl text-slate-900 mb-1">Your Expertise</h2>
                <p className="text-sm text-slate-500">Help us match you with the right companies.</p>
              </div>

              <Input
                label="Years of Experience"
                type="number"
                placeholder="e.g., 5"
                min="3"
                value={form.yearsExperience}
                onChange={(e) => updateForm('yearsExperience', e.target.value)}
                error={errors.yearsExperience}
                helperText="Minimum 3 years required"
              />

              <TagSelect
                label="Clinical Specialties"
                options={SPECIALTIES}
                selected={form.specialties}
                onChange={(selected) => updateForm('specialties', selected)}
                maxSelect={5}
                error={errors.specialties}
              />

              <TagSelect
                label="Health Tech Domains"
                options={DOMAINS}
                selected={form.domains}
                onChange={(selected) => updateForm('domains', selected)}
                maxSelect={5}
                error={errors.domains}
              />

              <Input
                label="LinkedIn URL (Optional)"
                placeholder="https://linkedin.com/in/yourprofile"
                value={form.linkedinUrl}
                onChange={(e) => updateForm('linkedinUrl', e.target.value)}
              />
            </div>
          )}

          {/* Step 3: Final Details */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-xl text-slate-900 mb-1">Almost There</h2>
                <p className="text-sm text-slate-500">One quick question to help us assess communication fit.</p>
              </div>

              <Textarea
                label="Communication Sample (Optional)"
                placeholder="Describe a time you explained a complex clinical concept to a non-clinical person. How did you approach it?"
                value={form.communicationSample}
                onChange={(e) => updateForm('communicationSample', e.target.value)}
                helperText="This helps us understand your communication style. 2-3 sentences is fine."
              />

              <div className="bg-clinical-50 border border-clinical-200 rounded-lg p-4 space-y-3">
                <h3 className="font-medium text-slate-900">What you'll get:</h3>
                <ul className="space-y-2">
                  <li className="flex items-center gap-3 text-sm text-slate-700">
                    <DollarSign className="w-4 h-4 text-clinical-600" />
                    $300/hr for 60-min calls, $500/hr for 90-min calls
                  </li>
                  <li className="flex items-center gap-3 text-sm text-slate-700">
                    <Clock className="w-4 h-4 text-clinical-600" />
                    Flexible scheduling—you control your availability
                  </li>
                  <li className="flex items-center gap-3 text-sm text-slate-700">
                    <Shield className="w-4 h-4 text-clinical-600" />
                    Standard NDAs protect your conversations
                  </li>
                </ul>
              </div>

              <div className="text-sm text-slate-500">
                By submitting, you agree to our Terms of Service and acknowledge that your 
                application will be reviewed by our team.
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-200">
            {step > 1 ? (
              <Button variant="ghost" onClick={() => setStep(step - 1)}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            ) : (
              <div />
            )}

            {step < 3 ? (
              <Button onClick={handleNext}>
                Continue
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button onClick={handleSubmit} loading={loading}>
                Submit Application
              </Button>
            )}
          </div>
        </Card>

        {/* Benefits Sidebar */}
        <div className="mt-8 grid md:grid-cols-3 gap-4">
          <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-lg">
            <DollarSign className="w-5 h-5 text-clinical-600 flex-shrink-0" />
            <div>
              <div className="font-medium text-slate-900 text-sm">Competitive Pay</div>
              <div className="text-xs text-slate-500">$300-500 per advisory call</div>
            </div>
          </div>
          <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-lg">
            <Clock className="w-5 h-5 text-clinical-600 flex-shrink-0" />
            <div>
              <div className="font-medium text-slate-900 text-sm">Fast Payouts</div>
              <div className="text-xs text-slate-500">2-3 business days via Stripe</div>
            </div>
          </div>
          <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-lg">
            <Shield className="w-5 h-5 text-clinical-600 flex-shrink-0" />
            <div>
              <div className="font-medium text-slate-900 text-sm">Protected</div>
              <div className="text-xs text-slate-500">Standard NDAs included</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
