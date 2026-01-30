'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '@/context/app-context';
import { cn } from '@/lib/utils';
import { Menu, X, Zap, User, Building2 } from 'lucide-react';

export function Header() {
  const { demoMode, toggleDemoMode, currentUser, logout } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 glass border-b border-slate-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-clinical-500 to-clinical-700 flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
              <span className="text-white font-bold text-sm">C</span>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-lg font-semibold text-slate-900 leading-tight">ClinIQ</span>
              <span className="text-[10px] text-slate-500 leading-none -mt-0.5">by The Bossy Nurse</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link 
              href="/nurse/signup" 
              className="text-sm text-slate-600 hover:text-clinical-600 transition-colors"
            >
              For Nurses
            </Link>
            <Link 
              href="/company/signup" 
              className="text-sm text-slate-600 hover:text-clinical-600 transition-colors"
            >
              For Companies
            </Link>
            <Link 
              href="/metrics" 
              className="text-sm text-slate-600 hover:text-clinical-600 transition-colors"
            >
              Platform Metrics
            </Link>
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-3">
            {/* Demo Mode Toggle */}
            <button
              onClick={toggleDemoMode}
              className={cn(
                "hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all",
                demoMode 
                  ? "bg-accent-100 text-accent-700 ring-2 ring-accent-500/20" 
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              )}
            >
              <Zap className={cn("w-3.5 h-3.5", demoMode && "animate-pulse-soft")} />
              Demo Mode {demoMode ? 'ON' : 'OFF'}
            </button>

            {/* User State */}
            {currentUser.role && (
              <div className="hidden sm:flex items-center gap-2">
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-clinical-50 rounded-full">
                  {currentUser.role === 'nurse' ? (
                    <User className="w-3.5 h-3.5 text-clinical-600" />
                  ) : (
                    <Building2 className="w-3.5 h-3.5 text-clinical-600" />
                  )}
                  <span className="text-xs font-medium text-clinical-700">
                    {currentUser.role === 'nurse' 
                      ? currentUser.nurse?.name?.split(' ')[0] 
                      : currentUser.company?.name}
                  </span>
                </div>
                {currentUser.role === 'nurse' && currentUser.nurse?.status === 'approved' && (
                  <Link href="/nurse/dashboard" className="btn-secondary text-xs py-1.5 px-3">
                    Dashboard
                  </Link>
                )}
                {currentUser.role === 'company' && currentUser.company?.subscriptionStatus === 'active' && (
                  <Link href="/company/dashboard" className="btn-secondary text-xs py-1.5 px-3">
                    Dashboard
                  </Link>
                )}
              </div>
            )}

            {/* CTA Button */}
            {!currentUser.role && (
              <Link href="/company/signup" className="hidden sm:inline-flex btn-primary text-sm py-2 px-4">
                Get Started
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-slate-600 hover:text-slate-900"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-slate-200">
            <nav className="flex flex-col gap-3">
              <Link 
                href="/nurse/signup" 
                className="text-sm text-slate-600 hover:text-clinical-600 py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                For Nurses
              </Link>
              <Link 
                href="/company/signup" 
                className="text-sm text-slate-600 hover:text-clinical-600 py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                For Companies
              </Link>
              <Link 
                href="/metrics" 
                className="text-sm text-slate-600 hover:text-clinical-600 py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Platform Metrics
              </Link>
              
              {/* Mobile Demo Toggle */}
              <button
                onClick={toggleDemoMode}
                className={cn(
                  "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all mt-2",
                  demoMode 
                    ? "bg-accent-100 text-accent-700" 
                    : "bg-slate-100 text-slate-600"
                )}
              >
                <Zap className="w-4 h-4" />
                Demo Mode {demoMode ? 'ON' : 'OFF'}
              </button>

              {currentUser.role && (
                <button
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="text-sm text-slate-500 hover:text-slate-700 py-2 text-left"
                >
                  Sign Out
                </button>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
