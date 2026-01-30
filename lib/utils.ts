import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const SUBSCRIPTION_PRICE = 1500;
export const PLATFORM_FEE_PERCENT = 0.15;

interface PaymentBreakdown {
  subtotal: number;
  nursePayout: number;
  platformFee: number;
  platformFeePercent: number;
  total: number;
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

export function formatDateTime(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(date);
}

export function calculatePayment(amount: number): PaymentBreakdown {
  const platformFee = Math.round(amount * PLATFORM_FEE_PERCENT);
  const nursePayout = amount - platformFee;
  
  return {
    subtotal: amount,
    nursePayout,
    platformFee,
    platformFeePercent: PLATFORM_FEE_PERCENT * 100,
    total: amount,
  };
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function pluralize(count: number, singular: string, plural?: string): string {
  return count === 1 ? singular : (plural || `${singular}s`);
}

export function getStatusColor(status: string): string {
  switch (status) {
    case 'pending':
    case 'requested':
      return 'bg-amber-100 text-amber-800';
    case 'approved':
    case 'active':
    case 'scheduled':
      return 'bg-clinical-100 text-clinical-800';
    case 'completed':
      return 'bg-blue-100 text-blue-800';
    case 'rejected':
    case 'cancelled':
    case 'inactive':
      return 'bg-slate-100 text-slate-600';
    default:
      return 'bg-slate-100 text-slate-600';
  }
}

export function getUrgencyColor(urgency: string): string {
  switch (urgency) {
    case 'high':
      return 'bg-red-100 text-red-800';
    case 'medium':
      return 'bg-amber-100 text-amber-800';
    case 'low':
      return 'bg-green-100 text-green-800';
    default:
      return 'bg-slate-100 text-slate-600';
  }
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length) + '...';
}

export function calculateProfileCompleteness(nurse: {
  name?: string;
  email?: string;
  licenseState?: string;
  licenseNumber?: string;
  yearsExperience?: number;
  specialties?: string[];
  domains?: string[];
  linkedinUrl?: string;
  bio?: string;
  availability?: unknown[];
}): number {
  const fields = [
    !!nurse.name,
    !!nurse.email,
    !!nurse.licenseState,
    !!nurse.licenseNumber,
    nurse.yearsExperience !== undefined && nurse.yearsExperience > 0,
    nurse.specialties && nurse.specialties.length > 0,
    nurse.domains && nurse.domains.length > 0,
    !!nurse.linkedinUrl,
    !!nurse.bio,
    nurse.availability && nurse.availability.length > 0,
  ];
  
  const completed = fields.filter(Boolean).length;
  return Math.round((completed / fields.length) * 100);
}
