import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { categories } from "./categories";

const examplesPath = fileURLToPath(new URL("../docs/Classification/examples.json", import.meta.url));
const examples: Array<{ id: string; category_id: string }> = JSON.parse(readFileSync(examplesPath, "utf8"));

describe("placeholder categories", () => {
  it("has examples to check against", () => {
    expect(examples.length).toBeGreaterThan(0);
  });

  it("every example category_id is in the category list", () => {
    const ids = new Set(categories.map((c) => c.id));
    for (const example of examples) {
      expect(ids.has(example.category_id), `${example.id} uses ${example.category_id}`).toBe(true);
    }
  });
});
