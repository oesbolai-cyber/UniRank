export type Region = 'all' | 'usa' | 'uk' | 'europe' | 'asia' | 'canada_australia';

export type AcceptanceCategory = 'all' | 'extreme' | 'very_high' | 'moderate';

export type TuitionCategory = 'all' | 'free_minimal' | 'moderate' | 'high';

export interface AdmissionRequirement {
  minGpa: number; // 4.0 scale
  averageGpa: string;
  highSchoolDiploma: string;
  minIelts: number;
  ieltsDetails: string;
  minToefl: number;
  toeflDetails: string;
  duolingoScore?: string;
  satPolicy: 'Required' | 'Test-Optional' | 'Test-Blind' | 'Recommended';
  satRange: string;
  actRange: string;
  testNotes: string;
}

export interface FinancialAidInfo {
  needBlindInternational: boolean;
  fullRideAvailable: boolean;
  type: string;
  tuitionUsdPerYear: number;
  tuitionText: string;
  livingCostsText: string;
  aidDescription: string;
  scholarshipNames: string[];
}

export interface UniversityMajor {
  name: string;
  rank: string;
  degree: string;
}

export interface University {
  id: string;
  name: string;
  nameRu: string;
  acronym: string;
  rankQS: number;
  rankTimes: number;
  rankARWU: number;
  rankARWULabel?: string;
  country: string;
  countryCode: string; // US, GB, CH, etc.
  region: 'usa' | 'uk' | 'europe' | 'asia' | 'canada_australia';
  city: string;
  acceptanceRate: number; // in percent e.g. 3.9
  foundedYear: number;
  studentsCount: number;
  internationalStudentsRatio: string;
  campusImage: string;
  crestColor: string; // Tailwind gradient or color
  crestInitial: string;
  motto: string;
  overviewRu: string;
  
  // Detailed Requirements
  requirements: AdmissionRequirement;
  
  // Financials & Aid
  financials: FinancialAidInfo;
  
  // Deadlines & Application
  applicationSystem: string;
  earlyDeadline: string;
  regularDeadline: string;
  decisionNotification: string;
  applicationFee: string;
  requiredDocuments: string[];
  
  // Programs & Specialties
  topMajors: UniversityMajor[];
  
  // Insider Admission Advice & Strategy
  insiderTips: string[];
  selectionCriteria: {
    academicsWeight: number; // %
    extracurricularsWeight: number; // %
    essaysWeight: number; // %
    interviewRecommendationsWeight: number; // %
  };
  
  officialWebsite: string;
  admissionPortalUrl: string;
}

export interface UserProfile {
  gpa: number; // 0 to 4.0
  ielts: number; // 0 to 9.0
  toefl: number; // 0 to 120
  satScore: number | null; // 400 to 1600 or null
  needFinancialAid: boolean;
  targetRegion: Region;
  preferredMajor: string;
}

export interface MatchResult {
  university: University;
  matchType: 'reach' | 'target' | 'safety';
  matchScore: number; // 0 - 100
  gpaStatus: 'meets' | 'below' | 'exceeds';
  ieltsStatus: 'meets' | 'below' | 'exceeds';
  satStatus: 'meets' | 'below' | 'exceeds' | 'exempt' | 'not_taken';
  reasons: string[];
  actionItems: string[];
}

export interface SavedApplication {
  universityId: string;
  status: 'planning' | 'preparing_docs' | 'submitted' | 'accepted' | 'waitlist' | 'rejected';
  notes: string;
  completedChecklist: string[];
  targetIntake: string;
  dateAdded: string;
}
