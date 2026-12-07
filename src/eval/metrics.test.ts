import { describe, expect, it } from "vitest";
import { scoreByCategory, type Span } from "./metrics";

const C = "cultural-missed-opportunity";

describe("scoreByCategory", () => {
  it("matches the hand-worked example: 5 flags, 4 labels, 3 correct", () => {
    const labels: Span[] = [
      { turnIndex: 0, start: 0, end: 5, category: C },
      { turnIndex: 1, start: 0, end: 5, category: C },
      { turnIndex: 2, start: 0, end: 5, category: C },
      { turnIndex: 3, start: 0, end: 5, category: C },
    ];
    const flags: Span[] = [
      { turnIndex: 0, start: 0, end: 5, category: C }, // correct
      { turnIndex: 1, start: 2, end: 4, category: C }, // correct: partial overlap counts
      { turnIndex: 2, start: 0, end: 5, category: C }, // correct
      { turnIndex: 4, start: 0, end: 5, category: C }, // false positive: no label in turn 4
      { turnIndex: 5, start: 0, end: 5, category: C }, // false positive: no label in turn 5
    ];

    const [score] = scoreByCategory(flags, labels);
    expect(score).toMatchObject({ category: C, truePositives: 3, falsePositives: 2, falseNegatives: 1 });
    expect(score.precision).toBeCloseTo(0.6);
    expect(score.recall).toBeCloseTo(0.75);
  });

  it("gives precision as null (not zero) when a category has no flags", () => {
    const labels: Span[] = [{ turnIndex: 0, start: 0, end: 5, category: C }];

    const [score] = scoreByCategory([], labels);
    expect(score).toMatchObject({ truePositives: 0, falsePositives: 0, falseNegatives: 1, precision: null, recall: 0 });
  });

  it("gives recall as null (not zero) when a category has no labels", () => {
    const flags: Span[] = [{ turnIndex: 0, start: 0, end: 5, category: C }];

    const [score] = scoreByCategory(flags, []);
    expect(score).toMatchObject({ truePositives: 0, falsePositives: 1, falseNegatives: 0, precision: 0, recall: null });
  });

  it("does not match across categories, even with the same span", () => {
    const labels: Span[] = [{ turnIndex: 0, start: 0, end: 5, category: "other" }];
    const flags: Span[] = [{ turnIndex: 0, start: 0, end: 5, category: C }];

    const scores = scoreByCategory(flags, labels);
    expect(scores.find((s) => s.category === C)).toMatchObject({ truePositives: 0, falsePositives: 1, precision: 0 });
    expect(scores.find((s) => s.category === "other")).toMatchObject({ truePositives: 0, falseNegatives: 1, recall: 0 });
  });

  it("lets one label match only one flag", () => {
    const labels: Span[] = [{ turnIndex: 0, start: 0, end: 10, category: C }];
    const flags: Span[] = [
      { turnIndex: 0, start: 0, end: 4, category: C },
      { turnIndex: 0, start: 5, end: 9, category: C },
    ];

    const [score] = scoreByCategory(flags, labels);
    expect(score).toMatchObject({ truePositives: 1, falsePositives: 1, falseNegatives: 0 });
  });

  it("does not match spans that only touch at an edge", () => {
    const labels: Span[] = [{ turnIndex: 0, start: 0, end: 5, category: C }];
    const flags: Span[] = [{ turnIndex: 0, start: 5, end: 9, category: C }];

    const [score] = scoreByCategory(flags, labels);
    expect(score).toMatchObject({ truePositives: 0, falsePositives: 1, falseNegatives: 1 });
  });

  it("returns no scores when there is nothing to score", () => {
    expect(scoreByCategory([], [])).toEqual([]);
  });
});
