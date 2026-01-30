'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  ArrowLeft, 
  Check, 
  Shield,
  Users,
  Calendar,
  FileText,
  Zap,
  CreditCard,
  Loader2
} from 'lucide-react';
import { useApp } from '@/context/app-context';
import { Card, Button, Badge } from '@/components/ui';
import { formatCurrency, SUBSCRIPTION_PRICE } from '@/lib/utils';

export default function CompanySubscribePage() {
  const router = useRouter();
  const { currentUser, activateSubscription, demoMode } = useApp();
  const [loading, setLoading] = useState(false);

  const company = currentUser.company;

  // If no company in context, show a message
  if (!company && !demoMode) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Card className="p-8 text-center max-w-md">
          <h2 className="font-display text-xl text-slate-900 mb-2">Sign Up First</h2>
          <p className="text-slate-600 mb-6">
            Please complete company registration before subscribing.
          </p>
          <Link href="/company/signup" className="btn-primary">
            Register Company
          </Link>
        </Card>
      </div>
    );
  }

  const handleSubscribe = async () => {
    setLoading(true);
    
    // Simulate Stripe checkout
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    if (company) {
      activateSubscription(company.id);
    }
    
    setLoading(false);
    router.push('/company/dashboard');
  };

  return (
    <div className="min-h-[80vh] py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link 
            href="/company/signup" 
            className="inline-flex items-center text-sm text-slate-500 hover:text-slate-700 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back
          </Link>
          <h1 className="font-display text-3xl text-slate-900 mb-2">Activate Your Subscription</h1>
          <p className="text-slate-600">
            Get unlimited access to our vetted nurse expert network for clinical insights.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Plan Details */}
          <div className="lg:col-span-3">
            <Card className="p-8 border-2 border-clinical-200">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <Badge variant="success" className="mb-2">Recommended</Badge>
                  <h2 className="font-display text-2xl text-slate-900">ClinIQ Access</h2>
                  <p className="text-slate-500 mt-1">Full platform access for your team</p>
                </div>
                <div className="text-right">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-display font-semibold text-slate-900">
                      {formatCurrency(SUBSCRIPTION_PRICE)}
                    </span>
                    <span className="text-slate-500">/month</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">Billed monthly • Cancel anytime</p>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-6">
                <h3 className="font-medium text-slate-900 mb-4">Everything you need to connect with clinical experts:</h3>
                
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-clinical-100 flex items-center justify-center flex-shrink-0">
                      <Users className="w-4 h-4 text-clinical-600" />
                    </div>
                    <div>
                      <div className="font-medium text-slate-900 text-sm">Vetted Expert Pool</div>
                      <div className="text-xs text-slate-500">
                        Access to 40+ nurses with 3-15+ years experience
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-clinical-100 flex items-center justify-center flex-shrink-0">
                      <Zap className="w-4 h-4 text-clinical-600" />
                    </div>
                    <div>
                      <div className="font-medium text-slate-900 text-sm">Smart Matching</div>
                      <div className="text-xs text-slate-500">
                        We match you to the right nurse for your use case
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-clinical-100 flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-4 h-4 text-clinical-600" />
                    </div>
                    <div>
                      <div className="font-medium text-slate-900 text-sm">Scheduling Handled</div>
                      <div className="text-xs text-slate-500">
                        We coordinate availability and send invites
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-clinical-100 flex items-center justify-center flex-shrink-0">
                      <FileText className="w-4 h-4 text-clinical-600" />
                    </div>
                    <div>
                      <div className="font-medium text-slate-900 text-sm">Standard NDAs</div>
                      <div className="text-xs text-slate-500">
                        Mutual NDA templates ready to sign
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-clinical-100 flex items-center justify-center flex-shrink-0">
                      <CreditCard className="w-4 h-4 text-clinical-600" />
                    </div>
                    <div>
                      <div className="font-medium text-slate-900 text-sm">Stripe Payments</div>
                      <div className="text-xs text-slate-500">
                        Secure payment processing built in
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-clinical-100 flex items-center justify-center flex-shrink-0">
                      <Shield className="w-4 h-4 text-clinical-600" />
                    </div>
                    <div>
                      <div className="font-medium text-slate-900 text-sm">Continuity</div>
                      <div className="text-xs text-slate-500">
                        Book repeat sessions with nurses you like
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100 mt-6 pt-6">
                <h3 className="font-medium text-slate-900 mb-3">Advisory call pricing:</h3>
                <div className="flex gap-4">
                  <div className="flex-1 p-4 bg-slate-50 rounded-lg">
                    <div className="text-lg font-display font-semibold text-slate-900">$300</div>
                    <div className="text-sm text-slate-500">60-minute call</div>
                  </div>
                  <div className="flex-1 p-4 bg-slate-50 rounded-lg">
                    <div className="text-lg font-display font-semibold text-slate-900">$500</div>
                    <div className="text-sm text-slate-500">90-minute deep dive</div>
                  </div>
                </div>
                <p className="text-xs text-slate-500 mt-3">
                  Call fees are charged separately per booking. 15% platform fee included.
                </p>
              </div>
            </Card>
          </div>

          {/* Checkout Sidebar */}
          <div className="lg:col-span-2">
            <Card className="p-6 sticky top-24">
              <h3 className="font-medium text-slate-900 mb-4">Order Summary</h3>
              
              {company && (
                <div className="bg-slate-50 rounded-lg p-4 mb-4">
                  <div className="text-sm text-slate-500">Company</div>
                  <div className="font-medium text-slate-900">{company.name}</div>
                </div>
              )}

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">ClinIQ Access (Monthly)</span>
                  <span className="text-slate-900">{formatCurrency(SUBSCRIPTION_PRICE)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Tax</span>
                  <span className="text-slate-500">Calculated at checkout</span>
                </div>
                <div className="border-t border-slate-200 pt-3 flex justify-between">
                  <span className="font-medium text-slate-900">Total today</span>
                  <span className="font-display text-lg font-semibold text-slate-900">
                    {formatCurrency(SUBSCRIPTION_PRICE)}
                  </span>
                </div>
              </div>

              {demoMode && (
                <div className="bg-accent-50 border border-accent-200 rounded-lg p-3 mb-4">
                  <div className="flex items-center gap-2 text-sm text-accent-700">
                    <Zap className="w-4 h-4" />
                    <span><strong>Demo Mode:</strong> No real charge will be made</span>
                  </div>
                </div>
              )}

              <Button 
                onClick={handleSubscribe} 
                className="w-full" 
                size="lg"
                loading={loading}
              >
                {loading ? 'Processing...' : 'Activate Subscription'}
              </Button>

              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-500">
                <Shield className="w-3.5 h-3.5" />
                Secure payment via Stripe
              </div>

              <div className="mt-6 pt-6 border-t border-slate-100">
                <h4 className="text-sm font-medium text-slate-900 mb-2">Included in your subscription:</h4>
                <ul className="space-y-2">
                  {[
                    'Unlimited expert matching requests',
                    'Access to full nurse profiles',
                    'Scheduling coordination',
                    'Standard NDA templates',
                    'Dedicated support',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs text-slate-600">
                      <Check className="w-3.5 h-3.5 text-clinical-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
