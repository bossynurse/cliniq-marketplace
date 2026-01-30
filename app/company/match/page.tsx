'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, Search, Star, Lock, Filter } from 'lucide-react';
import { useApp } from '@/context/app-context';
import { Card, Badge, Avatar, Button, Textarea, Select, TagSelect } from '@/components/ui';
import { formatCurrency, cn } from '@/lib/utils';
import { SPECIALTIES, DOMAINS, URGENCY_LEVELS, NurseProfile } from '@/lib/types';
import { mockNurses, mockCompanies } from '@/lib/mock-data';

export default function CompanyMatchPage() {
  const router = useRouter();
  const { currentUser, demoMode, createRequest } = useApp();
  const [step, setStep] = useState<'form' | 'results'>('form');
  const [matchedNurses, setMatchedNurses] = useState<NurseProfile[]>([]);
  
  const [form, setForm] = useState({
    useCase: '',
    targetSpecialties: [] as string[],
    targetDomains: [] as string[],
    urgency: '',
    goals: '',
    budgetRange: '',
  });

  const company = demoMode ? { ...mockCompanies[0], subscriptionStatus: 'active' as const } : currentUser.company;
  const isSubscribed = company?.subscriptionStatus === 'active' || demoMode;

  const updateForm = (field: string, value: string | string[]) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSearch = () => {
    const matches = mockNurses.filter(nurse => {
      if (nurse.status !== 'approved') return false;
      const hasSpecialty = form.targetSpecialties.length === 0 || nurse.specialties.some(s => form.targetSpecialties.includes(s));
      const hasDomain = form.targetDomains.length === 0 || nurse.domains.some(d => form.targetDomains.includes(d));
      return hasSpecialty || hasDomain;
    });
    
    setMatchedNurses(matches.length > 0 ? matches : mockNurses.filter(n => n.status === 'approved').slice(0, 5));
    setStep('results');
    
    if (company) {
      createRequest({
        companyId: company.id,
        companyName: company.name,
        useCase: form.useCase,
        targetSpecialties: form.targetSpecialties,
        targetDomains: form.targetDomains,
        urgency: form.urgency as any,
        goals: form.goals,
        budgetRange: form.budgetRange,
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link href="/company/dashboard" className="inline-flex items-center text-sm text-slate-500 hover:text-slate-700 mb-4">
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back to Dashboard
          </Link>
          <h1 className="font-display text-3xl text-slate-900 mb-2">
            {step === 'form' ? 'Request Expert Match' : 'Matching Experts'}
          </h1>
          <p className="text-slate-600">
            {step === 'form' ? "Tell us about your use case and we'll match you with the right nurses." : `Found ${matchedNurses.length} experts matching your criteria.`}
          </p>
        </div>

        {step === 'form' && (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Card className="p-6 md:p-8">
                <div className="space-y-6">
                  <Textarea label="Describe Your Use Case" placeholder="What clinical feedback do you need? What are you building or validating?" value={form.useCase} onChange={(e) => updateForm('useCase', e.target.value)} helperText="Be specific about the type of feedback you're looking for" />
                  <TagSelect label="Target Nursing Specialties" options={SPECIALTIES} selected={form.targetSpecialties} onChange={(selected) => updateForm('targetSpecialties', selected)} maxSelect={5} />
                  <TagSelect label="Health Tech Domains" options={DOMAINS} selected={form.targetDomains} onChange={(selected) => updateForm('targetDomains', selected)} maxSelect={5} />
                  <div className="grid md:grid-cols-2 gap-4">
                    <Select label="Urgency" options={URGENCY_LEVELS.map(u => ({ value: u.value, label: u.label }))} placeholder="Select urgency" value={form.urgency} onChange={(e) => updateForm('urgency', e.target.value)} />
                    <Select label="Budget Range" options={[{ value: '$300', label: '$300 - Single 60-min call' }, { value: '$500', label: '$500 - Single 90-min call' }, { value: '$1000+', label: '$1,000+ - Multiple sessions' }]} placeholder="Select budget" value={form.budgetRange} onChange={(e) => updateForm('budgetRange', e.target.value)} />
                  </div>
                  <Textarea label="Goals & Expected Outcomes" placeholder="What specific insights or feedback do you hope to gain from this engagement?" value={form.goals} onChange={(e) => updateForm('goals', e.target.value)} />
                  <div className="pt-4">
                    <Button onClick={handleSearch} className="w-full" size="lg">
                      <Search className="w-4 h-4" />
                      Find Matching Experts
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
            <div className="space-y-6">
              <Card className="p-6">
                <h3 className="font-medium text-slate-900 mb-4">How Matching Works</h3>
                <div className="space-y-4">
                  {[{ step: '1', title: 'Submit Request', desc: 'Describe your use case and requirements' }, { step: '2', title: 'Review Matches', desc: 'Browse matched nurse profiles' }, { step: '3', title: 'Book Call', desc: 'Select an expert and schedule' }, { step: '4', title: 'Get Insights', desc: 'Connect and receive feedback' }].map((item) => (
                    <div key={item.step} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-clinical-100 flex items-center justify-center flex-shrink-0">
                        <span className="text-xs font-medium text-clinical-700">{item.step}</span>
                      </div>
                      <div>
                        <div className="text-sm font-medium text-slate-900">{item.title}</div>
                        <div className="text-xs text-slate-500">{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
              <Card className="p-6 bg-clinical-50 border-clinical-100">
                <h3 className="font-medium text-slate-900 mb-2">Expert Network</h3>
                <div className="space-y-2 text-sm text-slate-600">
                  <div className="flex justify-between"><span>Active Experts</span><span className="font-medium text-slate-900">45+</span></div>
                  <div className="flex justify-between"><span>Avg. Experience</span><span className="font-medium text-slate-900">8 years</span></div>
                  <div className="flex justify-between"><span>Avg. Rating</span><span className="font-medium text-slate-900">4.8 / 5</span></div>
                </div>
              </Card>
            </div>
          </div>
        )}

        {step === 'results' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <Button variant="ghost" onClick={() => setStep('form')}><ArrowLeft className="w-4 h-4" />Modify Search</Button>
              <div className="flex items-center gap-2 text-sm text-slate-500"><Filter className="w-4 h-4" />{matchedNurses.length} experts found</div>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {matchedNurses.map((nurse, index) => (
                <NurseCard key={nurse.id} nurse={nurse} isBlurred={!isSubscribed && index > 0} onBook={() => router.push(`/company/book/${nurse.id}`)} />
              ))}
            </div>
            {!isSubscribed && matchedNurses.length > 1 && (
              <Card className="p-6 bg-gradient-to-r from-clinical-50 to-accent-50 border-clinical-200">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center"><Lock className="w-6 h-6 text-clinical-600" /></div>
                  <div className="flex-1">
                    <h3 className="font-medium text-slate-900">Unlock Full Expert Profiles</h3>
                    <p className="text-sm text-slate-600">Subscribe to view complete profiles and book calls with all {matchedNurses.length} matching experts.</p>
                  </div>
                  <Link href="/company/subscribe" className="btn-primary">Subscribe Now</Link>
                </div>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function NurseCard({ nurse, isBlurred, onBook }: { nurse: NurseProfile; isBlurred?: boolean; onBook: () => void }) {
  return (
    <Card className={cn('p-6 relative', isBlurred && 'overflow-hidden')} hover>
      {isBlurred && (
        <div className="absolute inset-0 backdrop-blur-sm bg-white/50 z-10 flex items-center justify-center">
          <div className="text-center"><Lock className="w-8 h-8 text-slate-400 mx-auto mb-2" /><p className="text-sm text-slate-600 font-medium">Subscribe to view</p></div>
        </div>
      )}
      <div className="flex items-start gap-4 mb-4">
        <Avatar name={nurse.name} size="lg" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-medium text-slate-900 truncate">{nurse.name}</h3>
            <Badge variant="success" size="sm">Tier {nurse.tier}</Badge>
          </div>
          <p className="text-sm text-slate-500">{nurse.yearsExperience} years • {nurse.licenseState}</p>
          <div className="flex items-center gap-1 mt-1"><Star className="w-4 h-4 text-amber-400 fill-amber-400" /><span className="text-sm text-slate-600">4.9</span><span className="text-xs text-slate-400">({nurse.completedCalls} calls)</span></div>
        </div>
      </div>
      <p className="text-sm text-slate-600 mb-4 line-clamp-2">{nurse.bio}</p>
      <div className="space-y-3 mb-4">
        <div><div className="text-xs text-slate-500 uppercase tracking-wide mb-1">Specialties</div><div className="flex flex-wrap gap-1">{nurse.specialties.map((s) => (<span key={s} className="tag text-xs">{s}</span>))}</div></div>
        <div><div className="text-xs text-slate-500 uppercase tracking-wide mb-1">Domains</div><div className="flex flex-wrap gap-1">{nurse.domains.slice(0, 3).map((d) => (<span key={d} className="text-xs px-2 py-0.5 bg-slate-100 text-slate-600 rounded">{d}</span>))}</div></div>
      </div>
      <div className="flex items-center justify-between pt-4 border-t border-slate-100">
        <div><div className="text-lg font-display font-semibold text-slate-900">{formatCurrency(nurse.rateHourly60)}</div><div className="text-xs text-slate-500">60-min call</div></div>
        <Button onClick={onBook} disabled={isBlurred}>Book Call<ArrowRight className="w-4 h-4" /></Button>
      </div>
    </Card>
  );
}
