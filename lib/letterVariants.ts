// Per-letter Unicode variants (A-Z). Sourced from the curated fontLibrary
// mappings (which already handle Unicode holes — e.g. using ℂ for Double-Struck
// C, ℬ for Script B, etc.) plus hand-picked accented & look-alike chars.
//
// The live fontLibrary string maps contain exactly 26 glyphs per font, so we
// can index them by letter position and never produce tofu for reserved/empty
// code points.

import { FONTS } from "./fontLibrary";

export type LetterGroup = { label: string; chars: string[] };

// Font keys whose transform is a "map" (per-character substitution). These are
// the only fonts useful for per-letter variants.
const LETTER_FONT_KEYS = [
  "serif-bold",
  "sans-bold",
  "italic",
  "sans-italic",
  "bold-italic",
  "sans-bold-italic",
  "sans-regular",
  "script",
  "bold-script",
  "fraktur",
  "bold-fraktur",
  "double-struck",
  "monospace",
  "small-caps",
  "superscript",
  "subscript",
  "circled",
  "circled-black",
  "squared",
  "squared-black",
  "parenthesized",
  "fullwidth",
];

// Accented / look-alike variants per lowercase base letter. Characters that
// visually resemble the base letter from Latin Extended, IPA, Cyrillic, Greek…
const ACCENTED: Record<string, string[]> = {
  a: ["À", "Á", "Â", "Ã", "Ä", "Å", "à", "á", "â", "ã", "ä", "å", "Ā", "ā", "Ă", "ă", "Ą", "ą", "ᴀ", "ₐ", "ᵃ", "α", "А", "а", "Ⱥ", "ⱥ", "Ǎ", "ǎ", "Ǻ", "ǻ"],
  b: ["Ɓ", "ɓ", "Ƃ", "ƃ", "Ƅ", "ƅ", "ʙ", "ᵇ", "β", "В", "в", "Ь", "ь", "Ƀ", "ƀ", "Ḃ", "ḃ", "Ḅ", "ḅ", "Ḇ", "ḇ"],
  c: ["Ç", "ç", "Ć", "ć", "Ĉ", "ĉ", "Ċ", "ċ", "Č", "č", "Ƈ", "ƈ", "ᴄ", "ᶜ", "ϲ", "Ϲ", "С", "с", "Ↄ", "ↄ", "Ḉ", "ḉ"],
  d: ["Ď", "ď", "Đ", "đ", "Ɖ", "Ɗ", "ɖ", "ɗ", "Ƌ", "ƌ", "ᴅ", "ᵈ", "Ḋ", "ḋ", "Ḍ", "ḍ", "Ḏ", "ḏ", "Ḑ", "ḑ", "Ḓ", "ḓ", "Ð", "ð"],
  e: ["È", "É", "Ê", "Ë", "è", "é", "ê", "ë", "Ē", "ē", "Ĕ", "ĕ", "Ė", "ė", "Ę", "ę", "Ě", "ě", "Ǝ", "ǝ", "Ɛ", "ɛ", "ᴇ", "ₑ", "ᵉ", "Ε", "Ё", "Е", "е", "ё", "Ɇ", "ɇ"],
  f: ["ƒ", "Ƒ", "ꜰ", "ᶠ", "Ϝ", "ϝ", "Ḟ", "ḟ"],
  g: ["Ĝ", "ĝ", "Ğ", "ğ", "Ġ", "ġ", "Ģ", "ģ", "Ɠ", "ɠ", "Ǥ", "ǥ", "Ǧ", "ǧ", "Ǵ", "ǵ", "ᵍ", "ɢ", "Ḡ", "ḡ"],
  h: ["Ĥ", "ĥ", "Ħ", "ħ", "Ɦ", "ɦ", "ʜ", "ₕ", "ʰ", "Η", "Н", "н", "Ḣ", "ḣ", "Ḥ", "ḥ", "Ḧ", "ḧ", "Ḩ", "ḩ", "Ḫ", "ḫ"],
  i: ["Ì", "Í", "Î", "Ï", "ì", "í", "î", "ï", "Ĩ", "ĩ", "Ī", "ī", "Ĭ", "ĭ", "Į", "į", "İ", "ı", "Ɨ", "ɨ", "ᵢ", "ⁱ", "ɪ", "Ι", "І", "і", "Ї", "ї", "Ḭ", "ḭ", "Ḯ", "ḯ"],
  j: ["Ĵ", "ĵ", "ǰ", "ʝ", "ᴊ", "ⱼ", "ʲ", "Ј", "ј", "Ɉ", "ɉ"],
  k: ["Ķ", "ķ", "ĸ", "Ƙ", "ƙ", "Ǩ", "ǩ", "ᴋ", "ₖ", "ᵏ", "К", "к", "Κ", "κ", "Ḱ", "ḱ", "Ḳ", "ḳ", "Ḵ", "ḵ"],
  l: ["Ĺ", "ĺ", "Ļ", "ļ", "Ľ", "ľ", "Ŀ", "ŀ", "Ł", "ł", "Ƚ", "ƚ", "ʟ", "ₗ", "ˡ", "Ḷ", "ḷ", "Ḹ", "ḹ", "Ḻ", "ḻ", "Ḽ", "ḽ"],
  m: ["Ɯ", "ɯ", "ᴍ", "ₘ", "ᵐ", "М", "м", "Μ", "μ", "Ḿ", "ḿ", "Ṁ", "ṁ", "Ṃ", "ṃ"],
  n: ["Ñ", "ñ", "Ń", "ń", "Ņ", "ņ", "Ň", "ň", "ŉ", "Ŋ", "ŋ", "Ɲ", "ɲ", "Ƞ", "ƞ", "ɴ", "ⁿ", "И", "й", "Ν", "ν", "Ṅ", "ṅ", "Ṇ", "ṇ", "Ṉ", "ṉ", "Ṋ", "ṋ"],
  o: ["Ò", "Ó", "Ô", "Õ", "Ö", "Ø", "ò", "ó", "ô", "õ", "ö", "ø", "Ō", "ō", "Ŏ", "ŏ", "Ő", "ő", "Ɔ", "ɔ", "ᴏ", "ₒ", "ᵒ", "Ο", "ο", "О", "о", "Ơ", "ơ", "Ǒ", "ǒ", "Ǫ", "ǫ", "Ǭ", "ǭ", "Ǿ", "ǿ"],
  p: ["Ƥ", "ƥ", "ᴘ", "ₚ", "ᵖ", "ρ", "Ρ", "р", "Р", "Ƿ", "ƿ", "Ṕ", "ṕ", "Ṗ", "ṗ"],
  q: ["Ɋ", "ɋ", "Ϙ", "ϙ", "Ϟ", "ϟ"],
  r: ["Ŕ", "ŕ", "Ŗ", "ŗ", "Ř", "ř", "Ʀ", "ʀ", "ʳ", "ᵣ", "Я", "я", "Ɍ", "ɍ", "Ṙ", "ṙ", "Ṛ", "ṛ", "Ṝ", "ṝ", "Ṟ", "ṟ"],
  s: ["Ś", "ś", "Ŝ", "ŝ", "Ş", "ş", "Š", "š", "ſ", "ˢ", "ₛ", "ẞ", "ß", "$", "§", "Ṡ", "ṡ", "Ṣ", "ṣ", "Ṥ", "ṥ", "Ṧ", "ṧ", "Ṩ", "ṩ"],
  t: ["Ţ", "ţ", "Ť", "ť", "Ŧ", "ŧ", "Ƭ", "ƭ", "Ʈ", "ʈ", "ᵗ", "ₜ", "Τ", "τ", "Т", "т", "†", "Ṫ", "ṫ", "Ṭ", "ṭ", "Ṯ", "ṯ", "Ṱ", "ṱ"],
  u: ["Ù", "Ú", "Û", "Ü", "ù", "ú", "û", "ü", "Ũ", "ũ", "Ū", "ū", "Ŭ", "ŭ", "Ů", "ů", "Ű", "ű", "Ų", "ų", "Ư", "ư", "Ʉ", "ʉ", "ᵤ", "ᵘ", "ᴜ", "Ǔ", "ǔ", "Ǖ", "ǖ", "Ǘ", "ǘ", "Ǚ", "ǚ", "Ǜ", "ǜ"],
  v: ["Ʋ", "ʋ", "ᵛ", "ᵥ", "ᴠ", "ⱱ", "Ѵ", "ѵ", "√", "∀", "Ṽ", "ṽ", "Ṿ", "ṿ"],
  w: ["Ŵ", "ŵ", "ʷ", "ᴡ", "Ш", "щ", "Ψ", "ψ", "₩", "Ẁ", "ẁ", "Ẃ", "ẃ", "Ẅ", "ẅ", "Ẇ", "ẇ", "Ẉ", "ẉ"],
  x: ["×", "ˣ", "ₓ", "ⅹ", "Х", "х", "Ҳ", "ҳ", "χ", "Χ", "✕", "✗", "✘", "Ẋ", "ẋ", "Ẍ", "ẍ"],
  y: ["Ý", "ý", "ÿ", "Ŷ", "ŷ", "Ÿ", "Ƴ", "ƴ", "Ȳ", "ȳ", "Ɏ", "ɏ", "ʏ", "ʸ", "γ", "Ỳ", "ỳ", "Ẏ", "ẏ", "Ỵ", "ỵ", "Ỷ", "ỷ", "Ỹ", "ỹ", "¥"],
  z: ["Ź", "ź", "Ż", "ż", "Ž", "ž", "Ƶ", "ƶ", "Ȥ", "ȥ", "ᴢ", "ᶻ", "ℤ", "Ẑ", "ẑ", "Ẓ", "ẓ", "Ẕ", "ẕ", "З", "з"],
};

function buildLetterGroup(index: number): LetterGroup {
  const upperBase = String.fromCharCode(0x41 + index); // 'A'..'Z'
  const lowerBase = String.fromCharCode(0x61 + index); // 'a'..'z'
  const chars = new Set<string>();

  chars.add(upperBase);
  chars.add(lowerBase);

  // Apply each map-based font to both upper and lower base letter. This
  // relies on fontLibrary mappings which skip Unicode holes properly.
  for (const key of LETTER_FONT_KEYS) {
    const def = FONTS[key];
    if (!def || def.transform.kind !== "map") continue;
    const map = def.transform.mapping;
    const u = map[upperBase];
    const l = map[lowerBase];
    if (u && u !== upperBase) chars.add(u);
    if (l && l !== lowerBase) chars.add(l);
  }

  // Accented / look-alike variants
  for (const c of ACCENTED[lowerBase] ?? []) {
    chars.add(c);
  }

  return {
    label: `${upperBase} / ${lowerBase}`,
    chars: Array.from(chars),
  };
}

export const LETTER_GROUPS: LetterGroup[] = Array.from({ length: 26 }, (_, i) =>
  buildLetterGroup(i),
);

export const LETTER_CHARS_FLAT: string[] = Array.from(
  new Set(LETTER_GROUPS.flatMap((g) => g.chars)),
);
