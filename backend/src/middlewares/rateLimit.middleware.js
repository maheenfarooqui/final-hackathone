// Simple in-memory limiter. Local par poori tarah chalta hai.
// Vercel (serverless) par har instance ka apna counter hota hai, isliye wahan yeh "kaafi hadd tak" rokta hai.
export function rateLimit({ windowMs = 60_000, max = 12 } = {}) {
  const hits = new Map();

  return (req, res, next) => {
    const now = Date.now();
    const key = req.user?.id || req.ip;
    const entry = hits.get(key);

    if (!entry || entry.reset <= now) {
      hits.set(key, { count: 1, reset: now + windowMs });
    } else if (++entry.count > max) {
      res.set("Retry-After", String(Math.ceil((entry.reset - now) / 1000)));
      return res.status(429).json({ message: "Too many questions. Please wait a minute and try again." });
    }

    // Purani entries saaf karo (memory na barhe)
    if (hits.size > 5000) for (const [k, v] of hits) if (v.reset <= now) hits.delete(k);
    next();
  };
}
