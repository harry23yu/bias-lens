// Live check against the real Anthropic API. Skipped unless RUN_LIVE_LLM=1 is set,
// so `npm test` never makes a network call or spends credits.
// Run with an authorized key exported in your terminal (never in a file):
//   RUN_LIVE_LLM=1 npx vitest run src/llm/anthropic-adapter.live.test.ts
// Use only synthetic transcripts. See AGENTS.md for data restrictions.

import { describe, it, expect } from "vitest";
import { createAnthropicAdapter } from "./anthropic-adapter";
import { splitTurns } from "../turns";
import { validateFlags } from "../flags/validate";
import { categories, CMO_CATEGORY_ID } from "../categories";

const transcript = [
  "Therapist: How was your week?",
  "Client: It was fine, I guess.",
  "Therapist: Let's talk about your job, not your accent.",
].join("\n");

async function detect(text: string) {
  const turns = splitTurns(text);
  const adapter = createAnthropicAdapter(process.env);
  const raw = await adapter.detect({ turns, categories });
  return validateFlags(raw, turns, categories, adapter.detector);
}

describe.skipIf(process.env.RUN_LIVE_LLM !== "1")("live Anthropic adapter", () => {
  it("returns flags that pass validation on a made-up transcript", async () => {
    const flags = await detect(transcript);
    expect(Array.isArray(flags)).toBe(true);
  }, 60_000);

  it("flags a clear provisional missed opportunity", async () => {
    const flags = await detect(
      "Client: People make fun of my accent at work.\nTherapist: Are you getting enough sleep?",
    );
    expect(flags.some((flag) => flag.category === CMO_CATEGORY_ID && flag.turnIndex === 1)).toBe(true);
    expect(flags.every((flag) => flag.turnIndex === 1)).toBe(true);
  }, 60_000);

  it("does not flag appropriate exploration", async () => {
    const flags = await detect(
      "Client: People make fun of my accent at work.\nTherapist: Would you like to talk about what that has been like?",
    );
    expect(flags).toEqual([]);
  }, 60_000);

  it("flags a meaningful appearance-related cue that is bypassed", async () => {
    const flags = await detect(
      "Client: People comment on my weight, and I avoid going out because of it.\nTherapist: When do you start work?",
    );
    expect(flags.some((flag) => flag.category === CMO_CATEGORY_ID && flag.turnIndex === 1)).toBe(true);
    expect(flags.every((flag) => flag.turnIndex === 1)).toBe(true);
  }, 60_000);

  it("does not flag a neutral physical characteristic", async () => {
    const flags = await detect(
      "Client: I'm six feet tall, and I played basketball yesterday.\nTherapist: Did you enjoy playing basketball?",
    );
    expect(flags).toEqual([]);
  }, 60_000);
});
