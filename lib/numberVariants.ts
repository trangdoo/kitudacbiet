// Per-style number variants (0-9 and beyond). Grouped by visual style for the
// "Số biến thể" category in the characters library.

export type NumberGroup = { label: string; chars: string[] };

function explode(s: string): string[] {
  return Array.from(s);
}

export const NUMBER_GROUPS: NumberGroup[] = [
  { label: "Số siêu nhỏ (trên)", chars: explode("⁰¹²³⁴⁵⁶⁷⁸⁹") },
  { label: "Số siêu nhỏ (dưới)", chars: explode("₀₁₂₃₄₅₆₇₈₉") },
  {
    label: "Số tròn nhỏ",
    chars: [
      "⓪", "①", "②", "③", "④", "⑤", "⑥", "⑦", "⑧", "⑨", "⑩",
      "⑪", "⑫", "⑬", "⑭", "⑮", "⑯", "⑰", "⑱", "⑲", "⑳",
    ],
  },
  {
    label: "Số tròn đen",
    chars: [
      "⓿", "❶", "❷", "❸", "❹", "❺", "❻", "❼", "❽", "❾", "❿",
      "⓫", "⓬", "⓭", "⓮", "⓯", "⓰", "⓱", "⓲", "⓳", "⓴",
    ],
  },
  {
    label: "Số trong ngoặc",
    chars: [
      "⑴", "⑵", "⑶", "⑷", "⑸", "⑹", "⑺", "⑻", "⑼", "⑽",
      "⑾", "⑿", "⒀", "⒁", "⒂", "⒃", "⒄", "⒅", "⒆", "⒇",
    ],
  },
  {
    label: "Số có chấm",
    chars: [
      "⒈", "⒉", "⒊", "⒋", "⒌", "⒍", "⒎", "⒏", "⒐", "⒑",
      "⒒", "⒓", "⒔", "⒕", "⒖", "⒗", "⒘", "⒙", "⒚", "⒛",
    ],
  },
  { label: "Số Dingbat", chars: explode("➀➁➂➃➄➅➆➇➈➉➊➋➌➍➎➏➐➑➒➓") },
  {
    label: "Số Roma (hoa)",
    chars: [
      "Ⅰ", "Ⅱ", "Ⅲ", "Ⅳ", "Ⅴ", "Ⅵ", "Ⅶ", "Ⅷ", "Ⅸ", "Ⅹ",
      "Ⅺ", "Ⅻ", "Ⅼ", "Ⅽ", "Ⅾ", "Ⅿ",
    ],
  },
  {
    label: "Số Roma (thường)",
    chars: [
      "ⅰ", "ⅱ", "ⅲ", "ⅳ", "ⅴ", "ⅵ", "ⅶ", "ⅷ", "ⅸ", "ⅹ",
      "ⅺ", "ⅻ", "ⅼ", "ⅽ", "ⅾ", "ⅿ",
    ],
  },
  {
    label: "Phân số",
    chars: [
      "½", "⅓", "⅔", "¼", "¾", "⅕", "⅖", "⅗", "⅘",
      "⅙", "⅚", "⅐", "⅛", "⅜", "⅝", "⅞", "⅑", "⅒", "↉",
    ],
  },
  { label: "Số in đậm (Bold)", chars: explode("𝟎𝟏𝟐𝟑𝟒𝟓𝟔𝟕𝟖𝟗") },
  { label: "Số sans-serif", chars: explode("𝟢𝟣𝟤𝟥𝟦𝟧𝟨𝟩𝟪𝟫") },
  { label: "Số sans-serif bold", chars: explode("𝟬𝟭𝟮𝟯𝟰𝟱𝟲𝟳𝟴𝟵") },
  { label: "Số double-struck", chars: explode("𝟘𝟙𝟚𝟛𝟜𝟝𝟞𝟟𝟠𝟡") },
  { label: "Số monospace", chars: explode("𝟶𝟷𝟸𝟹𝟺𝟻𝟼𝟽𝟾𝟿") },
  { label: "Số fullwidth", chars: explode("０１２３４５６７８９") },
  {
    label: "Năm (2000-2029)",
    chars: [
      "²⁰⁰⁰", "²⁰⁰¹", "²⁰⁰²", "²⁰⁰³", "²⁰⁰⁴", "²⁰⁰⁵", "²⁰⁰⁶", "²⁰⁰⁷", "²⁰⁰⁸", "²⁰⁰⁹",
      "²⁰¹⁰", "²⁰¹¹", "²⁰¹²", "²⁰¹³", "²⁰¹⁴", "²⁰¹⁵", "²⁰¹⁶", "²⁰¹⁷", "²⁰¹⁸", "²⁰¹⁹",
      "²⁰²⁰", "²⁰²¹", "²⁰²²", "²⁰²³", "²⁰²⁴", "²⁰²⁵", "²⁰²⁶", "²⁰²⁷", "²⁰²⁸", "²⁰²⁹",
    ],
  },
  {
    label: "Năm kiểu 2k",
    chars: [
      "²ᵏ", "²ᵏ¹", "²ᵏ²", "²ᵏ³", "²ᵏ⁴", "²ᵏ⁵", "²ᵏ⁶", "²ᵏ⁷", "²ᵏ⁸", "²ᵏ⁹",
      "²ᵏ¹⁰", "²ᵏ¹¹", "²ᵏ¹²", "²ᵏ¹³", "²ᵏ¹⁴", "²ᵏ¹⁵", "²ᵏ¹⁶", "²ᵏ¹⁷", "²ᵏ¹⁸", "²ᵏ¹⁹",
      "²ᵏ²⁰", "²ᵏ²¹", "²ᵏ²²", "²ᵏ²³", "²ᵏ²⁴", "²ᵏ²⁵", "²ᵏ²⁶", "²ᵏ²⁷", "²ᵏ²⁸", "²ᵏ²⁹",
    ],
  },
];

export const NUMBER_CHARS_FLAT: string[] = Array.from(
  new Set(NUMBER_GROUPS.flatMap((g) => g.chars)),
);
