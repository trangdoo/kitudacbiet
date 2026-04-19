// Comprehensive fancy-font library.
//
// All fonts are pure Unicode transforms that run on the client — no external
// API is needed (and none is reliable for this use case). Four kinds of
// transform are supported:
//
//   - "map":     per-character substitution (most math-style fonts)
//   - "wrap":    emoji/symbol around the full string
//   - "combine": append combining diacritic(s) after each char (strikethrough,
//                underline, zalgo, etc.)
//   - "fn":      arbitrary function (mirror, l33t, regional flags, …)
//
// Adding a new font = add one entry to FONTS and (optionally) reference it
// from a category in FONT_CATEGORIES.

import { applyFont, type FontMapping } from "./fontEngine";

export type FontTransform =
  | { kind: "map"; mapping: FontMapping }
  | { kind: "wrap"; before: string; after: string }
  | { kind: "combine"; chars: string }
  | { kind: "fn"; apply: (input: string) => string };

export type FontDef = {
  key: string;
  label: string;
  transform: FontTransform;
};

export function applyTransform(t: FontTransform, input: string): string {
  switch (t.kind) {
    case "map":
      return applyFont(input, t.mapping);
    case "wrap":
      return `${t.before}${input}${t.after}`;
    case "combine":
      return Array.from(input)
        .map((ch) => (ch === " " ? ch : ch + t.chars))
        .join("");
    case "fn":
      return t.apply(input);
  }
}

// ---------- helpers ----------
const LOWER = "abcdefghijklmnopqrstuvwxyz";
const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const DIGITS = "0123456789";

function buildMap(base: string, target: string): FontMapping {
  const b = Array.from(base);
  const t = Array.from(target);
  const m: FontMapping = {};
  for (let i = 0; i < b.length; i++) m[b[i]] = t[i] ?? b[i];
  return m;
}

function combineMaps(...maps: FontMapping[]): FontMapping {
  return Object.assign({}, ...maps);
}

function mapFont(
  lower?: string,
  upper?: string,
  digits?: string
): { kind: "map"; mapping: FontMapping } {
  const parts: FontMapping[] = [];
  if (lower) parts.push(buildMap(LOWER, lower));
  if (upper) parts.push(buildMap(UPPER, upper));
  if (digits) parts.push(buildMap(DIGITS, digits));
  return { kind: "map", mapping: combineMaps(...parts) };
}

function wrap(before: string, after = before): { kind: "wrap"; before: string; after: string } {
  return { kind: "wrap", before, after };
}

function combine(chars: string): { kind: "combine"; chars: string } {
  return { kind: "combine", chars };
}

// ---------- font definitions ----------

export const FONTS: Record<string, FontDef> = {
  // ===== Bold =====
  "serif-bold": {
    key: "serif-bold",
    label: "Serif Bold",
    transform: mapFont(
      "𝐚𝐛𝐜𝐝𝐞𝐟𝐠𝐡𝐢𝐣𝐤𝐥𝐦𝐧𝐨𝐩𝐪𝐫𝐬𝐭𝐮𝐯𝐰𝐱𝐲𝐳",
      "𝐀𝐁𝐂𝐃𝐄𝐅𝐆𝐇𝐈𝐉𝐊𝐋𝐌𝐍𝐎𝐏𝐐𝐑𝐒𝐓𝐔𝐕𝐖𝐗𝐘𝐙",
      "𝟎𝟏𝟐𝟑𝟒𝟓𝟔𝟕𝟖𝟗"
    ),
  },
  "sans-bold": {
    key: "sans-bold",
    label: "Sans Bold",
    transform: mapFont(
      "𝗮𝗯𝗰𝗱𝗲𝗳𝗴𝗵𝗶𝗷𝗸𝗹𝗺𝗻𝗼𝗽𝗾𝗿𝘀𝘁𝘂𝘃𝘄𝘅𝘆𝘇",
      "𝗔𝗕𝗖𝗗𝗘𝗙𝗚𝗛𝗜𝗝𝗞𝗟𝗠𝗡𝗢𝗣𝗤𝗥𝗦𝗧𝗨𝗩𝗪𝗫𝗬𝗭",
      "𝟬𝟭𝟮𝟯𝟰𝟱𝟲𝟳𝟴𝟵"
    ),
  },
  "bold-italic": {
    key: "bold-italic",
    label: "Bold Italic",
    transform: mapFont(
      "𝒂𝒃𝒄𝒅𝒆𝒇𝒈𝒉𝒊𝒋𝒌𝒍𝒎𝒏𝒐𝒑𝒒𝒓𝒔𝒕𝒖𝒗𝒘𝒙𝒚𝒛",
      "𝑨𝑩𝑪𝑫𝑬𝑭𝑮𝑯𝑰𝑱𝑲𝑳𝑴𝑵𝑶𝑷𝑸𝑹𝑺𝑻𝑼𝑽𝑾𝑿𝒀𝒁"
    ),
  },
  "sans-bold-italic": {
    key: "sans-bold-italic",
    label: "Sans Bold Italic",
    transform: mapFont(
      "𝙖𝙗𝙘𝙙𝙚𝙛𝙜𝙝𝙞𝙟𝙠𝙡𝙢𝙣𝙤𝙥𝙦𝙧𝙨𝙩𝙪𝙫𝙬𝙭𝙮𝙯",
      "𝘼𝘽𝘾𝘿𝙀𝙁𝙂𝙃𝙄𝙅𝙆𝙇𝙈𝙉𝙊𝙋𝙌𝙍𝙎𝙏𝙐𝙑𝙒𝙓𝙔𝙕"
    ),
  },
  "sans-regular": {
    key: "sans-regular",
    label: "Sans Regular",
    transform: mapFont(
      "𝖺𝖻𝖼𝖽𝖾𝖿𝗀𝗁𝗂𝗃𝗄𝗅𝗆𝗇𝗈𝗉𝗊𝗋𝗌𝗍𝗎𝗏𝗐𝗑𝗒𝗓",
      "𝖠𝖡𝖢𝖣𝖤𝖥𝖦𝖧𝖨𝖩𝖪𝖫𝖬𝖭𝖮𝖯𝖰𝖱𝖲𝖳𝖴𝖵𝖶𝖷𝖸𝖹",
      "𝟢𝟣𝟤𝟥𝟦𝟧𝟨𝟩𝟪𝟫"
    ),
  },

  // ===== Italic & Script =====
  italic: {
    key: "italic",
    label: "Italic",
    transform: mapFont(
      "𝑎𝑏𝑐𝑑𝑒𝑓𝑔ℎ𝑖𝑗𝑘𝑙𝑚𝑛𝑜𝑝𝑞𝑟𝑠𝑡𝑢𝑣𝑤𝑥𝑦𝑧",
      "𝐴𝐵𝐶𝐷𝐸𝐹𝐺𝐻𝐼𝐽𝐾𝐿𝑀𝑁𝑂𝑃𝑄𝑅𝑆𝑇𝑈𝑉𝑊𝑋𝑌𝑍"
    ),
  },
  "sans-italic": {
    key: "sans-italic",
    label: "Sans Italic",
    transform: mapFont(
      "𝘢𝘣𝘤𝘥𝘦𝘧𝘨𝘩𝘪𝘫𝘬𝘭𝘮𝘯𝘰𝘱𝘲𝘳𝘴𝘵𝘶𝘷𝘸𝘹𝘺𝘻",
      "𝘈𝘉𝘊𝘋𝘌𝘍𝘎𝘏𝘐𝘑𝘒𝘓𝘔𝘕𝘖𝘗𝘘𝘙𝘚𝘛𝘜𝘝𝘞𝘟𝘠𝘡"
    ),
  },
  script: {
    key: "script",
    label: "Script",
    transform: mapFont(
      "𝒶𝒷𝒸𝒹ℯ𝒻ℊ𝒽𝒾𝒿𝓀𝓁𝓂𝓃ℴ𝓅𝓆𝓇𝓈𝓉𝓊𝓋𝓌𝓍𝓎𝓏",
      "𝒜ℬ𝒞𝒟ℰℱ𝒢ℋℐ𝒥𝒦ℒℳ𝒩𝒪𝒫𝒬ℛ𝒮𝒯𝒰𝒱𝒲𝒳𝒴𝒵"
    ),
  },
  "bold-script": {
    key: "bold-script",
    label: "Bold Script",
    transform: mapFont(
      "𝓪𝓫𝓬𝓭𝓮𝓯𝓰𝓱𝓲𝓳𝓴𝓵𝓶𝓷𝓸𝓹𝓺𝓻𝓼𝓽𝓾𝓿𝔀𝔁𝔂𝔃",
      "𝓐𝓑𝓒𝓓𝓔𝓕𝓖𝓗𝓘𝓙𝓚𝓛𝓜𝓝𝓞𝓟𝓠𝓡𝓢𝓣𝓤𝓥𝓦𝓧𝓨𝓩"
    ),
  },
  fraktur: {
    key: "fraktur",
    label: "Fraktur",
    transform: mapFont(
      "𝔞𝔟𝔠𝔡𝔢𝔣𝔤𝔥𝔦𝔧𝔨𝔩𝔪𝔫𝔬𝔭𝔮𝔯𝔰𝔱𝔲𝔳𝔴𝔵𝔶𝔷",
      "𝔄𝔅ℭ𝔇𝔈𝔉𝔊ℌℑ𝔍𝔎𝔏𝔐𝔑𝔒𝔓𝔔ℜ𝔖𝔗𝔘𝔙𝔚𝔛𝔜ℨ"
    ),
  },
  "bold-fraktur": {
    key: "bold-fraktur",
    label: "Bold Fraktur",
    transform: mapFont(
      "𝖆𝖇𝖈𝖉𝖊𝖋𝖌𝖍𝖎𝖏𝖐𝖑𝖒𝖓𝖔𝖕𝖖𝖗𝖘𝖙𝖚𝖛𝖜𝖝𝖞𝖟",
      "𝕬𝕭𝕮𝕯𝕰𝕱𝕲𝕳𝕴𝕵𝕶𝕷𝕸𝕹𝕺𝕻𝕼𝕽𝕾𝕿𝖀𝖁𝖂𝖃𝖄𝖅"
    ),
  },

  // ===== Mathematical =====
  "double-struck": {
    key: "double-struck",
    label: "Double Struck",
    transform: mapFont(
      "𝕒𝕓𝕔𝕕𝕖𝕗𝕘𝕙𝕚𝕛𝕜𝕝𝕞𝕟𝕠𝕡𝕢𝕣𝕤𝕥𝕦𝕧𝕨𝕩𝕪𝕫",
      "𝔸𝔹ℂ𝔻𝔼𝔽𝔾ℍ𝕀𝕁𝕂𝕃𝕄ℕ𝕆ℙℚℝ𝕊𝕋𝕌𝕍𝕎𝕏𝕐ℤ",
      "𝟘𝟙𝟚𝟛𝟜𝟝𝟞𝟟𝟠𝟡"
    ),
  },
  monospace: {
    key: "monospace",
    label: "Monospace",
    transform: mapFont(
      "𝚊𝚋𝚌𝚍𝚎𝚏𝚐𝚑𝚒𝚓𝚔𝚕𝚖𝚗𝚘𝚙𝚚𝚛𝚜𝚝𝚞𝚟𝚠𝚡𝚢𝚣",
      "𝙰𝙱𝙲𝙳𝙴𝙵𝙶𝙷𝙸𝙹𝙺𝙻𝙼𝙽𝙾𝙿𝚀𝚁𝚂𝚃𝚄𝚅𝚆𝚇𝚈𝚉",
      "𝟶𝟷𝟸𝟹𝟺𝟻𝟼𝟽𝟾𝟿"
    ),
  },

  // ===== Small & Scripts =====
  "small-caps": {
    key: "small-caps",
    label: "Small Caps",
    transform: mapFont(
      "ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀsᴛᴜᴠᴡxʏᴢ",
      "ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀsᴛᴜᴠᴡxʏᴢ"
    ),
  },
  superscript: {
    key: "superscript",
    label: "Superscript",
    transform: mapFont(
      "ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖqʳˢᵗᵘᵛʷˣʸᶻ",
      "ᴬᴮᶜᴰᴱᶠᴳᴴᴵᴶᴷᴸᴹᴺᴼᴾQᴿˢᵀᵁⱽᵂˣʸᶻ",
      "⁰¹²³⁴⁵⁶⁷⁸⁹"
    ),
  },
  subscript: {
    key: "subscript",
    label: "Subscript",
    transform: mapFont(
      "ₐbcdₑfgₕᵢⱼₖₗₘₙₒₚqᵣₛₜᵤᵥwₓyz",
      "ₐBCDₑFGₕᵢⱼₖₗₘₙₒₚQᵣₛₜᵤᵥWₓYZ",
      "₀₁₂₃₄₅₆₇₈₉"
    ),
  },

  // ===== Circled / Squared =====
  circled: {
    key: "circled",
    label: "Circled",
    transform: mapFont(
      "ⓐⓑⓒⓓⓔⓕⓖⓗⓘⓙⓚⓛⓜⓝⓞⓟⓠⓡⓢⓣⓤⓥⓦⓧⓨⓩ",
      "ⒶⒷⒸⒹⒺⒻⒼⒽⒾⒿⓀⓁⓂⓃⓄⓅⓆⓇⓈⓉⓊⓋⓌⓍⓎⓏ",
      "⓪①②③④⑤⑥⑦⑧⑨"
    ),
  },
  "circled-black": {
    key: "circled-black",
    label: "Circled Black",
    transform: mapFont(
      "🅐🅑🅒🅓🅔🅕🅖🅗🅘🅙🅚🅛🅜🅝🅞🅟🅠🅡🅢🅣🅤🅥🅦🅧🅨🅩",
      "🅐🅑🅒🅓🅔🅕🅖🅗🅘🅙🅚🅛🅜🅝🅞🅟🅠🅡🅢🅣🅤🅥🅦🅧🅨🅩"
    ),
  },
  squared: {
    key: "squared",
    label: "Squared",
    transform: mapFont(
      "🄰🄱🄲🄳🄴🄵🄶🄷🄸🄹🄺🄻🄼🄽🄾🄿🅀🅁🅂🅃🅄🅅🅆🅇🅈🅉",
      "🄰🄱🄲🄳🄴🄵🄶🄷🄸🄹🄺🄻🄼🄽🄾🄿🅀🅁🅂🅃🅄🅅🅆🅇🅈🅉"
    ),
  },
  "squared-black": {
    key: "squared-black",
    label: "Squared Black",
    transform: mapFont(
      "🅰🅱🅲🅳🅴🅵🅶🅷🅸🅹🅺🅻🅼🅽🅾🅿🆀🆁🆂🆃🆄🆅🆆🆇🆈🆉",
      "🅰🅱🅲🅳🅴🅵🅶🅷🅸🅹🅺🅻🅼🅽🅾🅿🆀🆁🆂🆃🆄🆅🆆🆇🆈🆉"
    ),
  },
  parenthesized: {
    key: "parenthesized",
    label: "Parenthesized",
    transform: mapFont(
      "⒜⒝⒞⒟⒠⒡⒢⒣⒤⒥⒦⒧⒨⒩⒪⒫⒬⒭⒮⒯⒰⒱⒲⒳⒴⒵",
      "🄐🄑🄒🄓🄔🄕🄖🄗🄘🄙🄚🄛🄜🄝🄞🄟🄠🄡🄢🄣🄤🄥🄦🄧🄨🄩",
      "0⑴⑵⑶⑷⑸⑹⑺⑻⑼"
    ),
  },

  // ===== Wide / Quirky =====
  fullwidth: {
    key: "fullwidth",
    label: "Fullwidth (Vaporwave)",
    transform: {
      kind: "fn",
      apply: (s) =>
        Array.from(s)
          .map((ch) => {
            const code = ch.charCodeAt(0);
            if (code >= 33 && code <= 126) return String.fromCharCode(code + 0xfee0);
            if (ch === " ") return "\u3000";
            return ch;
          })
          .join(""),
    },
  },
  "upside-down": {
    key: "upside-down",
    label: "Upside Down",
    transform: {
      kind: "fn",
      apply: (s) => {
        const map: Record<string, string> = {
          a: "ɐ", b: "q", c: "ɔ", d: "p", e: "ǝ", f: "ɟ", g: "ƃ", h: "ɥ",
          i: "ᴉ", j: "ɾ", k: "ʞ", l: "l", m: "ɯ", n: "u", o: "o", p: "d",
          q: "b", r: "ɹ", s: "s", t: "ʇ", u: "n", v: "ʌ", w: "ʍ", x: "x",
          y: "ʎ", z: "z",
          A: "∀", B: "q", C: "Ɔ", D: "p", E: "Ǝ", F: "Ⅎ", G: "פ", H: "H",
          I: "I", J: "ſ", K: "ʞ", L: "˥", M: "W", N: "N", O: "O", P: "Ԁ",
          Q: "Q", R: "ɹ", S: "S", T: "┴", U: "∩", V: "Λ", W: "M", X: "X",
          Y: "⅄", Z: "Z",
          "0": "0", "1": "Ɩ", "2": "ᄅ", "3": "Ɛ", "4": "ㄣ", "5": "ϛ",
          "6": "9", "7": "ㄥ", "8": "8", "9": "6",
          ".": "˙", ",": "'", "'": ",", "?": "¿", "!": "¡", "(": ")", ")": "(",
        };
        return Array.from(s)
          .reverse()
          .map((ch) => map[ch] ?? ch)
          .join("");
      },
    },
  },
  mirror: {
    key: "mirror",
    label: "Mirror",
    transform: { kind: "fn", apply: (s) => Array.from(s).reverse().join("") },
  },
  l33t: {
    key: "l33t",
    label: "L33t",
    transform: {
      kind: "fn",
      apply: (s) => {
        const map: Record<string, string> = {
          a: "4", A: "4", b: "8", B: "8", e: "3", E: "3",
          g: "9", G: "9", i: "1", I: "1", l: "1", L: "1",
          o: "0", O: "0", s: "5", S: "5", t: "7", T: "7",
          z: "2", Z: "2",
        };
        return Array.from(s).map((ch) => map[ch] ?? ch).join("");
      },
    },
  },
  "regional-flag": {
    key: "regional-flag",
    label: "Flag Letters",
    transform: {
      kind: "fn",
      apply: (s) =>
        Array.from(s)
          .map((ch) => {
            const up = ch.toUpperCase();
            const code = up.charCodeAt(0);
            if (code >= 65 && code <= 90) {
              return String.fromCodePoint(0x1f1e6 + (code - 65));
            }
            return ch;
          })
          .join(""),
    },
  },

  // ===== Combining lines =====
  strikethrough: { key: "strikethrough", label: "Strikethrough", transform: combine("\u0336") },
  underline: { key: "underline", label: "Underline", transform: combine("\u0332") },
  "double-underline": { key: "double-underline", label: "Double Underline", transform: combine("\u0333") },
  overline: { key: "overline", label: "Overline", transform: combine("\u0305") },
  "wavy-line": { key: "wavy-line", label: "Wavy Underline", transform: combine("\u0330") },
  slash: { key: "slash", label: "Slashed", transform: combine("\u0338") },

  // ===== Combining accents =====
  "dots-above": { key: "dots-above", label: "Dots Above", transform: combine("\u0308") },
  "tilde-above": { key: "tilde-above", label: "Tilde Above", transform: combine("\u0303") },
  "ring-above": { key: "ring-above", label: "Ring Above", transform: combine("\u030A") },
  "x-above": { key: "x-above", label: "X Above", transform: combine("\u033D") },
  "arrow-above": { key: "arrow-above", label: "Arrow Above", transform: combine("\u20D7") },
  zalgo: {
    key: "zalgo",
    label: "Zalgo",
    transform: combine("\u0301\u0304\u030B\u0307\u030F\u0321\u0322\u0316"),
  },

  // ===== Hot / Cool wrappers =====
  fire: { key: "fire", label: "Fire", transform: wrap("🔥 ", " 🔥") },
  lightning: { key: "lightning", label: "Lightning", transform: wrap("⚡ ", " ⚡") },
  ice: { key: "ice", label: "Ice", transform: wrap("❄️ ", " ❄️") },
  neon: { key: "neon", label: "Neon", transform: wrap("╣ ", " ╠") },
  retro: { key: "retro", label: "Retro", transform: wrap("▓▒░ ", " ░▒▓") },
  cyber: { key: "cyber", label: "Cyber", transform: wrap("░▒ ", " ▒░") },
  sword: { key: "sword", label: "Sword", transform: wrap("⚔ ", " ⚔") },
  shield: { key: "shield", label: "Shield", transform: wrap("🛡 ", " 🛡") },

  // ===== Cute wrappers =====
  heart: { key: "heart", label: "Heart", transform: wrap("♥ ", " ♥") },
  star: { key: "star", label: "Star", transform: wrap("★ ", " ★") },
  flower: { key: "flower", label: "Flower", transform: wrap("✿ ", " ✿") },
  cherry: { key: "cherry", label: "Cherry Blossom", transform: wrap("🌸 ", " 🌸") },
  rainbow: { key: "rainbow", label: "Rainbow", transform: wrap("🌈 ", " 🌈") },
  butterfly: { key: "butterfly", label: "Butterfly", transform: wrap("🦋 ", " 🦋") },
  sparkle: { key: "sparkle", label: "Sparkle", transform: wrap("✨ ", " ✨") },
  candy: { key: "candy", label: "Candy", transform: wrap("🍬 ", " 🍬") },
  bow: { key: "bow", label: "Bow", transform: wrap("🎀 ", " 🎀") },
  paw: { key: "paw", label: "Paw Print", transform: wrap("🐾 ", " 🐾") },
  bunny: { key: "bunny", label: "Bunny", transform: wrap("🐰 ", " 🐰") },

  // ===== Elegant wrappers =====
  crown: { key: "crown", label: "Crown", transform: wrap("♛ ", " ♛") },
  royal: { key: "royal", label: "Royal", transform: wrap("👑 ", " 👑") },
  diamond: { key: "diamond", label: "Diamond", transform: wrap("♦ ", " ♦") },
  rose: { key: "rose", label: "Rose", transform: wrap("🌹 ", " 🌹") },
  fleur: { key: "fleur", label: "Fleur", transform: wrap("⚜ ", " ⚜") },
  vintage: { key: "vintage", label: "Vintage", transform: wrap("❦ ", " ❦") },
  luxury: { key: "luxury", label: "Luxury", transform: wrap("✦ ", " ✦") },

  // ===== Fantasy wrappers =====
  skull: { key: "skull", label: "Skull", transform: wrap("💀 ", " 💀") },
  ghost: { key: "ghost", label: "Ghost", transform: wrap("👻 ", " 👻") },
  alien: { key: "alien", label: "Alien", transform: wrap("👽 ", " 👽") },
  dragon: { key: "dragon", label: "Dragon", transform: wrap("🐉 ", " 🐉") },
  unicorn: { key: "unicorn", label: "Unicorn", transform: wrap("🦄 ", " 🦄") },
  fairy: { key: "fairy", label: "Fairy", transform: wrap("🧚 ", " 🧚") },
  wizard: { key: "wizard", label: "Wizard", transform: wrap("🧙 ", " 🧙") },
  mermaid: { key: "mermaid", label: "Mermaid", transform: wrap("🧜 ", " 🧜") },
  crystal: { key: "crystal", label: "Crystal", transform: wrap("💎 ", " 💎") },
  potion: { key: "potion", label: "Potion", transform: wrap("🧪 ", " 🧪") },

  // ===== Gaming wrappers =====
  controller: { key: "controller", label: "Controller", transform: wrap("🎮 ", " 🎮") },
  trophy: { key: "trophy", label: "Trophy", transform: wrap("🏆 ", " 🏆") },
  target: { key: "target", label: "Target", transform: wrap("🎯 ", " 🎯") },
  dice: { key: "dice", label: "Dice", transform: wrap("🎲 ", " 🎲") },
  medal: { key: "medal", label: "Medal", transform: wrap("🏅 ", " 🏅") },
  robot: { key: "robot", label: "Robot", transform: wrap("🤖 ", " 🤖") },
  rocket: { key: "rocket", label: "Rocket", transform: wrap("🚀 ", " 🚀") },
  explosion: { key: "explosion", label: "Explosion", transform: wrap("💥 ", " 💥") },
  champion: { key: "champion", label: "Champion", transform: wrap("🥇 ", " 🥇") },
  victory: { key: "victory", label: "Victory", transform: wrap("✌ ", " ✌") },
  caution: { key: "caution", label: "Caution", transform: wrap("⚠ ", " ⚠") },

  // ===== Ornate templates =====
  "royal-bracket": { key: "royal-bracket", label: "꧁༺ Royal ༻꧂", transform: wrap("꧁༺ ", " ༻꧂") },
  "arrow-flare": { key: "arrow-flare", label: "★彡 Arrow 彡★", transform: wrap("★彡 ", " 彡★") },
  corner: { key: "corner", label: "◤ Corner ◥", transform: wrap("◤ ", " ◥") },
  "jp-bracket": { key: "jp-bracket", label: "『 JP Bracket 』", transform: wrap("『 ", " 』") },
  quote: { key: "quote", label: "〘 Quote 〙", transform: wrap("〘 ", " 〙") },
  stairs: { key: "stairs", label: "▁▂▄ Stairs", transform: wrap("▁ ▂ ▄ ", " ▄ ▂ ▁") },
  "jp-gaming": { key: "jp-gaming", label: "᭄ JP Gaming ッ", transform: wrap("᭄", "ッ") },
  om: { key: "om", label: "༒ Om ༒", transform: wrap("༒ ", " ༒") },
  "heart-arrow": { key: "heart-arrow", label: "➹⁀ Heart Arrow ⁀➷", transform: wrap("➹⁀ ", " ⁀➷") },
  "wing-bracket": { key: "wing-bracket", label: "『彡 Wings 彡』", transform: wrap("『彡 ", " 彡』") },
  "star-shower": { key: "star-shower", label: "✦꙰ Star Shower ꙰✦", transform: wrap("✦꙰ ", " ꙰✦") },
};

// ---------- categories ----------

export type FontCategory = {
  id: string;
  label: string;
  emoji: string;
  fonts: string[]; // font keys
};

export const FONT_CATEGORIES: FontCategory[] = [
  {
    id: "bold",
    label: "Bold",
    emoji: "💪",
    fonts: ["serif-bold", "sans-bold", "bold-italic", "sans-bold-italic", "sans-regular"],
  },
  {
    id: "italic",
    label: "Italic & Script",
    emoji: "✍️",
    fonts: ["italic", "sans-italic", "script", "bold-script", "fraktur", "bold-fraktur"],
  },
  {
    id: "math",
    label: "Mathematical",
    emoji: "🧮",
    fonts: ["double-struck", "monospace", "small-caps", "superscript", "subscript"],
  },
  {
    id: "circled",
    label: "Circled & Squared",
    emoji: "🔵",
    fonts: ["circled", "circled-black", "squared", "squared-black", "parenthesized"],
  },
  {
    id: "quirky",
    label: "Wide & Quirky",
    emoji: "🌊",
    fonts: ["fullwidth", "upside-down", "mirror", "l33t", "regional-flag"],
  },
  {
    id: "lines",
    label: "Lines",
    emoji: "✏️",
    fonts: ["strikethrough", "underline", "double-underline", "overline", "wavy-line", "slash"],
  },
  {
    id: "accents",
    label: "Accents",
    emoji: "✨",
    fonts: ["dots-above", "tilde-above", "ring-above", "x-above", "arrow-above", "zalgo"],
  },
  {
    id: "hot",
    label: "Hot & Cool",
    emoji: "🔥",
    fonts: ["fire", "lightning", "ice", "neon", "retro", "cyber", "sword", "shield"],
  },
  {
    id: "cute",
    label: "Cute",
    emoji: "💕",
    fonts: ["heart", "star", "flower", "cherry", "rainbow", "butterfly", "sparkle", "candy", "bow", "paw", "bunny"],
  },
  {
    id: "elegant",
    label: "Elegant",
    emoji: "👑",
    fonts: ["crown", "royal", "diamond", "rose", "fleur", "vintage", "luxury"],
  },
  {
    id: "fantasy",
    label: "Fantasy",
    emoji: "🐉",
    fonts: ["skull", "ghost", "alien", "dragon", "unicorn", "fairy", "wizard", "mermaid", "crystal", "potion"],
  },
  {
    id: "gaming",
    label: "Gaming",
    emoji: "🎮",
    fonts: ["controller", "trophy", "target", "dice", "medal", "robot", "rocket", "explosion", "champion", "victory", "caution"],
  },
  {
    id: "templates",
    label: "Templates",
    emoji: "꧁꧂",
    fonts: ["royal-bracket", "arrow-flare", "corner", "jp-bracket", "quote", "stairs", "jp-gaming", "om", "heart-arrow", "wing-bracket", "star-shower"],
  },
];

export const TOTAL_FONT_COUNT = Object.keys(FONTS).length;

export function getFont(key: string): FontDef | undefined {
  return FONTS[key];
}

export function renderFont(key: string, input: string): string {
  const f = FONTS[key];
  if (!f) return input;
  return applyTransform(f.transform, input);
}
