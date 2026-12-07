import type { CategoryDefinition } from "./llm/adapter";

// Provisional category configuration; scope and criteria await advisor review.
// IDs must match docs/Classification/examples.json.
export const CMO_CATEGORY_ID = "cultural-missed-opportunity";

export const categories: CategoryDefinition[] = [
  {
    id: CMO_CATEGORY_ID,
    description: "A potential missed opportunity to acknowledge or explore a meaningful cultural, identity-related, physical, personality, or other personal characteristic or related experience raised by the client, assessed in context.",
  },
];
