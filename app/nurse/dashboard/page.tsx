'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Calendar,
  DollarSign,
  Clock,
  CheckCircle2,
  XCircle,
  Phone,
  Settings,
  Bell,
  ArrowRight,
  TrendingUp,
  Star,
  AlertCircle
} from 'lucide-react';
import { useApp } from '@/context/app-context';
import { Card, Badge, Avatar, Button, ProgressBar, StatCard, EmptyState } from '@/components/ui';
import { formatCurrency, formatDate, getStatusColor, cn } from '@/lib/utils';
import { Engagement } from '@/lib/types';
import { mockNurses, mockEngagements } from '@/lib/mock-data';

export default function NurseDashboardPage() {
  const router = useRouter();
  const { currentUser, demoMode, updateEngagement } = useApp();
  const [activeTab, setActiveTab] = useState<'requests' | 'upcoming' | 'completed'>('requests');

  // In demo mode, use mock data
  const nurse = demoMode 
    ? { ...mockNurses[0], status: 'approved' as const }
    : currentUser.nurse;

  // Redirect if not authenticated
  if (!nurse && !demoMode) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Card className="p-8 text-center max-w-md">
          <AlertCircle className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h2 className="font-display text-xl text-slate-900 mb-2">Access Required</h2>
          <p className="text-slate-600 mb-6">
            Please sign up or enable Demo Mode to access the dashboard.
          </p>
          <div className="flex gap-3 justify-center">
            <Link href="/nurse/signup" className="btn-primary">
              Sign Up
            </Link>
            <Link href="/" className="btn-secondary">
              Go Home
            </Link>
          </div>
        </Card>
      </div>
    );
  }

  // Get engagements for this nurse
  const nurseEngagements = demoMode
    ? mockEngagements.filter(e => e.nurseId === mockNurses[0].id)
    : mockEngagements.filter(e => e.nurseId === nurse?.id);

  const requestedEngagements = nurseEngagements.filter(e => e.status === 'requested');
  const scheduledEngagements = nurseEngagements.filter(e => e.status === 'scheduled');
  const completedEngagements = nurseEngagements.filter(e => e.status === 'completed');

  const handleAcceptRequest = (engagementId: string) => {
    updateEngagement(engagementId, { 
      status: 'scheduled',
      scheduledDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
      scheduledTime: '10:00 AM'
    });
  };

  const handleDeclineRequest = (engagementId: string) => {
    updateEngagement(engagementId, { status: 'cancelled' });
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <Avatar name={nurse?.name || ''} size="xl" />
            <div>
              <h1 className="font-display text-2xl text-slate-900">{nurse?.name}</h1>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="success">Tier {nurse?.tier}</Badge>
                <span className="text-sm text-slate-500">
                  {nurse?.yearsExperience} years • {nurse?.licenseState}
                </span>
              </div>
            </div>
          </div>
          <div className="flex gap-3">
            <Button variant="secondary" size="sm">
              <Settings className="w-4 h-4" />
              Settings
            </Button>
            <Button variant="secondary" size="sm">
              <Bell className="w-4 h-4" />
              Notifications
            </Button>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard
            label="Total Earnings"
            value={formatCurrency(nurse?.totalEarnings || 0)}
            icon={<DollarSign className="w-5 h-5" />}
            trend="up"
          />
          <StatCard
            label="Calls Completed"
            value={nurse?.completedCalls || 0}
            icon={<Phone className="w-5 h-5" />}
          />
          <StatCard
            label="Pending Requests"
            value={requestedEngagements.length}
            icon={<Clock className="w-5 h-5" />}
          />
          <StatCard
            label="Average Rating"
            value="4.9"
            icon={<Star className="w-5 h-5" />}
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Tabs */}
            <div className="flex gap-1 bg-white rounded-lg p-1 shadow-sm border border-slate-200">
              {[
                { id: 'requests', label: 'Requests', count: requestedEngagements.length },
                { id: 'upcoming', label: 'Upcoming', count: scheduledEngagements.length },
                { id: 'completed', label: 'Completed', count: completedEngagements.length },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={cn(
                    'flex-1 px-4 py-2 rounded-md text-sm font-medium transition-all',
                    activeTab === tab.id
                      ? 'bg-clinical-600 text-white'
                      : 'text-slate-600 hover:bg-slate-50'
                  )}
                >
                  {tab.label}
                  {tab.count > 0 && (
                    <span className={cn(
                      'ml-2 px-1.5 py-0.5 rounded-full text-xs',
                      activeTab === tab.id
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-100 text-slate-600'
                    )}>
                      {tab.count}
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* Engagement Cards */}
            <div className="space-y-4">
              {activeTab === 'requests' && (
                <>
                  {requestedEngagements.length === 0 ? (
                    <Card>
                      <EmptyState
                        icon={<Phone className="w-6 h-6" />}
                        title="No pending requests"
                        description="You'll see new advisory call requests here when companies match with your expertise."
                      />
                    </Card>
                  ) : (
                    requestedEngagements.map((engagement) => (
                      <EngagementCard
                        key={engagement.id}
                        engagement={engagement}
                        onAccept={() => handleAcceptRequest(engagement.id)}
                        onDecline={() => handleDeclineRequest(engagement.id)}
                        showActions
                      />
                    ))
                  )}
                </>
              )}

              {activeTab === 'upcoming' && (
                <>
                  {scheduledEngagements.length === 0 ? (
                    <Card>
                      <EmptyState
                        icon={<Calendar className="w-6 h-6" />}
                        title="No upcoming calls"
                        description="Accept requests to see your scheduled advisory calls here."
                      />
                    </Card>
                  ) : (
                    scheduledEngagements.map((engagement) => (
                      <EngagementCard
                        key={engagement.id}
                        engagement={engagement}
                      />
                    ))
                  )}
                </>
              )}

              {activeTab === 'completed' && (
                <>
                  {completedEngagements.length === 0 ? (
                    <Card>
                      <EmptyState
                        icon={<CheckCircle2 className="w-6 h-6" />}
                        title="No completed calls yet"
                        description="Your completed advisory calls will appear here."
                      />
                    </Card>
                  ) : (
                    completedEngagements.map((engagement) => (
                      <EngagementCard
                        key={engagement.id}
                        engagement={engagement}
                        showFeedback
                      />
                    ))
                  )}
                </>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Profile Completeness */}
            <Card className="p-6">
              <h3 className="font-medium text-slate-900 mb-4">Profile Completeness</h3>
              <ProgressBar value={nurse?.profileCompleteness || 0} showLabel />
              <div className="mt-4 space-y-2">
                {(nurse?.profileCompleteness || 0) < 100 && (
                  <>
                    {!nurse?.bio && (
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                        Add a bio
                      </div>
                    )}
                    {(!nurse?.availability || nurse.availability.length === 0) && (
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                        Set your availability
                      </div>
                    )}
                  </>
                )}
              </div>
            </Card>

            {/* Rate Settings */}
            <Card className="p-6">
              <h3 className="font-medium text-slate-900 mb-4">Your Rates</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div>
                    <div className="text-sm font-medium text-slate-900">60-minute call</div>
                    <div className="text-xs text-slate-500">Standard advisory session</div>
                  </div>
                  <div className="text-lg font-display font-semibold text-clinical-600">
                    {formatCurrency(nurse?.rateHourly60 || 300)}
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div>
                    <div className="text-sm font-medium text-slate-900">90-minute call</div>
                    <div className="text-xs text-slate-500">Deep-dive session</div>
                  </div>
                  <div className="text-lg font-display font-semibold text-clinical-600">
                    {formatCurrency(nurse?.rateHourly90 || 500)}
                  </div>
                </div>
              </div>
              <p className="text-xs text-slate-500 mt-3">
                Rates are set at platform standard. Custom rates coming soon.
              </p>
            </Card>

            {/* Specialties */}
            <Card className="p-6">
              <h3 className="font-medium text-slate-900 mb-4">Your Expertise</h3>
              <div className="space-y-3">
                <div>
                  <div className="text-xs text-slate-500 uppercase tracking-wide mb-2">Specialties</div>
                  <div className="flex flex-wrap gap-1.5">
                    {nurse?.specialties.map((s) => (
                      <span key={s} className="tag text-xs">{s}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500 uppercase tracking-wide mb-2">Domains</div>
                  <div className="flex flex-wrap gap-1.5">
                    {nurse?.domains.map((d) => (
                      <span key={d} className="tag-accent text-xs">{d}</span>
                    ))}
                  </div>
                </div>
              </div>
            </Card>

            {/* Availability Preview */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium text-slate-900">Availability</h3>
                <Button variant="ghost" size="sm">
                  <Calendar className="w-4 h-4" />
                  Edit
                </Button>
              </div>
              {nurse?.availability && nurse.availability.length > 0 ? (
                <div className="space-y-2">
                  {nurse.availability.slice(0, 3).map((slot) => (
                    <div 
                      key={slot.id}
                      className="flex items-center justify-between text-sm p-2 bg-slate-50 rounded"
                    >
                      <span className="text-slate-700">{slot.date}</span>
                      <span className="text-slate-500">{slot.startTime} - {slot.endTime}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-500">No availability set. Add your available times to receive requests.</p>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

// Engagement Card Component
function EngagementCard({ 
  engagement, 
  onAccept, 
  onDecline,
  showActions = false,
  showFeedback = false 
}: { 
  engagement: Engagement;
  onAccept?: () => void;
  onDecline?: () => void;
  showActions?: boolean;
  showFeedback?: boolean;
}) {
  return (
    <Card className="p-6" hover>
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-medium text-slate-900">{engagement.companyName}</h3>
            <Badge 
              variant={
                engagement.status === 'completed' ? 'success' :
                engagement.status === 'scheduled' ? 'info' :
                'warning'
              }
            >
              {engagement.status}
            </Badge>
          </div>
          <p className="text-sm text-slate-500">{engagement.useCase}</p>
        </div>
        <div className="text-right">
          <div className="text-lg font-display font-semibold text-clinical-600">
            {formatCurrency(engagement.nursePayout)}
          </div>
          <div className="text-xs text-slate-500">
            {engagement.duration} minutes
          </div>
        </div>
      </div>

      <div className="bg-slate-50 rounded-lg p-3 mb-4">
        <div className="text-xs text-slate-500 uppercase tracking-wide mb-1">Goals</div>
        <p className="text-sm text-slate-700">{engagement.goals}</p>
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
                <Star 
                  key={star}
                  className={cn(
                    'w-4 h-4',
                    star <= engagement.feedback!.rating 
                      ? 'text-amber-400 fill-amber-400' 
                      : 'text-slate-200'
                  )}
                />
              ))}
            </div>
            {engagement.feedback.wouldRecommend && (
              <Badge variant="success" size="sm">Would recommend</Badge>
            )}
          </div>
          {engagement.feedback.comments && (
            <p className="text-sm text-slate-600 italic">"{engagement.feedback.comments}"</p>
          )}
        </div>
      )}

      {showActions && (
        <div className="flex gap-3 mt-4 pt-4 border-t border-slate-100">
          <Button 
            variant="primary" 
            className="flex-1"
            onClick={onAccept}
          >
            <CheckCircle2 className="w-4 h-4" />
            Accept
          </Button>
          <Button 
            variant="secondary" 
            className="flex-1"
            onClick={onDecline}
          >
            <XCircle className="w-4 h-4" />
            Decline
          </Button>
        </div>
      )}
    </Card>
  );
}
