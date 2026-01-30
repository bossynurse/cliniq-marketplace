// User types
export type UserRole = 'nurse' | 'company' | null;

export interface NurseProfile {
  id: string;
  name: string;
  email: string;
  licenseState: string;
  licenseNumber: string;
  yearsExperience: number;
  specialties: string[];
  domains: string[];
  linkedinUrl?: string;
  communicationSample?: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: Date;
  rateHourly60: number;
  rateHourly90: number;
  availability: AvailabilitySlot[];
  profileCompleteness: number;
  totalEarnings: number;
  completedCalls: number;
  avatarUrl?: string;
  bio?: string;
  tier: 2 | 3;
}

export interface CompanyProfile {
  id: string;
  name: string;
  website: string;
  stage: 'seed' | 'series-a' | 'series-b' | 'growth' | 'enterprise';
  productType: string;
  contactEmail: string;
  subscriptionStatus: 'inactive' | 'active' | 'cancelled';
  subscriptionStartDate?: Date;
  createdAt: Date;
  totalSpent: number;
  engagementsCompleted: number;
}

export interface AvailabilitySlot {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  isBooked: boolean;
}

// Engagement types
export type EngagementStatus = 'requested' | 'scheduled' | 'completed' | 'cancelled';
export type EngagementType = 'advisory-call' | 'workflow-audit' | 'retainer';
export type CallDuration = 60 | 90;

export interface EngagementRequest {
  id: string;
  companyId: string;
  companyName: string;
  useCase: string;
  targetSpecialties: string[];
  targetDomains: string[];
  urgency: 'low' | 'medium' | 'high';
  goals: string;
  budgetRange: string;
  status: 'open' | 'matched' | 'closed';
  createdAt: Date;
}

export interface Engagement {
  id: string;
  nurseId: string;
  nurseName: string;
  companyId: string;
  companyName: string;
  type: EngagementType;
  status: EngagementStatus;
  duration: CallDuration;
  scheduledDate?: Date;
  scheduledTime?: string;
  totalAmount: number;
  nursePayout: number;
  platformFee: number;
  useCase: string;
  goals: string;
  feedback?: EngagementFeedback;
  createdAt: Date;
  completedAt?: Date;
}

export interface EngagementFeedback {
  rating: 1 | 2 | 3 | 4 | 5;
  wouldRecommend: boolean;
  comments?: string;
}

// Payment types
export interface PaymentBreakdown {
  subtotal: number;
  nursePayout: number;
  platformFee: number;
  platformFeePercent: number;
  total: number;
}

// App state
export interface AppState {
  demoMode: boolean;
  currentUser: {
    role: UserRole;
    nurse?: NurseProfile;
    company?: CompanyProfile;
  };
  nurses: NurseProfile[];
  companies: CompanyProfile[];
  engagements: Engagement[];
  requests: EngagementRequest[];
}

// Form types
export interface NurseSignupForm {
  name: string;
  email: string;
  licenseState: string;
  licenseNumber: string;
  yearsExperience: number;
  specialties: string[];
  domains: string[];
  linkedinUrl: string;
  communicationSample: string;
}

export interface CompanySignupForm {
  name: string;
  website: string;
  stage: string;
  productType: string;
  contactEmail: string;
}

export interface MatchRequestForm {
  useCase: string;
  targetSpecialties: string[];
  targetDomains: string[];
  urgency: 'low' | 'medium' | 'high';
  goals: string;
  budgetRange: string;
}

// Constants
export const SPECIALTIES = [
  'Emergency/Trauma',
  'ICU/Critical Care',
  'Medical-Surgical',
  'Pediatrics',
  'Oncology',
  'Cardiology',
  'Neurology',
  'Labor & Delivery',
  'Operating Room',
  'PACU',
  'Home Health',
  'Case Management',
  'Informatics',
  'Education',
  'Leadership/Admin',
] as const;

export const DOMAINS = [
  'EHR/EMR Systems',
  'Clinical Documentation',
  'Workflow Optimization',
  'AI/ML in Healthcare',
  'Telehealth',
  'Patient Engagement',
  'Care Coordination',
  'Revenue Cycle',
  'Quality & Safety',
  'Interoperability',
] as const;

export const US_STATES = [
  'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA',
  'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD',
  'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ',
  'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC',
  'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY', 'DC'
] as const;

export const COMPANY_STAGES = [
  { value: 'seed', label: 'Seed' },
  { value: 'series-a', label: 'Series A' },
  { value: 'series-b', label: 'Series B' },
  { value: 'growth', label: 'Growth' },
  { value: 'enterprise', label: 'Enterprise' },
] as const;

export const URGENCY_LEVELS = [
  { value: 'low', label: 'Low - Within 2-4 weeks' },
  { value: 'medium', label: 'Medium - Within 1-2 weeks' },
  { value: 'high', label: 'High - Within 1 week' },
] as const;

export const RATE_60_MIN = 300;
export const RATE_90_MIN = 500;
export const PLATFORM_FEE_PERCENT = 0.15;
export const SUBSCRIPTION_PRICE = 1500;

export function generateId(): string {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}
