import { University, UserProfile } from './university';

export interface RoadmapTask {
  id: string;
  title: string;
  description: string;
  deadline: string;
  relevantUniversities: string[]; // names of shortlisted unis
  isCritical: boolean;
  tag: 'Академика & Тесты' | 'Внеклассный профиль' | 'Эссе & Рекомендации' | 'Подача заявок' | 'Финпомощь' | 'Интервью & Визы';
}

export interface RoadmapPhase {
  id: string;
  phaseNumber: number;
  title: string;
  timeframe: string;
  badge: string;
  summary: string;
  tasks: RoadmapTask[];
}

export interface ShortlistAssessment {
  totalUniversities: number;
  reachCount: number;
  targetCount: number;
  safetyCount: number;
  balanceStatus: 'balanced' | 'reach_heavy' | 'conservative' | 'incomplete';
  balanceMessage: string;
  highestIeltsRequired: number;
  highestToeflRequired: number;
  satRequirementFound: boolean;
  satRequiredUniversities: string[];
  earliestDeadline: { uniName: string; date: string; type: string };
  needBlindFound: boolean;
  criticalGaps: string[];
  strategicAdvice: string[];
}
