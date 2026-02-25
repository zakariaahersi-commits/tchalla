import { createContext, useContext, useReducer, useEffect, type ReactNode } from 'react';
import type { AppState, AppAction, Challenge } from './types';
import { MOCK_COHORT, MISSED_DAYS_THRESHOLD, TOTAL_DAYS } from './data';

const STORAGE_KEY = 'shippa_state';

function calculateCurrentDay(startDate: string): number {
  const start = new Date(startDate);
  const now = new Date();
  const diffMs = now.getTime() - start.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24)) + 1;
  return Math.min(Math.max(diffDays, 1), TOTAL_DAYS + 1);
}

function checkAutoKill(challenge: Challenge): Challenge {
  if (
    challenge.status === 'killed' ||
    challenge.status === 'shipped' ||
    challenge.status === 'pivoted'
  ) {
    return challenge;
  }

  const day = calculateCurrentDay(challenge.startDate);

  if (day > TOTAL_DAYS && !challenge.decision) {
    return {
      ...challenge,
      status: 'killed',
      currentDay: day,
      decision: 'kill',
      decisionDate: new Date().toISOString(),
    };
  }

  if (challenge.missedDays >= MISSED_DAYS_THRESHOLD && challenge.status !== 'at_risk') {
    return { ...challenge, status: 'at_risk', currentDay: day };
  }

  return { ...challenge, currentDay: day };
}

const initialState: AppState = {
  page: 'landing',
  challenge: null,
  cohort: MOCK_COHORT,
  hasCommitted: false,
};

function loadState(): AppState {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return initialState;
    const parsed = JSON.parse(stored) as AppState;

    if (parsed.challenge) {
      parsed.challenge = checkAutoKill(parsed.challenge);
      parsed.challenge.currentDay = calculateCurrentDay(parsed.challenge.startDate);
    }

    return parsed;
  } catch {
    return initialState;
  }
}

function saveState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage full or unavailable
  }
}

function reducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_PAGE':
      return { ...state, page: action.page };

    case 'COMMIT':
      return { ...state, hasCommitted: true, page: 'intake' };

    case 'CREATE_CHALLENGE':
      return { ...state, challenge: action.challenge, page: 'dashboard' };

    case 'ADD_PROOF': {
      if (!state.challenge) return state;
      return {
        ...state,
        challenge: {
          ...state.challenge,
          proofs: [...state.challenge.proofs, action.proof],
          points: state.challenge.points + 8,
          lastActionDate: new Date().toISOString(),
          missedDays: 0,
        },
      };
    }

    case 'UPDATE_STATUS': {
      if (!state.challenge) return state;
      return {
        ...state,
        challenge: { ...state.challenge, status: action.status },
      };
    }

    case 'ADD_POINTS': {
      if (!state.challenge) return state;
      return {
        ...state,
        challenge: { ...state.challenge, points: state.challenge.points + action.points },
      };
    }

    case 'MAKE_DECISION': {
      if (!state.challenge) return state;
      const status =
        action.decision === 'ship'
          ? ('shipped' as const)
          : action.decision === 'kill'
            ? ('killed' as const)
            : ('pivoted' as const);
      return {
        ...state,
        challenge: {
          ...state.challenge,
          decision: action.decision,
          decisionDate: new Date().toISOString(),
          status,
        },
        page: 'decision',
      };
    }

    case 'ADVANCE_DAY': {
      if (!state.challenge) return state;
      const startDate = new Date(state.challenge.startDate);
      startDate.setDate(startDate.getDate() - 1);
      const updated = { ...state.challenge, startDate: startDate.toISOString() };
      return {
        ...state,
        challenge: checkAutoKill({
          ...updated,
          currentDay: calculateCurrentDay(updated.startDate),
        }),
      };
    }

    case 'RECORD_ACTION': {
      if (!state.challenge) return state;
      return {
        ...state,
        challenge: {
          ...state.challenge,
          lastActionDate: new Date().toISOString(),
          missedDays: 0,
          points: state.challenge.points + 3,
        },
      };
    }

    case 'RESET':
      localStorage.removeItem(STORAGE_KEY);
      return initialState;

    default:
      return state;
  }
}

const AppContext = createContext<{ state: AppState; dispatch: React.Dispatch<AppAction> } | null>(
  null,
);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadState);

  useEffect(() => {
    saveState(state);
  }, [state]);

  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
