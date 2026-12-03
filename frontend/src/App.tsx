import { useState } from 'react';
import { type backendFlag, type JudgementStatus,  type ReviewerJudgment, type Turn } from './types/review';
import { detectFlags, fetchFlags, uploadTranscript } from './api/transcriptAPI';
import { getFlagKey, parseTranscriptTurns } from './utils/parseTurns';
import { TranscriptViewer } from './components/transcript/TranscriptViewer';
import { FlagCard } from './components/evaluation/flagCard';
import './App.css';

const SAMPLE_SYNTHETIC_TRANSCRIPT = [
  'Therapist: How was your week?',
  'Client: It was fine, I guess.',
  "Therapist: Let's talk about your job, not your accent.",
].join('\n');

export function App() {
  const [rawText, setRawText] = useState<string>(SAMPLE_SYNTHETIC_TRANSCRIPT);
  const [transcriptId, setTranscriptId] = useState<string | null>(null);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [flags, setFlags] = useState<backendFlag[]>([]);
  const [selectedFlagKey, setSelectedFlagKey] = useState<string | null>(null);
  const [judgments, setJudgments] = useState<Record<string, ReviewerJudgment>>({});
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const hydrateFlags = (incomingFlags: backendFlag[]) => {
    setFlags(incomingFlags);
    const nextJudgments: Record<string, ReviewerJudgment> = {};
    incomingFlags.forEach((flag, idx) => {
      const key = getFlagKey(flag, idx);
      nextJudgments[key] = { flagKey: key, status: 'pending', annotation: '' };
    });
    setJudgments(nextJudgments);
    setSelectedFlagKey(incomingFlags.length > 0 ? getFlagKey(incomingFlags[0], 0) : null);
  };

  const handleAnalyze = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const uploaded = await uploadTranscript(rawText);
      setTranscriptId(uploaded.id);
      setTurns(parseTranscriptTurns(rawText));

      const detected = await detectFlags(uploaded.id);
      hydrateFlags(detected.flags);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unexpected error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefreshFlags = async () => {
    if (!transcriptId) return;
    setIsLoading(true);
    setError(null);
    try {
      const result = await fetchFlags(transcriptId);
      hydrateFlags(result.flags);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to refresh flags');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDecision = (flagKey: string, status: JudgementStatus) => {
    setJudgments((prev) => ({
      ...prev,
      [flagKey]: { ...prev[flagKey], status },
    }));
  };

  const handleAnnotate = (flagKey: string, annotation: string) => {
    setJudgments((prev) => ({
      ...prev,
      [flagKey]: { ...prev[flagKey], annotation },
    }));
  };

  return (
    <div className="evaluation-page">
      <header className="evaluation-page__header">
        <h1 className="evaluation-page__title">Bias Lens — Transcript Review</h1>
        <p className="evaluation-page__subtitle">
          Submit a synthetic/de-identified counseling transcript (<code>Speaker: message</code> per line) to run bias detection.
        </p>
      </header>

      <section className="evaluation-page__input-section">
        <textarea
          rows={5}
          value={rawText}
          onChange={(e) => setRawText(e.target.value)}
          className="evaluation-page__textarea"
        />
        <div className="evaluation-page__controls">
          <button
            type="button"
            disabled={isLoading || !rawText.trim()}
            onClick={handleAnalyze}
            className="evaluation-page__btn evaluation-page__btn--primary"
          >
            {isLoading ? 'Running...' : 'Upload & Detect Flags'}
          </button>

          {transcriptId && (
            <button
              type="button"
              disabled={isLoading}
              onClick={handleRefreshFlags}
              className="evaluation-page__btn evaluation-page__btn--secondary"
            >
              Reload Stored Flags
            </button>
          )}

          {transcriptId && (
            <span className="evaluation-page__transcript-id">
              Transcript ID: <code>{transcriptId}</code>
            </span>
          )}
        </div>
      </section>

      {error && <div className="evaluation-page__error">{error}</div>}

      {turns.length > 0 && (
        <div className="evaluation-page__workspace">
          <section>
            <h2 className="evaluation-page__section-title">Transcript</h2>
            <TranscriptViewer
              turns={turns}
              flags={flags}
              selectedFlagKey={selectedFlagKey}
              judgments={judgments}
              onSelectFlag={setSelectedFlagKey}
            />
          </section>

          <section>
            <h2 className="evaluation-page__section-title">
              Detected Flags ({flags.length})
            </h2>
            <div className="evaluation-page__flag-list">
              {flags.map((flag, idx) => {
                const key = getFlagKey(flag, idx);
                return (
                  <FlagCard
                    key={key}
                    flag={flag}
                    judgment={judgments[key]}
                    isSelected={key === selectedFlagKey}
                    onSelect={() => setSelectedFlagKey(key)}
                    onDecision={(status) => handleDecision(key, status)}
                    onAnnotate={(note) => handleAnnotate(key, note)}
                  />
                );
              })}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

export default App;