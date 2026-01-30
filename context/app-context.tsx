'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { 
  AppState, 
  NurseProfile, 
  CompanyProfile, 
  Engagement, 
  EngagementRequest,
  UserRole,
  generateId 
} from '@/lib/types';
import { 
  mockNurses, 
  mockCompanies, 
  mockEngagements, 
  mockRequests 
} from '@/lib/mock-data';

interface AppContextType extends AppState {
  // Demo mode
  toggleDemoMode: () => void;
  
  // Auth actions
  loginAsNurse: (nurse: NurseProfile) => void;
  loginAsCompany: (company: CompanyProfile) => void;
  logout: () => void;
  
  // Nurse actions
  registerNurse: (data: Partial<NurseProfile>) => NurseProfile;
  updateNurse: (id: string, data: Partial<NurseProfile>) => void;
  approveNurse: (id: string) => void;
  
  // Company actions
  registerCompany: (data: Partial<CompanyProfile>) => CompanyProfile;
  updateCompany: (id: string, data: Partial<CompanyProfile>) => void;
  activateSubscription: (id: string) => void;
  
  // Engagement actions
  createEngagement: (data: Partial<Engagement>) => Engagement;
  updateEngagement: (id: string, data: Partial<Engagement>) => void;
  createRequest: (data: Partial<EngagementRequest>) => EngagementRequest;
  
  // Getters
  getNurseById: (id: string) => NurseProfile | undefined;
  getCompanyById: (id: string) => CompanyProfile | undefined;
  getEngagementsForNurse: (nurseId: string) => Engagement[];
  getEngagementsForCompany: (companyId: string) => Engagement[];
  getMatchingNurses: (specialties: string[], domains: string[]) => NurseProfile[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>({
    demoMode: false,
    currentUser: { role: null },
    nurses: mockNurses,
    companies: mockCompanies,
    engagements: mockEngagements,
    requests: mockRequests,
  });

  // Demo mode toggle
  const toggleDemoMode = useCallback(() => {
    setState(prev => {
      const newDemoMode = !prev.demoMode;
      if (newDemoMode) {
        // In demo mode, auto-login as both approved nurse and subscribed company
        return {
          ...prev,
          demoMode: true,
          currentUser: {
            role: 'company' as UserRole,
            nurse: { ...mockNurses[0], status: 'approved' },
            company: { ...mockCompanies[0], subscriptionStatus: 'active' },
          },
        };
      } else {
        return {
          ...prev,
          demoMode: false,
          currentUser: { role: null },
        };
      }
    });
  }, []);

  // Auth actions
  const loginAsNurse = useCallback((nurse: NurseProfile) => {
    setState(prev => ({
      ...prev,
      currentUser: {
        ...prev.currentUser,
        role: 'nurse',
        nurse,
      },
    }));
  }, []);

  const loginAsCompany = useCallback((company: CompanyProfile) => {
    setState(prev => ({
      ...prev,
      currentUser: {
        ...prev.currentUser,
        role: 'company',
        company,
      },
    }));
  }, []);

  const logout = useCallback(() => {
    setState(prev => ({
      ...prev,
      currentUser: { role: null },
    }));
  }, []);

  // Nurse actions
  const registerNurse = useCallback((data: Partial<NurseProfile>): NurseProfile => {
    const newNurse: NurseProfile = {
      id: generateId(),
      name: data.name || '',
      email: data.email || '',
      licenseState: data.licenseState || '',
      licenseNumber: data.licenseNumber || '',
      yearsExperience: data.yearsExperience || 0,
      specialties: data.specialties || [],
      domains: data.domains || [],
      linkedinUrl: data.linkedinUrl,
      communicationSample: data.communicationSample,
      status: 'pending',
      createdAt: new Date(),
      rateHourly60: 300,
      rateHourly90: 500,
      availability: [],
      profileCompleteness: 50,
      totalEarnings: 0,
      completedCalls: 0,
      tier: (data.yearsExperience || 0) >= 7 ? 3 : 2,
    };
    
    setState(prev => ({
      ...prev,
      nurses: [...prev.nurses, newNurse],
      currentUser: {
        role: 'nurse',
        nurse: newNurse,
      },
    }));
    
    return newNurse;
  }, []);

  const updateNurse = useCallback((id: string, data: Partial<NurseProfile>) => {
    setState(prev => ({
      ...prev,
      nurses: prev.nurses.map(n => n.id === id ? { ...n, ...data } : n),
      currentUser: prev.currentUser.nurse?.id === id 
        ? { ...prev.currentUser, nurse: { ...prev.currentUser.nurse, ...data } as NurseProfile }
        : prev.currentUser,
    }));
  }, []);

  const approveNurse = useCallback((id: string) => {
    updateNurse(id, { status: 'approved' });
  }, [updateNurse]);

  // Company actions
  const registerCompany = useCallback((data: Partial<CompanyProfile>): CompanyProfile => {
    const newCompany: CompanyProfile = {
      id: generateId(),
      name: data.name || '',
      website: data.website || '',
      stage: data.stage as CompanyProfile['stage'] || 'seed',
      productType: data.productType || '',
      contactEmail: data.contactEmail || '',
      subscriptionStatus: 'inactive',
      createdAt: new Date(),
      totalSpent: 0,
      engagementsCompleted: 0,
    };
    
    setState(prev => ({
      ...prev,
      companies: [...prev.companies, newCompany],
      currentUser: {
        role: 'company',
        company: newCompany,
      },
    }));
    
    return newCompany;
  }, []);

  const updateCompany = useCallback((id: string, data: Partial<CompanyProfile>) => {
    setState(prev => ({
      ...prev,
      companies: prev.companies.map(c => c.id === id ? { ...c, ...data } : c),
      currentUser: prev.currentUser.company?.id === id 
        ? { ...prev.currentUser, company: { ...prev.currentUser.company, ...data } as CompanyProfile }
        : prev.currentUser,
    }));
  }, []);

  const activateSubscription = useCallback((id: string) => {
    updateCompany(id, { 
      subscriptionStatus: 'active',
      subscriptionStartDate: new Date(),
    });
  }, [updateCompany]);

  // Engagement actions
  const createEngagement = useCallback((data: Partial<Engagement>): Engagement => {
    const newEngagement: Engagement = {
      id: generateId(),
      nurseId: data.nurseId || '',
      nurseName: data.nurseName || '',
      companyId: data.companyId || '',
      companyName: data.companyName || '',
      type: data.type || 'advisory-call',
      status: data.status || 'requested',
      duration: data.duration || 60,
      scheduledDate: data.scheduledDate,
      scheduledTime: data.scheduledTime,
      totalAmount: data.totalAmount || 300,
      nursePayout: data.nursePayout || 255,
      platformFee: data.platformFee || 45,
      useCase: data.useCase || '',
      goals: data.goals || '',
      createdAt: new Date(),
    };
    
    setState(prev => ({
      ...prev,
      engagements: [...prev.engagements, newEngagement],
    }));
    
    return newEngagement;
  }, []);

  const updateEngagement = useCallback((id: string, data: Partial<Engagement>) => {
    setState(prev => ({
      ...prev,
      engagements: prev.engagements.map(e => e.id === id ? { ...e, ...data } : e),
    }));
  }, []);

  const createRequest = useCallback((data: Partial<EngagementRequest>): EngagementRequest => {
    const newRequest: EngagementRequest = {
      id: generateId(),
      companyId: data.companyId || '',
      companyName: data.companyName || '',
      useCase: data.useCase || '',
      targetSpecialties: data.targetSpecialties || [],
      targetDomains: data.targetDomains || [],
      urgency: data.urgency || 'medium',
      goals: data.goals || '',
      budgetRange: data.budgetRange || '',
      status: 'open',
      createdAt: new Date(),
    };
    
    setState(prev => ({
      ...prev,
      requests: [...prev.requests, newRequest],
    }));
    
    return newRequest;
  }, []);

  // Getters
  const getNurseById = useCallback((id: string) => {
    return state.nurses.find(n => n.id === id);
  }, [state.nurses]);

  const getCompanyById = useCallback((id: string) => {
    return state.companies.find(c => c.id === id);
  }, [state.companies]);

  const getEngagementsForNurse = useCallback((nurseId: string) => {
    return state.engagements.filter(e => e.nurseId === nurseId);
  }, [state.engagements]);

  const getEngagementsForCompany = useCallback((companyId: string) => {
    return state.engagements.filter(e => e.companyId === companyId);
  }, [state.engagements]);

  const getMatchingNurses = useCallback((specialties: string[], domains: string[]) => {
    return state.nurses.filter(nurse => {
      if (nurse.status !== 'approved') return false;
      const hasSpecialty = specialties.length === 0 || 
        nurse.specialties.some(s => specialties.includes(s));
      const hasDomain = domains.length === 0 || 
        nurse.domains.some(d => domains.includes(d));
      return hasSpecialty || hasDomain;
    });
  }, [state.nurses]);

  const value: AppContextType = {
    ...state,
    toggleDemoMode,
    loginAsNurse,
    loginAsCompany,
    logout,
    registerNurse,
    updateNurse,
    approveNurse,
    registerCompany,
    updateCompany,
    activateSubscription,
    createEngagement,
    updateEngagement,
    createRequest,
    getNurseById,
    getCompanyById,
    getEngagementsForNurse,
    getEngagementsForCompany,
    getMatchingNurses,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
