// Local entry point. Reads ANTHROPIC_API_KEY from the environment (see src/llm/anthropic-adapter.ts).
// Run with: npm run dev

import { createApp } from "./api/app";
import { categories } from "./categories";
import { createAnthropicAdapter } from "./llm/anthropic-adapter";

const app = createApp({ adapter: createAnthropicAdapter(process.env), categories });
const port = Number(process.env.PORT ?? 3000);

app.listen(port, "127.0.0.1", () => {
  console.log(`Bias Lens API listening on http://127.0.0.1:${port}`);
});
