'use client';

import React from 'react';
import Link from 'next/link';
import { CheckCircle2, Calendar, Mail, ArrowRight } from 'lucide-react';
import { Card, Button } from '@/components/ui';

export default function BookingSuccessPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <Card className="max-w-lg w-full p-8 text-center">
        <div className="w-16 h-16 rounded-full bg-clinical-100 flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-8 h-8 text-clinical-600" />
        </div>
        
        <h1 className="font-display text-2xl text-slate-900 mb-2">Booking Request Sent!</h1>
        <p className="text-slate-600 mb-6">
          Your advisory call request has been sent to the nurse. 
          You'll receive a confirmation email once they accept.
        </p>
        
        <div className="bg-slate-50 rounded-lg p-4 mb-6 text-left">
          <h3 className="font-medium text-slate-900 mb-3">What happens next?</h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3 text-sm">
              <div className="w-6 h-6 rounded-full bg-clinical-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs font-medium text-clinical-600">1</span>
              </div>
              <div>
                <div className="font-medium text-slate-900">Nurse reviews request</div>
                <div className="text-slate-500">Typically within 24 hours</div>
              </div>
            </li>
            <li className="flex items-start gap-3 text-sm">
              <div className="w-6 h-6 rounded-full bg-clinical-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs font-medium text-clinical-600">2</span>
              </div>
              <div>
                <div className="font-medium text-slate-900">Scheduling confirmation</div>
                <div className="text-slate-500">You'll get a calendar invite</div>
              </div>
            </li>
            <li className="flex items-start gap-3 text-sm">
              <div className="w-6 h-6 rounded-full bg-clinical-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs font-medium text-clinical-600">3</span>
              </div>
              <div>
                <div className="font-medium text-slate-900">Payment processed</div>
                <div className="text-slate-500">Charged after call confirmation</div>
              </div>
            </li>
          </ul>
        </div>

        <div className="flex items-center justify-center gap-4 text-sm text-slate-500 mb-6">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4" />
            Calendar invite pending
          </div>
          <div className="flex items-center gap-1.5">
            <Mail className="w-4 h-4" />
            Email confirmation sent
          </div>
        </div>
        
        <div className="flex flex-col gap-3">
          <Link href="/company/dashboard" className="btn-primary w-full">
            Go to Dashboard
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
          <Link href="/company/match" className="text-sm text-slate-500 hover:text-slate-700">
            Book Another Call
          </Link>
        </div>
      </Card>
    </div>
  );
}
