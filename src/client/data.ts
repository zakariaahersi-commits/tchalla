import type { CohortMember, Milestone, SpellPrompt } from './types';

export const CHALLENGE_FEE = 29;
export const MAX_COHORT_SIZE = 50;
export const MISSED_DAYS_THRESHOLD = 2;
export const TOTAL_DAYS = 10;

export const MILESTONES: Milestone[] = [
  {
    day: 1,
    title: 'DEFINE THE TARGET',
    subtitle: 'Day 1',
    description: 'One-sentence problem. Who exactly feels this pain. Kill condition defined.',
    requirements: [
      'Write one-sentence problem statement',
      'Define exact target person',
      'Set kill criteria (e.g. "If fewer than 5 people respond, kill")',
    ],
    proofRequired: true,
  },
  {
    day: 3,
    title: 'OFFER CLARITY',
    subtitle: 'Day 3',
    description: 'Clear value proposition. Basic landing page copy. First draft post.',
    requirements: [
      'Write clear value proposition',
      'Create basic landing page copy (use SpellBook)',
      'Draft first public post',
    ],
    proofRequired: true,
  },
  {
    day: 5,
    title: 'PUBLIC EXPOSURE',
    subtitle: 'Day 5 \u2014 CRITICAL',
    description: 'Go public. This is the psychological break point. No hiding.',
    requirements: [
      'Publish on LinkedIn OR Instagram',
      'Share landing page publicly',
      'Send to at least 5 people directly',
    ],
    proofRequired: true,
    isCritical: true,
  },
  {
    day: 7,
    title: 'REAL OUTREACH',
    subtitle: 'Day 7',
    description: 'DM strangers. Ask for feedback. Collect objections.',
    requirements: [
      'DM at least 10 strangers about your idea',
      'Ask for honest, brutal feedback',
      'Document all objections received',
    ],
    proofRequired: true,
  },
  {
    day: 10,
    title: 'DECISION',
    subtitle: 'Day 10 \u2014 FINAL',
    description: 'Ship further, pivot, or kill. No limbo. No "almost."',
    requirements: [
      'Review all feedback and signal received',
      'Make final decision: SHIP / PIVOT / KILL',
      'Document your reasoning',
    ],
    proofRequired: false,
  },
];

export const MOCK_COHORT: CohortMember[] = [
  {
    id: 'c1',
    name: 'Alex K.',
    idea: 'AI resume screener for recruiters',
    currentDay: 8,
    points: 94,
    status: 'active',
    proofsCount: 7,
  },
  {
    id: 'c2',
    name: 'Priya S.',
    idea: 'Freelancer invoice automation',
    currentDay: 7,
    points: 82,
    status: 'active',
    proofsCount: 6,
  },
  {
    id: 'c3',
    name: 'Marcus J.',
    idea: 'Neighborhood tool-sharing app',
    currentDay: 6,
    points: 71,
    status: 'active',
    proofsCount: 5,
  },
  {
    id: 'c4',
    name: 'Elena R.',
    idea: 'Meal prep subscription box',
    currentDay: 5,
    points: 63,
    status: 'active',
    proofsCount: 4,
  },
  {
    id: 'c5',
    name: 'Jordan T.',
    idea: 'Gym habit streak tracker',
    currentDay: 4,
    points: 38,
    status: 'at_risk',
    proofsCount: 2,
  },
  {
    id: 'c6',
    name: 'Kai W.',
    idea: 'Discord community analytics',
    currentDay: 7,
    points: 78,
    status: 'active',
    proofsCount: 5,
  },
  {
    id: 'c7',
    name: 'Lena M.',
    idea: 'Plant care reminder app',
    currentDay: 3,
    points: 15,
    status: 'killed',
    proofsCount: 1,
  },
  {
    id: 'c8',
    name: 'Devon A.',
    idea: 'Side-project accountability bot',
    currentDay: 10,
    points: 105,
    status: 'shipped',
    proofsCount: 8,
  },
  {
    id: 'c9',
    name: 'Noor H.',
    idea: 'Local event discovery for introverts',
    currentDay: 5,
    points: 52,
    status: 'active',
    proofsCount: 3,
  },
  {
    id: 'c10',
    name: 'Chris B.',
    idea: 'AI-powered cold email writer',
    currentDay: 6,
    points: 44,
    status: 'at_risk',
    proofsCount: 3,
  },
];

export const SPELL_PROMPTS: SpellPrompt[] = [
  // Landing Page
  {
    id: 'lp1',
    category: 'landing-page',
    title: 'Hero Section Generator',
    prompt:
      'Write a landing page hero section for my idea: "[IDEA]". Target user: [TARGET]. Pain point: [PAIN]. Keep it under 50 words. Make it punchy. No fluff.',
    effectiveness: 88,
  },
  {
    id: 'lp2',
    category: 'landing-page',
    title: 'CTA Copy Generator',
    prompt:
      'Generate 5 call-to-action button texts for a landing page about: "[IDEA]". Each must be under 5 words. Make them action-oriented and urgent.',
    effectiveness: 82,
  },
  // LinkedIn
  {
    id: 'li1',
    category: 'linkedin',
    title: 'First Public Post',
    prompt:
      'Write a LinkedIn post announcing I\'m building "[IDEA]" to solve [PAIN] for [TARGET]. Make it personal, vulnerable, and ask for feedback. Under 200 words. No hashtag spam.',
    effectiveness: 91,
  },
  {
    id: 'li2',
    category: 'linkedin',
    title: 'Progress Update Post',
    prompt:
      'Write a LinkedIn post sharing progress on "[IDEA]". Include: what I learned, what surprised me, and one specific ask for my network. Under 150 words.',
    effectiveness: 85,
  },
  // Instagram
  {
    id: 'ig1',
    category: 'instagram',
    title: 'Story Slide Deck',
    prompt:
      'Create 5 Instagram story slides for "[IDEA]". Slide 1: Hook question. Slide 2: The problem. Slide 3: My solution. Slide 4: Early proof. Slide 5: CTA. Keep each under 20 words.',
    effectiveness: 79,
  },
  // DM Outreach
  {
    id: 'dm1',
    category: 'dm-outreach',
    title: 'Cold DM Template',
    prompt:
      'Write a cold DM to a stranger who might have the problem "[PAIN]". Be respectful, brief, and ask ONE specific question. Under 50 words. No pitch.',
    effectiveness: 87,
  },
  {
    id: 'dm2',
    category: 'dm-outreach',
    title: 'Follow-up DM',
    prompt:
      'Write a follow-up DM for someone who didn\'t reply to my first message about "[IDEA]". Be human, not pushy. Offer value. Under 40 words.',
    effectiveness: 74,
  },
  // Feedback
  {
    id: 'fb1',
    category: 'feedback',
    title: 'Feedback Extraction',
    prompt:
      'Create 5 specific questions to ask early users/testers of "[IDEA]". Avoid yes/no questions. Focus on behavior, not opinions. Each under 15 words.',
    effectiveness: 93,
  },
  {
    id: 'fb2',
    category: 'feedback',
    title: 'Objection Handler',
    prompt:
      'I received this objection about my idea "[IDEA]": "[OBJECTION]". Help me determine: Is this a real signal or noise? What should I do about it? Be brutally honest.',
    effectiveness: 86,
  },
];

export const POINTS = {
  PUBLIC_POST: 10,
  LINK_SHARE: 5,
  PROOF_UPLOAD: 8,
  FEEDBACK_RECEIVED: 12,
  DAILY_ACTION: 3,
  MILESTONE_COMPLETE: 15,
} as const;

export function getCurrentMilestone(day: number): Milestone | null {
  const sorted = [...MILESTONES].toSorted((a, b) => b.day - a.day);
  return sorted.find((m) => m.day <= day) ?? null;
}

export function getNextMilestone(day: number): Milestone | null {
  return MILESTONES.find((m) => m.day > day) ?? null;
}

export function getDayActions(day: number): string[] {
  const milestone = MILESTONES.find((m) => m.day === day);
  if (milestone) return milestone.requirements;

  if (day === 2)
    return [
      'Refine your problem statement',
      'Research 3 competitors',
      'List 5 potential early users',
    ];
  if (day === 4)
    return [
      'Finalize landing page copy',
      'Set up a simple landing page',
      'Prepare your first public post draft',
    ];
  if (day === 6)
    return ['Follow up on Day 5 outreach', 'Track who responded', 'Document initial reactions'];
  if (day === 8)
    return [
      'Compile all feedback received',
      'Identify top 3 objections',
      'Decide if signal is strong enough',
    ];
  if (day === 9)
    return ['Final outreach push', 'Prepare decision summary', 'Reflect on the journey'];

  return ['Take daily action on your challenge', 'Document progress'];
}
