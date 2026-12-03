import React from 'react';
import { type backendFlag, type ReviewerJudgment, type Turn } from '../../types/review';
import './TranscriptViewer.css';
import { getFlagKey } from '../../utils/parseTurns';

interface TranscriptViewerProps {
  turns: Turn[];
  flags: backendFlag[];
  selectedFlagKey: string | null;
  judgments: Record<string, ReviewerJudgment>;
  onSelectFlag: (flagKey: string) => void;
}

export const TranscriptViewer: React.FC<TranscriptViewerProps> = ({
  turns,
  flags,
  selectedFlagKey,
  judgments,
  onSelectFlag,
}) => {
  return (
    <div className="transcript-viewer">
      {turns.map((turn) => {
        const turnFlags = flags
          .map((flag, idx) => ({ flag, key: getFlagKey(flag, idx) }))
          .filter(({ flag }) => flag.turnIndex === turn.turnIndex)
          .sort((a, b) => a.flag.start - b.flag.start);

        const segments: React.ReactNode[] = [];
        let cursor = 0;

        for (const { flag, key } of turnFlags) {
          if (flag.start > cursor) {
            segments.push(<span key={`txt-${cursor}`}>{turn.text.slice(cursor, flag.start)}</span>);
          }

          const status = judgments[key]?.status ?? 'pending';
          const isSelected = key === selectedFlagKey;
          const highlightClasses = [
            'transcript-flag',
            `transcript-flag--${status}`,
            isSelected ? 'transcript-flag--selected' : '',
          ]
            .filter(Boolean)
            .join(' ');

          segments.push(
            <mark key={key} onClick={() => onSelectFlag(key)} className={highlightClasses}>
              {turn.text.slice(flag.start, flag.end)}
            </mark>
          );

          cursor = flag.end;
        }

        if (cursor < turn.text.length) {
          segments.push(<span key={`txt-end-${cursor}`}>{turn.text.slice(cursor)}</span>);
        }

        return (
          <div key={turn.turnIndex} className="transcript-turn">
            <div className="transcript-turn__header">
              Turn {turn.turnIndex} • {turn.speaker}
            </div>
            <div className="transcript-turn__body">{segments}</div>
          </div>
        );
      })}
    </div>
  );
};