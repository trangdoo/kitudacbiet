// Minimal sanitization helpers — use before persisting user-supplied HTML/strings.
const DANGEROUS_PATTERNS = [
  /<script[\s\S]*?<\/script>/gi,
  /on\w+\s*=\s*"[^"]*"/gi,
  /on\w+\s*=\s*'[^']*'/gi,
  /javascript:/gi,
];

export function sanitizeHtml(input: string): string {
  let out = input;
  for (const p of DANGEROUS_PATTERNS) out = out.replace(p, "");
  return out;
}

export function sanitizeText(input: string, max = 500): string {
  return input.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, "").slice(0, max);
}

export function isSafeUrl(url: string): boolean {
  try {
    const u = new URL(url);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
}
