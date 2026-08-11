'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Stethoscope, 
  Building2, 
  Phone, 
  ClipboardCheck, 
  Users, 
  Shield, 
  CreditCard,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Clock,
  Star
} from 'lucide-react';
import { useApp } from '@/context/app-context';
import { Badge, Card, Avatar } from '@/components/ui';
import { formatCurrency } from '@/lib/utils';
import { mockNurses, mockMetrics } from '@/lib/mock-data';

export default function LandingPage() {
  const { demoMode } = useApp();

  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-clinical-50/50 to-white">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-50" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 lg:pt-24 lg:pb-32">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-clinical-200 shadow-sm mb-4 animate-fade-in">
              <Sparkles className="w-4 h-4 text-clinical-600" />
              <span className="text-sm font-medium text-clinical-700">Vetted Tier 2-3 Nurses (3+ Years)</span>
            </div>
            {/* Live build contact */}
<p className="text-sm font-bold text-[#8B0000] mb-8 animate-fade-in">
  To learn more about the LIVE build, email us at{' '}
  <a href="mailto:support@thebossynurse.com" className="underline underline-offset-2 hover:opacity-80">
    support@thebossynurse.com
  </a>
  .
</p>

            {/* Headline */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-slate-900 leading-tight mb-6 animate-slide-up">
              Nurse-led insights that{' '}
              <span className="gradient-text">transform health tech</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto mb-10 animate-slide-up animate-delay-100">
              Connecting healthtech companies with vetted nurses for expert clinical advisory engagements. 
              Get authentic insights that shape better products.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up animate-delay-200">
              <Link 
                href="/nurse/signup" 
                className="group w-full sm:w-auto btn-secondary text-base py-3.5 px-8"
              >
                <Stethoscope className="w-5 h-5 mr-2" />
                I'm a Nurse
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                href="/company/signup" 
                className="group w-full sm:w-auto btn-primary text-base py-3.5 px-8"
              >
                <Building2 className="w-5 h-5 mr-2" />
                I'm a Company
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center justify-center gap-6 mt-12 text-sm text-slate-500 animate-fade-in animate-delay-300">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-clinical-500" />
                <span>Standard NDAs</span>
              </div>
              <div className="flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-clinical-500" />
                <span>Stripe Connect Payments</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-clinical-500" />
                <span>Vetted Experts</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engagement Types */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-heading mb-4">Three ways to engage</h2>
            <p className="subheading max-w-2xl mx-auto">
              From quick advisory calls to ongoing partnerships, find the right level of engagement for your needs.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Advisory Calls - MVP */}
            <Card className="relative p-8 border-2 border-clinical-200 bg-gradient-to-br from-clinical-50/50 to-white" hover>
              <div className="absolute top-4 right-4">
                <Badge variant="success" size="md">MVP</Badge>
              </div>
              <div className="w-12 h-12 rounded-xl bg-clinical-100 flex items-center justify-center mb-6">
                <Phone className="w-6 h-6 text-clinical-600" />
              </div>
              <h3 className="font-display text-xl text-slate-900 mb-2">Advisory Calls</h3>
              <p className="text-slate-600 mb-4">
                60 or 90-minute video calls with vetted nurses. Get direct feedback on workflows, features, and product concepts.
              </p>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-2xl font-display font-semibold text-clinical-700">$300-500</span>
                <span className="text-slate-500">/call</span>
              </div>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-clinical-500" />
                  Matched to your use case
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-clinical-500" />
                  Scheduling handled
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-clinical-500" />
                  NDA included
                </li>
              </ul>
            </Card>

            {/* Workflow Audits - Next */}
            <Card className="relative p-8 opacity-75" hover>
              <div className="absolute top-4 right-4">
                <Badge variant="info" size="md">Coming Soon</Badge>
              </div>
              <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center mb-6">
                <ClipboardCheck className="w-6 h-6 text-slate-500" />
              </div>
              <h3 className="font-display text-xl text-slate-900 mb-2">Workflow Audits</h3>
              <p className="text-slate-600 mb-4">
                Deep-dive reviews of your documentation, workflows, or product mockups with detailed written feedback.
              </p>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-2xl font-display font-semibold text-slate-500">$1,500+</span>
                <span className="text-slate-500">/audit</span>
              </div>
              <ul className="space-y-2 text-sm text-slate-500">
                <li className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Multi-day engagement
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Written deliverables
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Presentation option
                </li>
              </ul>
            </Card>

            {/* Retainers - Scale */}
            <Card className="relative p-8 opacity-75" hover>
              <div className="absolute top-4 right-4">
                <Badge variant="default" size="md">Future</Badge>
              </div>
              <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center mb-6">
                <Users className="w-6 h-6 text-slate-500" />
              </div>
              <h3 className="font-display text-xl text-slate-900 mb-2">Retainers</h3>
              <p className="text-slate-600 mb-4">
                Ongoing advisory relationships with dedicated nurse experts embedded in your product development cycle.
              </p>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-2xl font-display font-semibold text-slate-500">Custom</span>
                <span className="text-slate-500">/month</span>
              </div>
              <ul className="space-y-2 text-sm text-slate-500">
                <li className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Dedicated expert
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Weekly touchpoints
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Priority access
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-heading mb-4">Simple, streamlined process</h2>
            <p className="subheading max-w-2xl mx-auto">
              From subscription to insights in days, not weeks.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Subscribe',
                description: 'Companies subscribe for $1,500/month to access the vetted nurse pool.',
              },
              {
                step: '02',
                title: 'Request Match',
                description: 'Describe your use case, target specialties, and goals.',
              },
              {
                step: '03',
                title: 'Book Call',
                description: 'Review matched profiles and schedule your advisory call.',
              },
              {
                step: '04',
                title: 'Get Insights',
                description: 'Connect via video, get feedback, and iterate on your product.',
              },
            ].map((item, index) => (
              <div key={item.step} className="relative">
                {index < 3 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-clinical-200 to-transparent -translate-x-1/2" />
                )}
                <div className="text-center">
                  <div className="w-16 h-16 rounded-2xl bg-white border-2 border-clinical-200 flex items-center justify-center mx-auto mb-4 shadow-sm">
                    <span className="font-display text-2xl text-clinical-600">{item.step}</span>
                  </div>
                  <h3 className="font-display text-lg text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Nurses */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-heading mb-4">Meet our expert nurses</h2>
            <p className="subheading max-w-2xl mx-auto">
              Vetted clinical professionals with deep expertise in healthcare workflows and technology.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {mockNurses.slice(0, 3).map((nurse) => (
              <Card key={nurse.id} className="p-6" hover>
                <div className="flex items-start gap-4 mb-4">
                  <Avatar name={nurse.name} size="lg" />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-slate-900 truncate">{nurse.name}</h3>
                    <p className="text-sm text-slate-500">{nurse.yearsExperience} years experience</p>
                    <Badge variant="success" size="sm" className="mt-1">Tier {nurse.tier}</Badge>
                  </div>
                </div>
                
                <p className="text-sm text-slate-600 mb-4 line-clamp-3">{nurse.bio}</p>
                
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {nurse.specialties.slice(0, 2).map((specialty) => (
                    <span key={specialty} className="tag text-xs">{specialty}</span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-1 text-sm text-slate-500">
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                    <span>4.9</span>
                  </div>
                  <span className="text-sm font-medium text-clinical-600">
                    {nurse.completedCalls} calls completed
                  </span>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/company/signup" className="btn-secondary">
              View Full Expert Pool
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-clinical-900 to-clinical-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl mb-4">Platform at a glance</h2>
            <p className="text-clinical-200 max-w-2xl mx-auto">
              Building the bridge between clinical expertise and health technology innovation.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="font-display text-4xl md:text-5xl mb-2">{formatCurrency(mockMetrics.totalPaidToNurses)}</div>
              <div className="text-clinical-300 text-sm">Paid to Nurses</div>
            </div>
            <div className="text-center">
              <div className="font-display text-4xl md:text-5xl mb-2">{mockMetrics.engagementsCompleted}</div>
              <div className="text-clinical-300 text-sm">Calls Completed</div>
            </div>
            <div className="text-center">
              <div className="font-display text-4xl md:text-5xl mb-2">{(mockMetrics.repeatBookingRate * 100).toFixed(0)}%</div>
              <div className="text-clinical-300 text-sm">Repeat Bookings</div>
            </div>
            <div className="text-center">
              <div className="font-display text-4xl md:text-5xl mb-2">{mockMetrics.averageRating}</div>
              <div className="text-clinical-300 text-sm">Average Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* For Nurses CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="success" size="md" className="mb-4">For Nurses</Badge>
              <h2 className="section-heading mb-4">
                Turn your clinical expertise into income
              </h2>
              <p className="subheading mb-6">
                Join our vetted network of nurse advisors earning $300-500 per advisory call. 
                Help shape the future of health technology while getting paid for your expertise.
              </p>
              
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-clinical-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4 text-clinical-600" />
                  </div>
                  <div>
                    <strong className="text-slate-900">Competitive Rates</strong>
                    <p className="text-sm text-slate-600">$300/hr for 60-min calls, $500 for 90-min deep dives</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-clinical-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4 text-clinical-600" />
                  </div>
                  <div>
                    <strong className="text-slate-900">Flexible Schedule</strong>
                    <p className="text-sm text-slate-600">Set your own availability and accept requests that fit</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-clinical-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4 text-clinical-600" />
                  </div>
                  <div>
                    <strong className="text-slate-900">Fast Payouts</strong>
                    <p className="text-sm text-slate-600">Stripe Connect payments within 2-3 business days</p>
                  </div>
                </li>
              </ul>

              <Link href="/nurse/signup" className="btn-primary">
                Apply to Join
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-clinical-200 to-accent-100 rounded-3xl transform rotate-3" />
              <div className="relative bg-white rounded-2xl shadow-xl p-8 border border-slate-200">
                <div className="flex items-center gap-3 mb-6">
                  <Avatar name="Sarah Chen" size="lg" />
                  <div>
                    <div className="font-medium text-slate-900">Sarah Chen, RN, BSN</div>
                    <div className="text-sm text-slate-500">ICU/Critical Care • 8 years</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="p-4 bg-clinical-50 rounded-xl text-center">
                    <div className="font-display text-2xl text-clinical-700">$4,250</div>
                    <div className="text-xs text-slate-600">Earned to Date</div>
                  </div>
                  <div className="p-4 bg-clinical-50 rounded-xl text-center">
                    <div className="font-display text-2xl text-clinical-700">15</div>
                    <div className="text-xs text-slate-600">Calls Completed</div>
                  </div>
                </div>
                <div className="text-sm text-slate-600 italic">
                  "I love sharing my clinical perspective with companies building tools nurses actually use. 
                  It's rewarding to know my feedback shapes real products."
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="section-heading mb-4">Ready to get started?</h2>
          <p className="subheading mb-8">
            Whether you're a nurse with expertise to share or a company seeking clinical insights, 
            ClinIQ makes the connection seamless.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/nurse/signup" className="w-full sm:w-auto btn-secondary text-base py-3.5 px-8">
              <Stethoscope className="w-5 h-5 mr-2" />
              Apply as Nurse Expert
            </Link>
            <Link href="/company/signup" className="w-full sm:w-auto btn-primary text-base py-3.5 px-8">
              <Building2 className="w-5 h-5 mr-2" />
              Start Company Trial
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
