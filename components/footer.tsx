import React from 'react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-clinical-500 to-clinical-700 flex items-center justify-center">
                <span className="text-white font-bold text-sm">C</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display text-lg font-semibold text-white leading-tight">ClinIQ</span>
                <span className="text-[10px] text-slate-500 leading-none -mt-0.5">by The Bossy Nurse</span>
              </div>
            </div>
            <p className="text-sm text-slate-500 max-w-xs">
              Connecting healthtech companies with vetted clinical expertise. Nurse-led insights that transform health tech.
            </p>
          </div>

          {/* For Nurses */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">For Nurses</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/nurse/signup" className="text-sm hover:text-white transition-colors">
                  Apply as Expert
                </Link>
              </li>
              <li>
                <Link href="/nurse/dashboard" className="text-sm hover:text-white transition-colors">
                  Nurse Dashboard
                </Link>
              </li>
              <li>
                <span className="text-sm text-slate-500">Rate: $300-500/call</span>
              </li>
            </ul>
          </div>

          {/* For Companies */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">For Companies</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/company/signup" className="text-sm hover:text-white transition-colors">
                  Get Started
                </Link>
              </li>
              <li>
                <Link href="/company/dashboard" className="text-sm hover:text-white transition-colors">
                  Company Dashboard
                </Link>
              </li>
              <li>
                <span className="text-sm text-slate-500">$1,500/month subscription</span>
              </li>
            </ul>
          </div>

          {/* Platform */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Platform</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/metrics" className="text-sm hover:text-white transition-colors">
                  Platform Metrics
                </Link>
              </li>
              <li>
                <span className="text-sm text-slate-500">Stripe Connect Payments</span>
              </li>
              <li>
                <span className="text-sm text-slate-500">Standard NDAs</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} ClinIQ by The Bossy Nurse. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-slate-500">Prototype Demo</span>
            <span className="text-xs text-clinical-400 font-medium">v0.1.0</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
