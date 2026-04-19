import { applyFont, BUILTIN_FONTS, TEMPLATES, type FontMapping } from "./fontEngine";

export type GeneratedName = {
  name: string;
  style: string;
};

export function generateNames(
  input: string,
  opts: { extraFonts?: Record<string, FontMapping>; limit?: number } = {}
): GeneratedName[] {
  const clean = input.trim();
  if (!clean) return [];

  const fonts = { ...BUILTIN_FONTS, ...(opts.extraFonts ?? {}) };
  const limit = opts.limit ?? 60;

  const out: GeneratedName[] = [];

  // 1. Pure font transforms
  for (const [style, map] of Object.entries(fonts)) {
    out.push({ name: applyFont(clean, map), style });
  }

  // 2. Template-wrapped (using a couple of nice fonts)
  const decorativeFonts: [string, FontMapping][] = [
    ["bold", fonts.bold],
    ["script", fonts.script],
    ["fraktur", fonts.fraktur],
  ];

  for (const [style, map] of decorativeFonts) {
    const transformed = applyFont(clean, map);
    for (const tpl of TEMPLATES) {
      out.push({ name: tpl(transformed), style: `${style}+template` });
      if (out.length >= limit) return out.slice(0, limit);
    }
  }

  // 3. Raw + templates
  for (const tpl of TEMPLATES) {
    out.push({ name: tpl(clean), style: "plain+template" });
    if (out.length >= limit) break;
  }

  return out.slice(0, limit);
}

export function randomName(): string {
  const syllables = ["shi", "ro", "ka", "na", "mi", "zu", "ko", "ha", "ru", "ta", "yu", "ri", "ne", "su", "me"];
  const len = 2 + Math.floor(Math.random() * 2);
  let s = "";
  for (let i = 0; i < len; i++) {
    s += syllables[Math.floor(Math.random() * syllables.length)];
  }
  return s.charAt(0).toUpperCase() + s.slice(1);
}
