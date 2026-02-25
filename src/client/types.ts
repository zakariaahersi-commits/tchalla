export type ChallengeStatus = 'active' | 'at_risk' | 'shipped' | 'killed' | 'pivoted';
export type ProofType = 'screenshot' | 'link' | 'text';
export type Page = 'landing' | 'intake' | 'dashboard' | 'decision';

export interface Challenge {
  id: string;
  idea: string;
  targetUser: string;
  painPoint: string;
  refinedProblem: string;
  killCriteria: string;
  speedPlan: string[];
  status: ChallengeStatus;
  startDate: string;
  currentDay: number;
  proofs: Proof[];
  points: number;
  lastActionDate: string | null;
  missedDays: number;
  cohortId: string;
  decision: 'ship' | 'pivot' | 'kill' | null;
  decisionDate: string | null;
}

export interface Proof {
  id: string;
  day: number;
  type: ProofType;
  content: string;
  timestamp: string;
  milestoneDay: number;
}

export interface CohortMember {
  id: string;
  name: string;
  idea: string;
  currentDay: number;
  points: number;
  status: ChallengeStatus;
  proofsCount: number;
}

export interface Milestone {
  day: number;
  title: string;
  subtitle: string;
  description: string;
  requirements: string[];
  proofRequired: boolean;
  isCritical?: boolean;
}

export interface SpellPrompt {
  id: string;
  category: 'landing-page' | 'linkedin' | 'instagram' | 'dm-outreach' | 'feedback';
  title: string;
  prompt: string;
  effectiveness: number;
}

export interface AppState {
  page: Page;
  challenge: Challenge | null;
  cohort: CohortMember[];
  hasCommitted: boolean;
}

export type AppAction =
  | { type: 'SET_PAGE'; page: Page }
  | { type: 'COMMIT' }
  | { type: 'CREATE_CHALLENGE'; challenge: Challenge }
  | { type: 'ADD_PROOF'; proof: Proof }
  | { type: 'UPDATE_STATUS'; status: ChallengeStatus }
  | { type: 'ADD_POINTS'; points: number }
  | { type: 'MAKE_DECISION'; decision: 'ship' | 'pivot' | 'kill' }
  | { type: 'ADVANCE_DAY' }
  | { type: 'RECORD_ACTION' }
  | { type: 'RESET' };
