import { Request, Response, Router } from "express";
import protect from "../middleware/protect";
import { FitRequestSchema } from "../schemas/fit";
import { assessFit } from "../fit/assessFit";

const router = Router();

// In memory, so it resets when the server restarts. Fine for v1.
const RATE_LIMIT = 10;
const RATE_WINDOW_MS = 60 * 60 * 1000;
const callsByUser = new Map<string, number[]>();

// Records the call and returns 0, or returns the seconds to wait if the user is over the limit.
function takeRateLimitSlot(userId: string): number {
  const now = Date.now();
  const recent = (callsByUser.get(userId) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_LIMIT) {
    callsByUser.set(userId, recent);
    return Math.ceil((recent[0]! + RATE_WINDOW_MS - now) / 1000);
  }
  recent.push(now);
  callsByUser.set(userId, recent);
  return 0;
}

router.post("/", protect, async (req: Request, res: Response) => {
  try {
    if (!req.userId) {
      res.status(401).json({ error: "Unauthorized" });
      return;
    }

    const parsed = FitRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.flatten().fieldErrors });
      return;
    }

    const retryAfter = takeRateLimitSlot(req.userId);
    if (retryAfter > 0) {
      res.set("Retry-After", String(retryAfter));
      res.status(429).json({ error: "Too many fit assessments. Try again later." });
      return;
    }

    const fit = await assessFit({ ...parsed.data, userId: req.userId });

    switch (fit.outcome) {
      case "ok":
        res.json(fit.result);
        return;
      case "refusal":
        res.status(422).json({ error: "Couldn't assess this CV and posting" });
        return;
      case "invalid_output":
        res.status(502).json({ error: "The assessment came back incomplete. Please try again." });
        return;
      case "unavailable":
        res.status(503).json({ error: "The assessment service is busy. Please try again shortly." });
        return;
      case "upstream_error":
        res.status(500).json({ error: "Something went wrong" });
        return;
    }
  } catch {
    // Never log the error or the body here: either could carry the CV or posting.
    console.error("POST /api/fit failed unexpectedly");
    res.status(500).json({ error: "Something went wrong" });
  }
});

export default router;
