'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, DollarSign, Star, Repeat, CheckCircle2, Building2, Stethoscope } from 'lucide-react';
import { Card, StatCard, Badge } from '@/components/ui';
import { formatCurrency } from '@/lib/utils';
import { mockMetrics } from '@/lib/mock-data';

export default function MetricsPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center text-sm text-slate-500 hover:text-slate-700 mb-4">
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back to Home
          </Link>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="font-display text-3xl text-slate-900">Platform Metrics</h1>
            <Badge variant="info">Demo Data</Badge>
          </div>
          <p className="text-slate-600">Real-time platform performance and engagement statistics.</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard label="Total Paid to Nurses" value={formatCurrency(mockMetrics.totalPaidToNurses)} icon={<DollarSign className="w-5 h-5" />} trend="up" />
          <StatCard label="Engagements Completed" value={mockMetrics.engagementsCompleted} icon={<CheckCircle2 className="w-5 h-5" />} trend="up" />
          <StatCard label="Repeat Booking Rate" value={`${(mockMetrics.repeatBookingRate * 100).toFixed(0)}%`} icon={<Repeat className="w-5 h-5" />} trend="up" />
          <StatCard label="Average Rating" value={mockMetrics.averageRating.toFixed(1)} icon={<Star className="w-5 h-5" />} />
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-clinical-100 flex items-center justify-center">
                <Stethoscope className="w-5 h-5 text-clinical-600" />
              </div>
              <div>
                <h2 className="font-display text-lg text-slate-900">Supply Side</h2>
                <p className="text-sm text-slate-500">Expert Nurse Network</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="p-4 bg-slate-50 rounded-lg">
                <div className="text-2xl font-display font-semibold text-slate-900">{mockMetrics.activeNurses}</div>
                <div className="text-sm text-slate-500">Active Nurses</div>
              </div>
              <div className="p-4 bg-slate-50 rounded-lg">
                <div className="text-2xl font-display font-semibold text-slate-900">{(mockMetrics.nurseRetentionRate * 100).toFixed(0)}%</div>
                <div className="text-sm text-slate-500">Retention Rate</div>
              </div>
            </div>
            <h3 className="font-medium text-slate-900 mb-3">Tier Distribution</h3>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1"><span className="text-slate-600">Tier 3 (7+ years)</span><span className="font-medium text-slate-900">60%</span></div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-clinical-600 rounded-full" style={{ width: '60%' }} /></div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1"><span className="text-slate-600">Tier 2 (3-7 years)</span><span className="font-medium text-slate-900">40%</span></div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-clinical-400 rounded-full" style={{ width: '40%' }} /></div>
              </div>
            </div>
            <h3 className="font-medium text-slate-900 mt-6 mb-3">Top Specialties</h3>
            <div className="flex flex-wrap gap-2">
              {['ICU/Critical Care', 'Informatics', 'Emergency/Trauma', 'Leadership/Admin'].map((s) => (
                <span key={s} className="tag text-xs">{s}</span>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-accent-100 flex items-center justify-center">
                <Building2 className="w-5 h-5 text-accent-600" />
              </div>
              <div>
                <h2 className="font-display text-lg text-slate-900">Demand Side</h2>
                <p className="text-sm text-slate-500">Health Tech Companies</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="p-4 bg-slate-50 rounded-lg">
                <div className="text-2xl font-display font-semibold text-slate-900">{mockMetrics.activeCompanies}</div>
                <div className="text-sm text-slate-500">Active Companies</div>
              </div>
              <div className="p-4 bg-slate-50 rounded-lg">
                <div className="text-2xl font-display font-semibold text-slate-900">{mockMetrics.averageResponseTime}</div>
                <div className="text-sm text-slate-500">Avg. Match Time</div>
              </div>
            </div>
            <h3 className="font-medium text-slate-900 mb-3">Company Stages</h3>
            <div className="space-y-3">
              {[{ stage: 'Series A-B', percent: 45 }, { stage: 'Seed', percent: 30 }, { stage: 'Growth/Enterprise', percent: 25 }].map((item) => (
                <div key={item.stage}>
                  <div className="flex justify-between text-sm mb-1"><span className="text-slate-600">{item.stage}</span><span className="font-medium text-slate-900">{item.percent}%</span></div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-accent-500 rounded-full" style={{ width: `${item.percent}%` }} /></div>
                </div>
              ))}
            </div>
            <h3 className="font-medium text-slate-900 mt-6 mb-3">Top Use Cases</h3>
            <div className="flex flex-wrap gap-2">
              {['EHR Feedback', 'AI/ML Validation', 'Workflow Design', 'Documentation'].map((u) => (
                <span key={u} className="text-xs px-2 py-1 bg-accent-50 text-accent-700 rounded">{u}</span>
              ))}
            </div>
          </Card>
        </div>

        <Card className="p-6 mb-8">
          <h2 className="font-display text-lg text-slate-900 mb-6">Engagement Performance</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center p-4 bg-clinical-50 rounded-xl"><div className="text-3xl font-display font-semibold text-clinical-700 mb-1">156</div><div className="text-sm text-slate-600">Total Calls</div></div>
            <div className="text-center p-4 bg-clinical-50 rounded-xl"><div className="text-3xl font-display font-semibold text-clinical-700 mb-1">68%</div><div className="text-sm text-slate-600">60-min Sessions</div></div>
            <div className="text-center p-4 bg-clinical-50 rounded-xl"><div className="text-3xl font-display font-semibold text-clinical-700 mb-1">32%</div><div className="text-sm text-slate-600">90-min Sessions</div></div>
            <div className="text-center p-4 bg-clinical-50 rounded-xl"><div className="text-3xl font-display font-semibold text-clinical-700 mb-1">98%</div><div className="text-sm text-slate-600">Completion Rate</div></div>
          </div>
          <div className="mt-8 grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-medium text-slate-900 mb-4">Monthly Trend (Simulated)</h3>
              <div className="space-y-3">
                {[{ month: 'Oct 2024', calls: 18, revenue: 6300 }, { month: 'Nov 2024', calls: 24, revenue: 8400 }, { month: 'Dec 2024', calls: 28, revenue: 9800 }, { month: 'Jan 2025', calls: 35, revenue: 12250 }].map((data) => (
                  <div key={data.month} className="flex items-center justify-between py-2 border-b border-slate-100">
                    <span className="text-sm text-slate-600">{data.month}</span>
                    <div className="flex items-center gap-4"><span className="text-sm text-slate-900">{data.calls} calls</span><span className="text-sm font-medium text-clinical-600">{formatCurrency(data.revenue)}</span></div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-medium text-slate-900 mb-4">Feedback Summary</h3>
              <div className="space-y-4">
                {[{ rating: 5, percent: 78 }, { rating: 4, percent: 18 }, { rating: 3, percent: 4 }].map((item) => (
                  <div key={item.rating} className="flex items-center gap-3">
                    <div className="flex items-center gap-1 w-16">{Array.from({ length: item.rating }).map((_, i) => (<Star key={i} className="w-3 h-3 text-amber-400 fill-amber-400" />))}</div>
                    <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-amber-400 rounded-full" style={{ width: `${item.percent}%` }} /></div>
                    <span className="text-sm text-slate-600 w-12 text-right">{item.percent}%</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-slate-50 rounded-lg">
                <p className="text-sm text-slate-600 italic">"Sarah provided incredible insights into our charting workflow. Her specific feedback on the alert fatigue feature was exactly what we needed."</p>
                <p className="text-xs text-slate-500 mt-2">— FlowHealth AI, Jan 2025</p>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-r from-clinical-50 to-accent-50 border-clinical-200">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-xl text-slate-900 mb-1">Ready to get started?</h2>
              <p className="text-slate-600">Join the growing marketplace connecting nurses and health tech.</p>
            </div>
            <div className="flex gap-3">
              <Link href="/nurse/signup" className="btn-secondary">Apply as Nurse</Link>
              <Link href="/company/signup" className="btn-primary">Start as Company</Link>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
