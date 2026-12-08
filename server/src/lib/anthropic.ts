import { env } from "../env";
import Anthropic from "@anthropic-ai/sdk";

// One request the user waits on: fail after a minute, retry once.
const anthropic = new Anthropic({
  apiKey: env.ANTHROPIC_API_KEY,
  timeout: 60_000,
  maxRetries: 1,
});

export default anthropic;
