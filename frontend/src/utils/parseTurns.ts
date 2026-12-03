import { type backendFlag,  type Turn } from '../types/review';

export function getFlagKey(flag: backendFlag, index: number): string {
  return flag.id || `${flag.turnIndex}-${flag.start}-${flag.end}-${index}`;
}

export function parseTranscriptTurns(rawText: string): Turn[] {
  return rawText
    .split(/\r?\n/)
    .filter((line) => line.trim().length > 0)
    .map((line, turnIndex) => {
      const colonIdx = line.indexOf(':');
      if (colonIdx === -1) {
        return { turnIndex, speaker: 'Unknown', text: line.trim() };
      }
      return {
        turnIndex,
        speaker: line.slice(0, colonIdx).trim(),
        text: line.slice(colonIdx + 1).trim(),
      };
    });
}