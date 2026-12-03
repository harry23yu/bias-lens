export interface Turn {
    turnIndex: number;
    speaker: string;
    text: string;
}

export interface backendFlag{
    id?: string;
  turnIndex: number;
  start: number;
  end: number;
  text: string;
  category: string;
  confidence: number;
  rationale: string;
  detector: string;
}

export type JudgementStatus = 'pending' | 'accepted' | 'rejected';

export interface ReviewerJudgment {
  flagKey: string;
  status: JudgementStatus;
  annotation: string;
}