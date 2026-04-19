// Font Engine: transform a string through a character mapping (JSON map of char -> char)
// Built-in font maps are defined here; the DB may also store additional named maps.

export type FontMapping = Record<string, string>;

function buildMap(base: string, target: string): FontMapping {
  // Array.from preserves surrogate pairs so supplementary-plane glyphs
  // (e.g. 𝗔 U+1D5D4) stay intact instead of being split in half.
  const baseChars = Array.from(base);
  const targetChars = Array.from(target);
  const map: FontMapping = {};
  for (let i = 0; i < baseChars.length; i++) {
    map[baseChars[i]] = targetChars[i] ?? baseChars[i];
  }
  return map;
}

const LOWER = "abcdefghijklmnopqrstuvwxyz";
const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

export const BUILTIN_FONTS: Record<string, FontMapping> = {
  // Bold sans
  bold: {
    ...buildMap(LOWER, "𝗮𝗯𝗰𝗱𝗲𝗳𝗴𝗵𝗶𝗷𝗸𝗹𝗺𝗻𝗼𝗽𝗾𝗿𝘀𝘁𝘂𝘃𝘄𝘅𝘆𝘇"),
    ...buildMap(UPPER, "𝗔𝗕𝗖𝗗𝗘𝗙𝗚𝗛𝗜𝗝𝗞𝗟𝗠𝗡𝗢𝗣𝗤𝗥𝗦𝗧𝗨𝗩𝗪𝗫𝗬𝗭"),
  },
  italic: {
    ...buildMap(LOWER, "𝑎𝑏𝑐𝑑𝑒𝑓𝑔ℎ𝑖𝑗𝑘𝑙𝑚𝑛𝑜𝑝𝑞𝑟𝑠𝑡𝑢𝑣𝑤𝑥𝑦𝑧"),
    ...buildMap(UPPER, "𝐴𝐵𝐶𝐷𝐸𝐹𝐺𝐻𝐼𝐽𝐾𝐿𝑀𝑁𝑂𝑃𝑄𝑅𝑆𝑇𝑈𝑉𝑊𝑋𝑌𝑍"),
  },
  script: {
    ...buildMap(LOWER, "𝓪𝓫𝓬𝓭𝓮𝓯𝓰𝓱𝓲𝓳𝓴𝓵𝓶𝓷𝓸𝓹𝓺𝓻𝓼𝓽𝓾𝓿𝔀𝔁𝔂𝔃"),
    ...buildMap(UPPER, "𝓐𝓑𝓒𝓓𝓔𝓕𝓖𝓗𝓘𝓙𝓚𝓛𝓜𝓝𝓞𝓟𝓠𝓡𝓢𝓣𝓤𝓥𝓦𝓧𝓨𝓩"),
  },
  fraktur: {
    ...buildMap(LOWER, "𝔞𝔟𝔠𝔡𝔢𝔣𝔤𝔥𝔦𝔧𝔨𝔩𝔪𝔫𝔬𝔭𝔮𝔯𝔰𝔱𝔲𝔳𝔴𝔵𝔶𝔷"),
    ...buildMap(UPPER, "𝔄𝔅ℭ𝔇𝔈𝔉𝔊ℌℑ𝔍𝔎𝔏𝔐𝔑𝔒𝔓𝔔ℜ𝔖𝔗𝔘𝔙𝔚𝔛𝔜ℨ"),
  },
  doubleStruck: {
    ...buildMap(LOWER, "𝕒𝕓𝕔𝕕𝕖𝕗𝕘𝕙𝕚𝕛𝕜𝕝𝕞𝕟𝕠𝕡𝕢𝕣𝕤𝕥𝕦𝕧𝕨𝕩𝕪𝕫"),
    ...buildMap(UPPER, "𝔸𝔹ℂ𝔻𝔼𝔽𝔾ℍ𝕀𝕁𝕂𝕃𝕄ℕ𝕆ℙℚℝ𝕊𝕋𝕌𝕍𝕎𝕏𝕐ℤ"),
  },
  monospace: {
    ...buildMap(LOWER, "𝚊𝚋𝚌𝚍𝚎𝚏𝚐𝚑𝚒𝚓𝚔𝚕𝚖𝚗𝚘𝚙𝚚𝚛𝚜𝚝𝚞𝚟𝚠𝚡𝚢𝚣"),
    ...buildMap(UPPER, "𝙰𝙱𝙲𝙳𝙴𝙵𝙶𝙷𝙸𝙹𝙺𝙻𝙼𝙽𝙾𝙿𝚀𝚁𝚂𝚃𝚄𝚅𝚆𝚇𝚈𝚉"),
  },
  smallCaps: {
    ...buildMap(LOWER, "ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀsᴛᴜᴠᴡxʏᴢ"),
    ...buildMap(UPPER, "ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀsᴛᴜᴠᴡxʏᴢ"),
  },
  bubble: {
    ...buildMap(LOWER, "ⓐⓑⓒⓓⓔⓕⓖⓗⓘⓙⓚⓛⓜⓝⓞⓟⓠⓡⓢⓣⓤⓥⓦⓧⓨⓩ"),
    ...buildMap(UPPER, "ⒶⒷⒸⒹⒺⒻⒼⒽⒾⒿⓀⓁⓂⓃⓄⓅⓆⓇⓈⓉⓊⓋⓌⓍⓎⓏ"),
  },
  square: {
    ...buildMap(LOWER, "🅰🅱🅲🅳🅴🅵🅶🅷🅸🅹🅺🅻🅼🅽🅾🅿🆀🆁🆂🆃🆄🆅🆆🆇🆈🆉"),
    ...buildMap(UPPER, "🅰🅱🅲🅳🅴🅵🅶🅷🅸🅹🅺🅻🅼🅽🅾🅿🆀🆁🆂🆃🆄🆅🆆🆇🆈🆉"),
  },
  upsideDown: {
    ...buildMap(LOWER, "ɐqɔpǝɟƃɥᴉɾʞlɯuodbɹsʇnʌʍxʎz"),
    ...buildMap(UPPER, "∀qƆpƎℲפHIſʞ˥WNOԀQɹS┴∩ΛMX⅄Z"),
  },
};

export function applyFont(input: string, mapping: FontMapping): string {
  // Use Array.from to preserve surrogate pairs in input
  return Array.from(input)
    .map((ch) => mapping[ch] ?? ch)
    .join("");
}

// Decorative templates wrapping a name
export const TEMPLATES: ((name: string) => string)[] = [
  (n) => `꧁༺ ${n} ༻꧂`,
  (n) => `★彡 ${n} 彡★`,
  (n) => `◤ ${n} ◥`,
  (n) => `✿ ${n} ✿`,
  (n) => `⚡ ${n} ⚡`,
  (n) => `『 ${n} 』`,
  (n) => `▁ ▂ ▄ ${n} ▄ ▂ ▁`,
  (n) => `᭄${n}ッ`,
  (n) => `༒ ${n} ༒`,
  (n) => `♛ ${n} ♛`,
  (n) => `〘 ${n} 〙`,
  (n) => `➹⁀ ${n} ⁀➷`,
];
