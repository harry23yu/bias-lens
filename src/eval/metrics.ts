// Per-category precision and recall for detector output against human labels (FR-7).
// A flag and a label match when they are in the same turn, have the same category, and their
// character spans overlap. Each label can be matched by at most one flag, and each flag by at most one label.
// The label format is provisional: see the open question on evaluation labels in the sprint 4 note.

export interface Span {
  turnIndex: number;
  start: number;
  end: number;
  category: string;
}

export interface CategoryScore {
  category: string;
  truePositives: number;
  falsePositives: number;
  falseNegatives: number;
  /** TP / (TP + FP). Null when the detector made no flags in this category (undefined, not zero). */
  precision: number | null;
  /** TP / (TP + FN). Null when there are no human labels in this category (undefined, not zero). */
  recall: number | null;
}

function overlaps(a: Span, b: Span): boolean {
  return a.turnIndex === b.turnIndex && a.category === b.category && a.start < b.end && b.start < a.end;
}

/** Scores every category that appears in either the flags or the labels, sorted by category name. */
export function scoreByCategory(flags: Span[], labels: Span[]): CategoryScore[] {
  const categories = [...new Set([...flags, ...labels].map((s) => s.category))].sort();
  const matchedLabels = new Set<number>();

  // Greedy one-to-one matching: each flag claims the first unclaimed label it overlaps.
  const matchedFlags = new Set<number>();
  flags.forEach((flag, i) => {
    const j = labels.findIndex((label, k) => !matchedLabels.has(k) && overlaps(flag, label));
    if (j >= 0) {
      matchedLabels.add(j);
      matchedFlags.add(i);
    }
  });

  return categories.map((category) => {
    const flagIdx = flags.map((_, i) => i).filter((i) => flags[i].category === category);
    const labelIdx = labels.map((_, i) => i).filter((i) => labels[i].category === category);
    const truePositives = flagIdx.filter((i) => matchedFlags.has(i)).length;
    const falsePositives = flagIdx.length - truePositives;
    const falseNegatives = labelIdx.filter((i) => !matchedLabels.has(i)).length;
    return {
      category,
      truePositives,
      falsePositives,
      falseNegatives,
      precision: flagIdx.length === 0 ? null : truePositives / flagIdx.length,
      recall: labelIdx.length === 0 ? null : truePositives / labelIdx.length,
    };
  });
}
