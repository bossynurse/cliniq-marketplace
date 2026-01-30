'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Search,
  Users,
  Calendar,
  DollarSign,
  Plus,
  ArrowRight,
  CheckCircle2,
  Clock,
  Star,
  AlertCircle,
  Building2,
  TrendingUp
} from 'lucide-react';
import { useApp } from '@/context/app-context';
import { Card, Badge, Avatar, Button, StatCard, EmptyState } from '@/components/ui';
import { formatCurrency, formatDate, cn } from '@/lib/utils';
import { Engagement } from '@/lib/types';
import { mockCompanies, mockEngagements, mockNurses } from '@/lib/mock-data';

export default function CompanyDashboardPage() {
  const { currentUser, demoMode } = useApp();
  const [activeTab, setActiveTab] = useState<'active' | 'completed'>('active');

  const company = demoMode 
    ? { ...mockCompanies[0], subscriptionStatus: 'active' as const }
    : currentUser.company;

  if (!company && !demoMode) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Card className="p-8 text-center max-w-md">
          <AlertCircle className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h2 className="font-display text-xl text-slate-900 mb-2">Access Required</h2>
          <p className="text-slate-600 mb-6">Please sign up and subscribe to access the dashboard.</p>
          <div className="flex gap-3 justify-center">
            <Link href="/company/signup" className="btn-primary">Get Started</Link>
            <Link href="/" className="btn-secondary">Go Home</Link>
          </div>
        </Card>
      </div>
    );
  }

  if (company?.subscriptionStatus !== 'active' && !demoMode) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Card className="p-8 text-center max-w-md">
          <AlertCircle className="w-12 h-12 text-amber-400 mx-auto mb-4" />
          <h2 className="font-display text-xl text-slate-900 mb-2">Subscription Required</h2>
          <p className="text-slate-600 mb-6">Activate your subscription to access the expert network.</p>
          <Link href="/company/subscribe" className="btn-primary">Activate Subscription</Link>
        </Card>
      </div>
    );
  }

  const companyEngagements = demoMode
    ? mockEngagements.filter(e => e.companyId === mockCompanies[0].id)
    : mockEngagements.filter(e => e.companyId === company?.id);

  const activeEngagements = companyEngagements.filter(e => e.status === 'requested' || e.status === 'scheduled');
  const completedEngagements = companyEngagements.filter(e => e.status === 'completed');

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-clinical-500 to-clinical-700 flex items-center justify-center">
              <Building2 className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="font-display text-2xl text-slate-900">{company?.name}</h1>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="success">Active Subscription</Badge>
                <span className="text-sm text-slate-500">{company?.productType}</span>
              </div>
            </div>
          </div>
          <Link href="/company/match" className="btn-primary">
            <Plus className="w-4 h-4" />
            Request Expert Match
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard label="Total Spent" value={formatCurrency(company?.totalSpent || 0)} icon={<DollarSign className="w-5 h-5" />} />
          <StatCard label="Calls Completed" value={company?.engagementsCompleted || 0} icon={<CheckCircle2 className="w-5 h-5" />} />
          <StatCard label="Active Engagements" value={activeEngagements.length} icon={<Clock className="w-5 h-5" />} />
          <StatCard label="Experts Accessed" value={new Set(companyEngagements.map(e => e.nurseId)).size} icon={<Users className="w-5 h-5" />} />
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-6">
              <h2 className="font-display text-lg text-slate-900 mb-4">Quick Actions</h2>
              <div className="grid sm:grid-cols-3 gap-4">
                <Link href="/company/match" className="flex items-center gap-3 p-4 bg-clinical-50 hover:bg-clinical-100 rounded-xl transition-colors group">
                  <div className="w-10 h-10 rounded-lg bg-clinical-100 flex items-center justify-center group-hover:bg-clinical-200 transition-colors">
                    <Search className="w-5 h-5 text-clinical-600" />
                  </div>
                  <div>
                    <div className="font-medium text-slate-900 text-sm">Find Expert</div>
                    <div className="text-xs text-slate-500">Search our network</div>
                  </div>
                </Link>
                <Link href="/company/match" className="flex items-center gap-3 p-4 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors group">
                  <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center group-hover:bg-slate-200 transition-colors">
                    <Calendar className="w-5 h-5 text-slate-600" />
                  </div>
                  <div>
                    <div className="font-medium text-slate-900 text-sm">Book Call</div>
                    <div className="text-xs text-slate-500">Schedule session</div>
                  </div>
                </Link>
                <Link href="/metrics" className="flex items-center gap-3 p-4 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors group">
                  <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center group-hover:bg-slate-200 transition-colors">
                    <TrendingUp className="w-5 h-5 text-slate-600" />
                  </div>
                  <div>
                    <div className="font-medium text-slate-900 text-sm">View Metrics</div>
                    <div className="text-xs text-slate-500">Platform stats</div>
                  </div>
                </Link>
              </div>
            </Card>

            <div className="flex gap-1 bg-white rounded-lg p-1 shadow-sm border border-slate-200">
              {[
                { id: 'active', label: 'Active', count: activeEngagements.length },
                { id: 'completed', label: 'Completed', count: completedEngagements.length },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={cn(
                    'flex-1 px-4 py-2 rounded-md text-sm font-medium transition-all',
                    activeTab === tab.id ? 'bg-clinical-600 text-white' : 'text-slate-600 hover:bg-slate-50'
                  )}
                >
                  {tab.label}
                  {tab.count > 0 && (
                    <span className={cn('ml-2 px-1.5 py-0.5 rounded-full text-xs', activeTab === tab.id ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600')}>
                      {tab.count}
                    </span>
                  )}
                </button>
              ))}
            </div>

            <div className="space-y-4">
              {activeTab === 'active' && (
                activeEngagements.length === 0 ? (
                  <Card>
                    <EmptyState
                      icon={<Search className="w-6 h-6" />}
                      title="No active engagements"
                      description="Request an expert match to get started with your first advisory call."
                      action={<Link href="/company/match" className="btn-primary">Request Match</Link>}
                    />
                  </Card>
                ) : (
                  activeEngagements.map((engagement) => (
                    <CompanyEngagementCard key={engagement.id} engagement={engagement} />
                  ))
                )
              )}
              {activeTab === 'completed' && (
                completedEngagements.length === 0 ? (
                  <Card>
                    <EmptyState icon={<CheckCircle2 className="w-6 h-6" />} title="No completed calls yet" description="Your completed advisory calls will appear here." />
                  </Card>
                ) : (
                  completedEngagements.map((engagement) => (
                    <CompanyEngagementCard key={engagement.id} engagement={engagement} showFeedback />
                  ))
                )
              )}
            </div>
          </div>

          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="font-medium text-slate-900 mb-4">Subscription</h3>
              <div className="bg-clinical-50 rounded-lg p-4 mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-slate-600">Status</span>
                  <Badge variant="success">Active</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Monthly cost</span>
                  <span className="font-medium text-slate-900">$1,500</span>
                </div>
              </div>
              <p className="text-xs text-slate-500">Next billing: {formatDate(new Date(Date.now() + 30 * 24 * 60 * 60 * 1000))}</p>
            </Card>

            <Card className="p-6">
              <h3 className="font-medium text-slate-900 mb-4">Featured Experts</h3>
              <div className="space-y-3">
                {mockNurses.slice(0, 3).map((nurse) => (
                  <Link key={nurse.id} href={`/company/book/${nurse.id}`} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                    <Avatar name={nurse.name} size="sm" />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-slate-900 truncate">{nurse.name}</div>
                      <div className="text-xs text-slate-500">{nurse.specialties[0]}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400" />
                  </Link>
                ))}
              </div>
              <Link href="/company/match" className="block text-center text-sm text-clinical-600 hover:text-clinical-700 font-medium mt-4">
                View All Experts →
              </Link>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-clinical-50 to-white border-clinical-100">
              <h3 className="font-medium text-slate-900 mb-2">Need help?</h3>
              <p className="text-sm text-slate-600 mb-4">Our team can help you find the perfect expert match for your use case.</p>
              <Button variant="secondary" size="sm" className="w-full">Contact Support</Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

function CompanyEngagementCard({ engagement, showFeedback = false }: { engagement: Engagement; showFeedback?: boolean }) {
  const nurse = mockNurses.find(n => n.id === engagement.nurseId);
  
  return (
    <Card className="p-6" hover>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <Avatar name={engagement.nurseName} size="md" />
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-medium text-slate-900">{engagement.nurseName}</h3>
              <Badge variant={engagement.status === 'completed' ? 'success' : engagement.status === 'scheduled' ? 'info' : 'warning'}>
                {engagement.status}
              </Badge>
            </div>
            <p className="text-sm text-slate-500">{nurse?.specialties.slice(0, 2).join(', ')}</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-lg font-display font-semibold text-slate-900">{formatCurrency(engagement.totalAmount)}</div>
          <div className="text-xs text-slate-500">{engagement.duration} minutes</div>
        </div>
      </div>

      <div className="bg-slate-50 rounded-lg p-3 mb-4">
        <div className="text-xs text-slate-500 uppercase tracking-wide mb-1">Use Case</div>
        <p className="text-sm text-slate-700">{engagement.useCase}</p>
      </div>

      {engagement.scheduledDate && (
        <div className="flex items-center gap-2 text-sm text-slate-600 mb-4">
          <Calendar className="w-4 h-4" />
          {formatDate(engagement.scheduledDate)} at {engagement.scheduledTime}
        </div>
      )}

      {showFeedback && engagement.feedback && (
        <div className="border-t border-slate-100 pt-4 mt-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className={cn('w-4 h-4', star <= engagement.feedback!.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-200')} />
              ))}
            </div>
          </div>
          {engagement.feedback.comments && <p className="text-sm text-slate-600 italic">"{engagement.feedback.comments}"</p>}
        </div>
      )}

      {engagement.status === 'scheduled' && (
        <div className="flex gap-3 mt-4 pt-4 border-t border-slate-100">
          <Button variant="primary" className="flex-1">Join Call</Button>
          <Button variant="secondary" className="flex-1">Reschedule</Button>
        </div>
      )}
    </Card>
  );
}
