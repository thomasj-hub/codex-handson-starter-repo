import { type LogoBrief } from "./types";

const brandDenylist = [
  "nike",
  "adidas",
  "apple",
  "google",
  "amazon",
  "facebook",
  "meta",
  "tesla",
  "microsoft",
  "coca cola",
  "coca-cola",
  "pepsi",
  "starbucks",
  "twitter",
  "x.com",
  "netflix",
  "samsung",
  "intel",
  "ibm",
  "mcdonald's",
  "mcdonalds",
];

const copyPatterns = ["copy", "replicate", "clone", "look like", "similar to", "logo of"];

export function containsBrandReference(text: string | undefined | null): string | null {
  if (!text) return null;
  const lower = text.toLowerCase();
  const matched = brandDenylist.find((brand) => lower.includes(brand));
  return matched ?? null;
}

export function containsCopyPattern(text: string | undefined | null): string | null {
  if (!text) return null;
  const lower = text.toLowerCase();
  const pattern = copyPatterns.find((p) => lower.includes(p));
  return pattern ?? null;
}

export function validatePolicy(brief: LogoBrief): { ok: boolean; reason?: string } {
  const fields = [brief.companyName, brief.tagline, brief.industry, brief.mustInclude, brief.avoid].filter(Boolean);
  for (const value of fields) {
    const brand = containsBrandReference(value);
    if (brand) {
      return { ok: false, reason: `Policy blocked: mentions known brand (${brand}).` };
    }
    const pattern = containsCopyPattern(value);
    if (pattern) {
      return { ok: false, reason: `Policy blocked: copycat pattern detected (${pattern}).` };
    }
  }
  return { ok: true };
}
