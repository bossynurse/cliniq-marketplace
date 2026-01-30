'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle2, 
  Building2,
  Loader2
} from 'lucide-react';
import { useApp } from '@/context/app-context';
import { Input, Select, Button, Card } from '@/components/ui';
import { COMPANY_STAGES } from '@/lib/types';

export default function CompanySignupPage() {
  const router = useRouter();
  const { registerCompany, demoMode } = useApp();
  const [loading, setLoading] = useState(false);
  
  const [form, setForm] = useState({
    name: '',
    website: '',
    stage: '',
    productType: '',
    contactEmail: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const updateForm = (field: string, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.name.trim()) newErrors.name = 'Company name is required';
    if (!form.website.trim()) newErrors.website = 'Website is required';
    if (!form.stage) newErrors.stage = 'Company stage is required';
    if (!form.productType.trim()) newErrors.productType = 'Product type is required';
    if (!form.contactEmail.trim()) newErrors.contactEmail = 'Contact email is required';
    if (form.contactEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.contactEmail)) {
      newErrors.contactEmail = 'Please enter a valid email';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validate()) return;
    
    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    registerCompany({
      name: form.name,
      website: form.website,
      stage: form.stage as any,
      productType: form.productType,
      contactEmail: form.contactEmail,
    });
    
    setLoading(false);
    
    // Redirect to subscription page
    router.push('/company/subscribe');
  };

  return (
    <div className="min-h-[80vh] py-12 px-4">
      <div className="max-w-xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link 
            href="/" 
            className="inline-flex items-center text-sm text-slate-500 hover:text-slate-700 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back to Home
          </Link>
          <h1 className="font-display text-3xl text-slate-900 mb-2">Get Started with ClinIQ</h1>
          <p className="text-slate-600">
            Connect with vetted nurse experts to get authentic clinical insights for your health tech product.
          </p>
        </div>

        {/* Form Card */}
        <Card className="p-6 md:p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-clinical-100 flex items-center justify-center">
                <Building2 className="w-5 h-5 text-clinical-600" />
              </div>
              <div>
                <h2 className="font-display text-xl text-slate-900">Company Information</h2>
                <p className="text-sm text-slate-500">Tell us about your company</p>
              </div>
            </div>

            <Input
              label="Company Name"
              placeholder="Acme Health Tech"
              value={form.name}
              onChange={(e) => updateForm('name', e.target.value)}
              error={errors.name}
            />

            <Input
              label="Website"
              placeholder="https://yourcompany.com"
              value={form.website}
              onChange={(e) => updateForm('website', e.target.value)}
              error={errors.website}
            />

            <Select
              label="Company Stage"
              options={COMPANY_STAGES.map(s => ({ value: s.value, label: s.label }))}
              placeholder="Select stage"
              value={form.stage}
              onChange={(e) => updateForm('stage', e.target.value)}
              error={errors.stage}
            />

            <Input
              label="Product Type"
              placeholder="e.g., Clinical workflow orchestration, AI documentation assistant"
              value={form.productType}
              onChange={(e) => updateForm('productType', e.target.value)}
              error={errors.productType}
              helperText="Briefly describe what your product does"
            />

            <Input
              label="Contact Email"
              type="email"
              placeholder="product@yourcompany.com"
              value={form.contactEmail}
              onChange={(e) => updateForm('contactEmail', e.target.value)}
              error={errors.contactEmail}
            />

            <div className="pt-4">
              <Button type="submit" className="w-full" loading={loading}>
                Continue to Subscription
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>

            <p className="text-xs text-slate-500 text-center">
              By continuing, you agree to our Terms of Service and Privacy Policy.
            </p>
          </form>
        </Card>

        {/* Benefits */}
        <div className="mt-8 grid grid-cols-1 gap-4">
          <div className="flex items-start gap-3 p-4 bg-clinical-50 rounded-lg border border-clinical-100">
            <CheckCircle2 className="w-5 h-5 text-clinical-600 flex-shrink-0 mt-0.5" />
            <div>
              <div className="font-medium text-slate-900 text-sm">Vetted Expert Network</div>
              <div className="text-xs text-slate-600">
                Access to Tier 2-3 nurses with 3+ years of clinical experience
              </div>
            </div>
          </div>
          <div className="flex items-start gap-3 p-4 bg-clinical-50 rounded-lg border border-clinical-100">
            <CheckCircle2 className="w-5 h-5 text-clinical-600 flex-shrink-0 mt-0.5" />
            <div>
              <div className="font-medium text-slate-900 text-sm">Managed Matching</div>
              <div className="text-xs text-slate-600">
                We match you with the right nurses based on your specific use case
              </div>
            </div>
          </div>
          <div className="flex items-start gap-3 p-4 bg-clinical-50 rounded-lg border border-clinical-100">
            <CheckCircle2 className="w-5 h-5 text-clinical-600 flex-shrink-0 mt-0.5" />
            <div>
              <div className="font-medium text-slate-900 text-sm">Streamlined Process</div>
              <div className="text-xs text-slate-600">
                NDAs, scheduling, and payments all handled by the platform
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
