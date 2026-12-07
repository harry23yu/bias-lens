import { type backendFlag } from '../types/review';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

export interface UploadTranscriptResponse {
  id: string;
  turnCount: number;
}

export interface FlagsResponse {
  flags: backendFlag[];
}

export async function uploadTranscript(text: string): Promise<UploadTranscriptResponse> {
  const res = await fetch(`${API_BASE_URL}/transcripts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  });

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const lineInfo = data && typeof data.line === 'number' ? ` (line ${data.line})` : '';
    const message = data && data.error ? `${data.error}${lineInfo}` : `Upload failed (${res.status})${lineInfo}`;
    throw new Error(message);
  }

  return data as UploadTranscriptResponse;
}

export async function detectFlags(transcriptId: string): Promise<FlagsResponse> {
  const res = await fetch(`${API_BASE_URL}/transcripts/${encodeURIComponent(transcriptId)}/detect`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({}),
  });

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const problems = data && Array.isArray(data.problems) ? `: ${data.problems.join('; ')}` : '';
    throw new Error(`Detection failed (${res.status})${problems}`);
  }

  return data as FlagsResponse;
}

export async function fetchFlags(transcriptId: string): Promise<FlagsResponse> {
  const res = await fetch(`${API_BASE_URL}/transcripts/${encodeURIComponent(transcriptId)}/flags`);

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const message = data && data.error ? data.error : `Failed to load flags (${res.status})`;
    throw new Error(message);
  }

  return data as FlagsResponse;
}