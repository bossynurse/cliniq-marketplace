import { NurseProfile, CompanyProfile, Engagement, EngagementRequest, generateId } from './types';

// Helper to generate dates
const daysAgo = (days: number) => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date;
};

const daysFromNow = (days: number) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date;
};

// Mock nurses
export const mockNurses: NurseProfile[] = [
  {
    id: 'nurse-1',
    name: 'Sarah Chen, RN, BSN',
    email: 'sarah.chen@example.com',
    licenseState: 'CA',
    licenseNumber: 'RN-7291847',
    yearsExperience: 8,
    specialties: ['ICU/Critical Care', 'Emergency/Trauma'],
    domains: ['EHR/EMR Systems', 'Clinical Documentation', 'AI/ML in Healthcare'],
    linkedinUrl: 'https://linkedin.com/in/sarahchenrn',
    status: 'approved',
    createdAt: daysAgo(90),
    rateHourly60: 300,
    rateHourly90: 500,
    availability: [
      { id: '1', date: daysFromNow(2).toISOString().split('T')[0], startTime: '10:00', endTime: '12:00', isBooked: false },
      { id: '2', date: daysFromNow(3).toISOString().split('T')[0], startTime: '14:00', endTime: '17:00', isBooked: false },
      { id: '3', date: daysFromNow(5).toISOString().split('T')[0], startTime: '09:00', endTime: '11:00', isBooked: false },
    ],
    profileCompleteness: 95,
    totalEarnings: 4250,
    completedCalls: 15,
    bio: '8 years in critical care with expertise in implementing and optimizing EHR systems. Led a team through Epic implementation at UC San Francisco Medical Center. Passionate about reducing documentation burden while improving patient outcomes.',
    tier: 3,
  },
  {
    id: 'nurse-2',
    name: 'Marcus Johnson, RN, MSN',
    email: 'marcus.j@example.com',
    licenseState: 'TX',
    licenseNumber: 'RN-4827163',
    yearsExperience: 12,
    specialties: ['Informatics', 'Leadership/Admin', 'Medical-Surgical'],
    domains: ['Workflow Optimization', 'Interoperability', 'Quality & Safety'],
    linkedinUrl: 'https://linkedin.com/in/marcusjohnsonrn',
    status: 'approved',
    createdAt: daysAgo(120),
    rateHourly60: 300,
    rateHourly90: 500,
    availability: [
      { id: '4', date: daysFromNow(1).toISOString().split('T')[0], startTime: '13:00', endTime: '16:00', isBooked: false },
      { id: '5', date: daysFromNow(4).toISOString().split('T')[0], startTime: '10:00', endTime: '14:00', isBooked: false },
    ],
    profileCompleteness: 100,
    totalEarnings: 8500,
    completedCalls: 28,
    bio: 'Clinical informatics specialist with 12 years of bedside and leadership experience. Currently serving as Nurse Informaticist at Houston Methodist. Expert in workflow analysis, change management, and system interoperability.',
    tier: 3,
  },
  {
    id: 'nurse-3',
    name: 'Jennifer Torres, RN',
    email: 'jtorres@example.com',
    licenseState: 'NY',
    licenseNumber: 'RN-9128374',
    yearsExperience: 5,
    specialties: ['Emergency/Trauma', 'Pediatrics'],
    domains: ['Telehealth', 'Patient Engagement', 'Care Coordination'],
    linkedinUrl: 'https://linkedin.com/in/jennifertorresrn',
    status: 'approved',
    createdAt: daysAgo(45),
    rateHourly60: 300,
    rateHourly90: 500,
    availability: [
      { id: '6', date: daysFromNow(2).toISOString().split('T')[0], startTime: '08:00', endTime: '10:00', isBooked: false },
      { id: '7', date: daysFromNow(6).toISOString().split('T')[0], startTime: '15:00', endTime: '18:00', isBooked: false },
    ],
    profileCompleteness: 85,
    totalEarnings: 1700,
    completedCalls: 6,
    bio: 'ED nurse at NYC Health + Hospitals with a focus on pediatric emergency care. Experienced in telehealth triage and remote patient monitoring implementations. Advocate for family-centered care technology.',
    tier: 2,
  },
  {
    id: 'nurse-4',
    name: 'David Kim, RN, DNP',
    email: 'dkim@example.com',
    licenseState: 'WA',
    licenseNumber: 'RN-3847291',
    yearsExperience: 15,
    specialties: ['Cardiology', 'ICU/Critical Care', 'Education'],
    domains: ['EHR/EMR Systems', 'Clinical Documentation', 'Revenue Cycle'],
    linkedinUrl: 'https://linkedin.com/in/davidkimdnp',
    status: 'approved',
    createdAt: daysAgo(200),
    rateHourly60: 300,
    rateHourly90: 500,
    availability: [
      { id: '8', date: daysFromNow(3).toISOString().split('T')[0], startTime: '11:00', endTime: '15:00', isBooked: false },
    ],
    profileCompleteness: 90,
    totalEarnings: 12750,
    completedCalls: 42,
    bio: 'DNP-prepared cardiac critical care nurse with extensive experience in clinical documentation improvement (CDI) programs. Former CDI Specialist at Virginia Mason. Currently consulting on documentation workflow design for AI-assisted tools.',
    tier: 3,
  },
  {
    id: 'nurse-5',
    name: 'Ashley Williams, RN',
    email: 'awilliams@example.com',
    licenseState: 'FL',
    licenseNumber: 'RN-6182739',
    yearsExperience: 4,
    specialties: ['Home Health', 'Case Management'],
    domains: ['Care Coordination', 'Patient Engagement', 'Telehealth'],
    status: 'approved',
    createdAt: daysAgo(30),
    rateHourly60: 300,
    rateHourly90: 500,
    availability: [
      { id: '9', date: daysFromNow(1).toISOString().split('T')[0], startTime: '09:00', endTime: '12:00', isBooked: false },
      { id: '10', date: daysFromNow(4).toISOString().split('T')[0], startTime: '13:00', endTime: '16:00', isBooked: false },
    ],
    profileCompleteness: 75,
    totalEarnings: 850,
    completedCalls: 3,
    bio: 'Home health nurse case manager specializing in chronic disease management. Experience with remote patient monitoring platforms and care transition programs.',
    tier: 2,
  },
];

// Mock companies
export const mockCompanies: CompanyProfile[] = [
  {
    id: 'company-1',
    name: 'FlowHealth AI',
    website: 'https://flowhealth.ai',
    stage: 'series-a',
    productType: 'Clinical workflow orchestration platform',
    contactEmail: 'product@flowhealth.ai',
    subscriptionStatus: 'active',
    subscriptionStartDate: daysAgo(60),
    createdAt: daysAgo(90),
    totalSpent: 2400,
    engagementsCompleted: 8,
  },
  {
    id: 'company-2',
    name: 'Docify',
    website: 'https://docify.io',
    stage: 'seed',
    productType: 'AI-powered clinical documentation',
    contactEmail: 'founders@docify.io',
    subscriptionStatus: 'active',
    subscriptionStartDate: daysAgo(30),
    createdAt: daysAgo(45),
    totalSpent: 900,
    engagementsCompleted: 3,
  },
  {
    id: 'company-3',
    name: 'CareSync',
    website: 'https://caresync.health',
    stage: 'series-b',
    productType: 'Care coordination platform',
    contactEmail: 'research@caresync.health',
    subscriptionStatus: 'active',
    subscriptionStartDate: daysAgo(120),
    createdAt: daysAgo(150),
    totalSpent: 5600,
    engagementsCompleted: 18,
  },
];

// Mock engagements
export const mockEngagements: Engagement[] = [
  {
    id: 'eng-1',
    nurseId: 'nurse-1',
    nurseName: 'Sarah Chen, RN, BSN',
    companyId: 'company-1',
    companyName: 'FlowHealth AI',
    type: 'advisory-call',
    status: 'completed',
    duration: 60,
    scheduledDate: daysAgo(14),
    scheduledTime: '10:00 AM',
    totalAmount: 300,
    nursePayout: 255,
    platformFee: 45,
    useCase: 'EHR workflow optimization feedback',
    goals: 'Understand ICU nurse documentation pain points',
    feedback: {
      rating: 5,
      wouldRecommend: true,
      comments: 'Sarah provided incredible insights into our charting workflow. Her specific feedback on the alert fatigue feature was exactly what we needed.',
    },
    createdAt: daysAgo(21),
    completedAt: daysAgo(14),
  },
  {
    id: 'eng-2',
    nurseId: 'nurse-2',
    nurseName: 'Marcus Johnson, RN, MSN',
    companyId: 'company-2',
    companyName: 'Docify',
    type: 'advisory-call',
    status: 'completed',
    duration: 90,
    scheduledDate: daysAgo(7),
    scheduledTime: '2:00 PM',
    totalAmount: 500,
    nursePayout: 425,
    platformFee: 75,
    useCase: 'AI documentation assistant testing',
    goals: 'Validate ambient documentation concept with experienced informatics nurse',
    feedback: {
      rating: 5,
      wouldRecommend: true,
      comments: 'Marcus brought both the clinical and technical perspective we needed. His workflow analysis was thorough and actionable.',
    },
    createdAt: daysAgo(14),
    completedAt: daysAgo(7),
  },
  {
    id: 'eng-3',
    nurseId: 'nurse-4',
    nurseName: 'David Kim, RN, DNP',
    companyId: 'company-1',
    companyName: 'FlowHealth AI',
    type: 'advisory-call',
    status: 'scheduled',
    duration: 60,
    scheduledDate: daysFromNow(3),
    scheduledTime: '11:00 AM',
    totalAmount: 300,
    nursePayout: 255,
    platformFee: 45,
    useCase: 'Cardiac care documentation review',
    goals: 'Review cardiac-specific workflows and documentation templates',
    createdAt: daysAgo(3),
  },
  {
    id: 'eng-4',
    nurseId: 'nurse-3',
    nurseName: 'Jennifer Torres, RN',
    companyId: 'company-3',
    companyName: 'CareSync',
    type: 'advisory-call',
    status: 'requested',
    duration: 60,
    totalAmount: 300,
    nursePayout: 255,
    platformFee: 45,
    useCase: 'Pediatric care coordination',
    goals: 'Understand pediatric ED to home care transitions',
    createdAt: daysAgo(1),
  },
];

// Mock requests
export const mockRequests: EngagementRequest[] = [
  {
    id: 'req-1',
    companyId: 'company-2',
    companyName: 'Docify',
    useCase: 'We need feedback on our AI scribe feature before launch. Looking for nurses with experience using ambient documentation tools.',
    targetSpecialties: ['ICU/Critical Care', 'Emergency/Trauma'],
    targetDomains: ['Clinical Documentation', 'AI/ML in Healthcare'],
    urgency: 'high',
    goals: 'Validate UX, identify edge cases, understand real workflow integration points',
    budgetRange: '$300-$500 per session',
    status: 'open',
    createdAt: daysAgo(2),
  },
  {
    id: 'req-2',
    companyId: 'company-3',
    companyName: 'CareSync',
    useCase: 'Building a new care transition module. Need nurses who have experience with discharge planning and post-acute coordination.',
    targetSpecialties: ['Case Management', 'Home Health'],
    targetDomains: ['Care Coordination', 'Patient Engagement'],
    urgency: 'medium',
    goals: 'Map the ideal care transition workflow, identify data gaps, understand communication needs',
    budgetRange: '$500+ for deeper engagements',
    status: 'open',
    createdAt: daysAgo(5),
  },
];

// Platform metrics
export const mockMetrics = {
  totalPaidToNurses: 127500,
  engagementsCompleted: 156,
  repeatBookingRate: 0.72,
  averageRating: 4.8,
  activeNurses: 45,
  activeCompanies: 12,
  averageResponseTime: '< 24 hours',
  nurseRetentionRate: 0.94,
};

// Function to get mock data (simulates API)
export function getNurseById(id: string): NurseProfile | undefined {
  return mockNurses.find(n => n.id === id);
}

export function getCompanyById(id: string): CompanyProfile | undefined {
  return mockCompanies.find(c => c.id === id);
}

export function getEngagementsForNurse(nurseId: string): Engagement[] {
  return mockEngagements.filter(e => e.nurseId === nurseId);
}

export function getEngagementsForCompany(companyId: string): Engagement[] {
  return mockEngagements.filter(e => e.companyId === companyId);
}

export function getMatchingNurses(
  specialties: string[],
  domains: string[]
): NurseProfile[] {
  return mockNurses.filter(nurse => {
    const hasSpecialty = specialties.length === 0 || 
      nurse.specialties.some(s => specialties.includes(s));
    const hasDomain = domains.length === 0 || 
      nurse.domains.some(d => domains.includes(d));
    return hasSpecialty || hasDomain;
  });
}
