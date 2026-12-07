import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import {
  AnthropicAdapter,
  buildPrompt,
  createAnthropicAdapter,
  DEFAULT_MODEL,
  parseRawFlags,
  type MessagesClient,
} from "./anthropic-adapter";
import { splitTurns } from "../turns";
import { categories as cmoCategories, CMO_CATEGORY_ID } from "../categories";
import { validateFlags } from "../flags/validate";

const turns = splitTurns(
  ["Therapist: How was your week?", "Client: It was fine, I guess."].join("\n"),
);
const categories = [{ id: "cultural-bias", description: "Comments on a client's background." }];
const cmoTurns = splitTurns(
  "Client: People make fun of my accent at work.\nTherapist: Are you getting enough sleep?",
);

/** Mock client: records each call and replies with the given text. No network. */
function mockClient(reply: string) {
  const calls: Parameters<MessagesClient["messages"]["create"]>[0][] = [];
  const client: MessagesClient = {
    messages: {
      async create(params) {
        calls.push(params);
        return { content: [{ type: "text", text: reply }] };
      },
    },
  };
  return { client, calls };
}

describe("buildPrompt", () => {
  it("lists category ids and numbered turns", () => {
    const prompt = buildPrompt({ turns, categories });
    expect(prompt).toContain("- cultural-bias: Comments on a client's background.");
    expect(prompt).toContain("[0] Therapist: How was your week?");
    expect(prompt).toContain("[1] Client: It was fine, I guess.");
  });
});

describe("parseRawFlags", () => {
  it("parses a bare JSON array", () => {
    const flags = parseRawFlags('[{"turnIndex":0,"start":0,"end":3,"category":"x","confidence":0.5,"rationale":"r"}]');
    expect(flags).toHaveLength(1);
    expect(flags[0].turnIndex).toBe(0);
  });

  it("parses a JSON array wrapped in a code fence", () => {
    const flags = parseRawFlags("```json\n[]\n```");
    expect(flags).toEqual([]);
  });

  it("rejects a reply that is not JSON", () => {
    expect(() => parseRawFlags("Sorry, I cannot help with that.")).toThrow("not valid JSON");
  });

  it("rejects JSON that is not an array", () => {
    expect(() => parseRawFlags('{"flags": []}')).toThrow("not a JSON array");
  });
});

describe("AnthropicAdapter.detect", () => {
  it("sends one user message with the prompt and returns the parsed flags", async () => {
    const reply = '[{"turnIndex":1,"start":0,"end":6,"category":"cultural-bias","confidence":0.7,"rationale":"made-up"}]';
    const { client, calls } = mockClient(reply);
    const adapter = new AnthropicAdapter(client, "test-model");

    const flags = await adapter.detect({ turns, categories });

    expect(adapter.detector).toBe("llm");
    expect(flags).toHaveLength(1);
    expect(flags[0].category).toBe("cultural-bias");
    expect(calls).toHaveLength(1);
    expect(calls[0].model).toBe("test-model");
    expect(calls[0].messages[0].role).toBe("user");
    expect(calls[0].messages[0].content).toContain("[1] Client: It was fine, I guess.");
    expect(calls[0]).not.toHaveProperty("system");
  });

  it("uses the default model when none is given", async () => {
    const { client, calls } = mockClient("[]");
    await new AnthropicAdapter(client).detect({ turns, categories });
    expect(calls[0].model).toBe(DEFAULT_MODEL);
  });

  it("sends the versioned Markdown file as a separate system prompt for CMO", async () => {
    const { client, calls } = mockClient("[]");
    await new AnthropicAdapter(client).detect({ turns: cmoTurns, categories: cmoCategories });
    const expected = readFileSync(
      new URL("../../docs/Classification/cmo-system-prompt-v0.1.md", import.meta.url),
      "utf8",
    ).trim();
    expect(expected).not.toBe("");
    expect(calls).toHaveLength(1);
    expect(calls[0].system).toBe(expected);
    expect(calls[0].system).not.toContain(cmoTurns[0].text);
    expect(calls[0].messages[0].content).toContain("[0] Client: People make fun of my accent at work.");
    expect(calls[0].messages[0].content).toContain("[1] Therapist: Are you getting enough sleep?");
    expect(calls[0].messages[0].content).toContain('"turnIndex": number');
    expect(calls[0].messages[0].content).toContain("cultural-missed-opportunity");
  });

  it("keeps the existing flag validation contract for a simulated CMO response", async () => {
    const reply = JSON.stringify([{
      turnIndex: 1,
      start: 0,
      end: cmoTurns[1].text.length,
      category: CMO_CATEGORY_ID,
      confidence: 0.8,
      rationale: "The therapist redirects the accent-related concern in client turn 0 without acknowledgment.",
    }]);
    const { client } = mockClient(reply);
    const adapter = new AnthropicAdapter(client);
    const raw = await adapter.detect({ turns: cmoTurns, categories: cmoCategories });
    const flags = validateFlags(raw, cmoTurns, cmoCategories, adapter.detector);
    expect(flags).toHaveLength(1);
    expect(flags[0].text).toBe(cmoTurns[1].text);
    expect(flags[0].category).toBe(CMO_CATEGORY_ID);
  });

  it("accepts an empty simulated CMO response without inventing a flag", async () => {
    const { client } = mockClient("[]");
    const adapter = new AnthropicAdapter(client);
    const raw = await adapter.detect({ turns: cmoTurns, categories: cmoCategories });
    expect(validateFlags(raw, cmoTurns, cmoCategories, adapter.detector)).toEqual([]);
  });
});

describe("createAnthropicAdapter", () => {
  it("throws when ANTHROPIC_API_KEY is not set", () => {
    expect(() => createAnthropicAdapter({})).toThrow("ANTHROPIC_API_KEY is not set");
  });

  it("builds an adapter when the key is set, without calling the network", () => {
    const adapter = createAnthropicAdapter({ ANTHROPIC_API_KEY: "test-key-not-real" });
    expect(adapter.detector).toBe("llm");
  });
});
