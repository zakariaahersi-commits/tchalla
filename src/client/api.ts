// Shippa API client
// MVP uses localStorage — this module is the future API integration point

const API_BASE = '/api/shippa';

async function apiRequest<T>(path: string, options: globalThis.RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  } as globalThis.RequestInit);

  if (!response.ok) {
    const data = (await response.json()) as { error?: string };
    throw new Error(data.error || `API error: ${response.status}`);
  }

  return (await response.json()) as T;
}

export interface CreateChallengeRequest {
  idea: string;
  targetUser: string;
  painPoint: string;
}

export interface ChallengeResponse {
  id: string;
  status: string;
  currentDay: number;
  points: number;
}

export async function createChallenge(data: CreateChallengeRequest): Promise<ChallengeResponse> {
  return apiRequest<ChallengeResponse>('/challenges', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function getChallenge(id: string): Promise<ChallengeResponse> {
  return apiRequest<ChallengeResponse>(`/challenges/${id}`);
}

export async function submitProof(
  challengeId: string,
  proof: { type: string; content: string },
): Promise<{ success: boolean }> {
  return apiRequest<{ success: boolean }>(`/challenges/${challengeId}/proof`, {
    method: 'POST',
    body: JSON.stringify(proof),
  });
}

export async function makeDecision(
  challengeId: string,
  decision: string,
): Promise<{ success: boolean }> {
  return apiRequest<{ success: boolean }>(`/challenges/${challengeId}/decision`, {
    method: 'POST',
    body: JSON.stringify({ decision }),
  });
}
