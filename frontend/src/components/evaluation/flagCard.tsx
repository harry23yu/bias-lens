import React from 'react';
import { type backendFlag, type JudgementStatus, type ReviewerJudgment } from '../../types/review';
import './FlagCard.css';

interface FlagCardProps {
  flag: backendFlag;
  judgment: ReviewerJudgment;
  isSelected: boolean;
  onSelect: () => void;
  onDecision: (status: JudgementStatus) => void;
  onAnnotate: (note: string) => void;
}

export const FlagCard: React.FC<FlagCardProps> = ({
  flag,
  judgment,
  isSelected,
  onSelect,
  onDecision,
  onAnnotate,
}) => {
  const confidencePct = Math.round(flag.confidence * 100);

  return (
    <div
      onClick={onSelect}
      className={`flag-card ${isSelected ? 'flag-card--selected' : ''}`}
    >
      <div className="flag-card__header">
        <span className="flag-card__category">{flag.category}</span>
        <span className="flag-card__badge">
          {confidencePct}% confidence • {flag.detector}
        </span>
      </div>

      <blockquote className="flag-card__excerpt">“{flag.text}”</blockquote>

      <p className="flag-card__rationale">{flag.rationale}</p>

      <div className="flag-card__actions" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          onClick={() => onDecision('accepted')}
          className={`flag-card__btn flag-card__btn--accept ${
            judgment.status === 'accepted' ? 'is-active' : ''
          }`}
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => onDecision('rejected')}
          className={`flag-card__btn flag-card__btn--reject ${
            judgment.status === 'rejected' ? 'is-active' : ''
          }`}
        >
          Reject
        </button>
      </div>

      <div onClick={(e) => e.stopPropagation()}>
        <label htmlFor={`note-${judgment.flagKey}`} className="flag-card__label">
          Reviewer Annotation
        </label>
        <textarea
          id={`note-${judgment.flagKey}`}
          rows={2}
          value={judgment.annotation}
          onChange={(e) => onAnnotate(e.target.value)}
          placeholder="Add context or reason for accepting/rejecting..."
          className="flag-card__textarea"
        />
      </div>
    </div>
  );
};