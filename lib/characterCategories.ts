export type CharacterCategory = {
  id: string;
  label: string;
  icon: string;
  aliases?: string[];
  chars: string[];
};

// Helper: generate characters from a Unicode code-point range
function range(start: number, end: number, skip: number[] = []): string[] {
  const skipSet = new Set(skip);
  const out: string[] = [];
  for (let cp = start; cp <= end; cp++) {
    if (skipSet.has(cp)) continue;
    // Skip whitespace-ish / format / control characters
    if (cp >= 0x2028 && cp <= 0x202F) continue;
    if (cp >= 0x2060 && cp <= 0x206F) continue;
    if (cp === 0x200B || cp === 0x200C || cp === 0x200D || cp === 0x200E || cp === 0x200F) continue;
    if (cp === 0xFEFF) continue;
    try {
      out.push(String.fromCodePoint(cp));
    } catch {
      /* invalid code point */
    }
  }
  return out;
}

function uniq(arr: string[]): string[] {
  return Array.from(new Set(arr));
}

// ───────────── CATEGORIES ─────────────

// Stars / sparkles / misc ornaments pulled from multiple Unicode blocks
const SYMBOLS = uniq([
  // hand-picked favorites first
  "★", "☆", "✦", "✧", "✩", "✪", "✫", "✬", "✭", "✮", "✯", "✰",
  "⋆", "✱", "✲", "✳", "✴", "✵", "✶", "✷", "✸", "✹", "✺",
  "❄", "❅", "❆", "❇", "❈", "❉", "❊", "❋", "⁂", "※", "⁑", "⁎", "⁕",
  "◆", "◇", "◈", "◉", "○", "●", "◌", "◍", "◎", "◐", "◑", "◒", "◓", "◔", "◕",
  "□", "■", "▢", "▣", "▤", "▥", "▦", "▧", "▨", "▩", "▪", "▫",
  "△", "▲", "▽", "▼", "◁", "◀", "▷", "▶", "◊",
  // Miscellaneous Symbols block (U+2600-U+26FF)
  ...range(0x2600, 0x26FF),
  // Dingbats (U+2700-U+27BF)
  ...range(0x2700, 0x27BF),
  // Ornamental Dingbats (U+1F650-U+1F67F)
  ...range(0x1F650, 0x1F67F),
  // Miscellaneous Symbols and Arrows (U+2B00-U+2BFF) — stars & more
  ...range(0x2B00, 0x2BFF),
]);

const HEARTS = uniq([
  "♥", "♡", "❤", "❥", "❣", "❦", "❧", "☙",
  "💕", "💖", "💗", "💘", "💝", "💞", "💟", "💓", "💌", "💋", "💔", "❣️", "❤️",
  "ღ", "ও", "꧁❤꧂", "『❤』", "♥‿♥", "(♥ω♥)", "(❤ω❤)", "(｡♥‿♥｡)",
  "♡°୭", "♡⃛", "ლ(♥‿♥ლ)", "(ɔ◔‿◔)ɔ ♥", "˗ˏˋ ♡ ˎˊ˗", "✧･ﾟ:♡", "♡ω♡",
]);

const ARROWS = uniq([
  // Arrows block (U+2190-U+21FF)
  ...range(0x2190, 0x21FF),
  // Supplemental Arrows-A (U+27F0-U+27FF)
  ...range(0x27F0, 0x27FF),
  // Supplemental Arrows-B (U+2900-U+297F)
  ...range(0x2900, 0x297F),
  // Dingbat arrows (within 2700-27BF)
  "➔", "➘", "➙", "➚", "➛", "➜", "➝", "➞", "➟", "➠", "➡", "➢",
  "➣", "➤", "➥", "➦", "➧", "➨", "➩", "➪", "➫", "➬", "➭", "➮",
  "↺", "↻", "⟲", "⟳", "⤴", "⤵", "⤶", "⤷",
]);

const FLOWERS = uniq([
  "❀", "❁", "❃", "❋", "✿", "✾", "✽", "✼", "✻", "✺", "✹", "✸",
  "❊", "❉", "❈", "❇", "❆", "❅", "❄", "✲", "✳", "✴", "✵",
  "⚘", "⚜", "ꕥ", "ꕤ", "❂", "✾",
  "🌸", "🌺", "🌻", "🌼", "🌷", "🌹", "🥀", "💐", "🌱", "🌲", "🌳", "🌴",
  "🌵", "🌾", "🌿", "☘", "🍀", "🍁", "🍂", "🍃", "🌽", "🍄", "🌰",
]);

const MUSIC = uniq([
  "♩", "♪", "♫", "♬", "♭", "♮", "♯",
  // Musical Symbols (basic range U+1D100-U+1D1FF — not all widely rendered, pick subset)
  "𝄞", "𝄢", "𝄡", "𝄐", "𝄑", "𝄒", "𝄓", "𝄔", "𝄕", "𝄖", "𝄗", "𝄘",
  "𝄙", "𝄚", "𝄛", "𝄜", "𝄝", "𝅝", "𝅗𝅥", "𝅘𝅥", "𝅘𝅥𝅮", "𝅘𝅥𝅯", "𝅘𝅥𝅰", "𝅘𝅥𝅱",
  "🎵", "🎶", "🎼", "🎧", "🎤", "🎹", "🎸", "🎻", "🎺", "🎷", "🥁", "🪕",
]);

const MATH = uniq([
  // Mathematical Operators (U+2200-U+22FF)
  ...range(0x2200, 0x22FF),
  // Supplemental Mathematical Operators (U+2A00-U+2AFF)
  ...range(0x2A00, 0x2AFF),
  // Letterlike Symbols (U+2100-U+214F)
  ...range(0x2100, 0x214F),
  // Number Forms / Roman numerals etc. (U+2150-U+218F)
  ...range(0x2150, 0x218F),
  // Greek letters (U+0370-U+03FF, useful subset)
  ...range(0x0391, 0x03A9),
  ...range(0x03B1, 0x03C9),
  // Basic math (hand-picked)
  "±", "×", "÷", "≠", "≈", "≤", "≥", "∞", "√", "∛", "∜",
  "°", "π", "Σ", "∫", "∏", "∮", "∂", "∇", "∆", "∅", "∈", "∉",
]);

const LETTER_FONTS = uniq([
  // Mathematical Alphanumeric Symbols (U+1D400-U+1D7FF) — bold, italic, script, etc.
  ...range(0x1D400, 0x1D7FF),
  // Enclosed alphanumerics letters portion (U+24B6-U+24E9)
  ...range(0x24B6, 0x24E9),
  // Fullwidth Latin Letters (U+FF21-U+FF5A)
  ...range(0xFF21, 0xFF5A),
  // Small Capital etc (from Phonetic Extensions U+1D00-U+1D7F)
  ...range(0x1D00, 0x1D7F),
]);

const BRACKETS = uniq([
  "【", "】", "〖", "〗", "〔", "〕", "『", "』", "「", "」",
  "《", "》", "〈", "〉", "«", "»", "⟪", "⟫", "⟨", "⟩",
  "⁅", "⁆", "⌈", "⌉", "⌊", "⌋", "⦃", "⦄", "⦇", "⦈", "⦉", "⦊",
  "︻", "︼", "︽", "︾", "︿", "﹀", "≪", "≫",
  // Misc Technical brackets portion
  ...range(0x2308, 0x230B),
  ...range(0x239B, 0x23B9),
  // CJK Symbols and Punctuation brackets subset (U+3008-U+3011, 3014-301F)
  ...range(0x3008, 0x3011),
  ...range(0x3014, 0x301F),
]);

const LINES_BOXES = uniq([
  // Box Drawing (U+2500-U+257F)
  ...range(0x2500, 0x257F),
  // Block Elements (U+2580-U+259F)
  ...range(0x2580, 0x259F),
  // Geometric Shapes (U+25A0-U+25FF)
  ...range(0x25A0, 0x25FF),
  // Geometric Shapes Extended (U+1F780-U+1F7FF)
  ...range(0x1F780, 0x1F7FF),
]);

const CHECKS = uniq([
  "✓", "✔", "✗", "✘", "☑", "☒", "☐", "✅", "❌", "❎", "✕", "✖",
  "⊘", "⊗", "☓",
]);

const NUMBERS = uniq([
  // Enclosed Alphanumerics (U+2460-U+24FF) — circled & parenthesized numbers
  ...range(0x2460, 0x24FF),
  // Number Forms (U+2150-U+218F)
  ...range(0x2150, 0x218F),
  // Enclosed Alphanumeric Supplement (U+1F100-U+1F1FF) — squared numbers & more
  ...range(0x1F100, 0x1F1FF),
  // Dingbat numbers
  "➀", "➁", "➂", "➃", "➄", "➅", "➆", "➇", "➈", "➉",
  "➊", "➋", "➌", "➍", "➎", "➏", "➐", "➑", "➒", "➓",
]);

const KAWAII = [
  "(◕‿◕)", "(｡◕‿◕｡)", "(✿◠‿◠)", "(◕ᴗ◕✿)", "(´｡• ω •｡`)",
  "(｡♥‿♥｡)", "(♥ω♥*)", "(/◕ヮ◕)/", "(✧ω✧)", "(★ω★)",
  "(⌒‿⌒)", "(￣▽￣)", "(≧∇≦)", "(^_^)", "(^o^)", "(^ω^)",
  "(•̀ᴗ•́)", "( ˘▾˘ )", "(。◕‿‿◕。)", "ヽ(♡‿♡)ノ",
  "ʕ•ᴥ•ʔ", "ʕ◉ᴥ◉ʔ", "ʕ·ᴥ·ʔ", "(=^･ω･^=)", "(=^-ω-^=)",
  "(づ｡◕‿‿◕｡)づ", "(๑˃̵ᴗ˂̵)و", "(✧ｕ✧)", "(ღ˘⌣˘ღ)",
  "(╯°□°)╯︵ ┻━┻", "┬─┬ ノ(゜-゜ノ)", "¯\\_(ツ)_/¯",
  "(ಥ﹏ಥ)", "(╥﹏╥)", "(⋟﹏⋞)", "(◞‸◟;)", "(T_T)", "(>_<)",
  "(´∩｡• ᵕ •｡∩`)", "(｡•́︿•̀｡)", "(◕▿◕✿)", "(｡♥ᴗ♥｡)",
  "٩(◕‿◕｡)۶", "(งツ)ว", "ε=ε=ε=┌(;*´Д`)ﾉ", "(╬ಠ益ಠ)",
  "(ಠ_ಠ)", "(¬_¬)", "(¬‿¬)", "(✿ ♥‿♥)", "(｡♥‿♥｡)",
  "(っ˘ω˘ς )", "(*^o^*)", "(>^_^)><(^o^<)", "╰(✿´⌣`✿)╯♡",
  "(´• ω •`)", "(╹◡╹)", "(´｡◕‿◕｡`)", "✧*｡ヾ(｡>v<｡)ﾉ*｡✧",
];

const GAMING = uniq([
  "༺", "༻", "꧁", "꧂", "☬", "⚔", "⚡", "☠", "☣", "☢", "⚠", "✪",
  "⛧", "♛", "♕", "♚", "♔", "♜", "♖", "♝", "♗", "♞", "♘",
  "◥", "◤", "◢", "◣", "⚝", "✦", "✧", "ღ", "⚜", "❦", "❧",
  "꒰", "꒱", "❂", "۞", "۩", "▰", "▱",
  // Chess pieces (U+2654-U+265F)
  ...range(0x2654, 0x265F),
  // Decorative Tibetan & Burmese marks (selected)
  "༄", "༅", "༆", "༇", "༈", "༉", "༊", "ༀ", "༓", "༒", "༐",
]);

const WEATHER_NATURE = uniq([
  "☀", "☁", "☂", "☃", "☄", "⛄", "⛅", "⛆", "⛈", "♨",
  "❄", "❅", "❆", "☘", "☙",
  "🌸", "🌺", "🌻", "🌼", "🌷", "🌹", "🥀", "💐",
  "🌱", "🌲", "🌳", "🌴", "🌵", "🌾", "🌿", "🍀",
  "🍁", "🍂", "🍃", "🌽", "🍄", "🌰",
  "🌍", "🌎", "🌏", "🌐", "🌑", "🌒", "🌓", "🌔", "🌕", "🌖", "🌗", "🌘",
  "🌙", "🌚", "🌛", "🌜", "🌝", "🌞", "⭐", "🌟", "🌠", "☁️", "⛅", "⛈️",
  "🌤️", "🌥️", "🌦️", "🌧️", "🌨️", "🌩️", "🌪️", "🌫️", "🌬️", "🌀", "🌈",
]);

const PUNCTUATION = uniq([
  // General Punctuation (U+2000-U+206F) excluding spaces/formatting
  ...range(0x2010, 0x2027),
  ...range(0x2030, 0x205E),
  // Supplemental Punctuation (U+2E00-U+2E7F)
  ...range(0x2E00, 0x2E7F),
  // CJK Symbols and Punctuation (U+3000-U+303F) selected
  ...range(0x3001, 0x3007),
  ...range(0x3012, 0x3013),
  ...range(0x3020, 0x303F),
]);

const CURRENCY = uniq([
  // Currency Symbols (U+20A0-U+20CF)
  ...range(0x20A0, 0x20CF),
  "$", "¢", "£", "¥", "€", "₫", "₹", "₽", "₩", "₪", "₱", "฿",
]);

const BRAILLE = range(0x2800, 0x28FF);

const GREEK_CYRILLIC = uniq([
  // Greek letters (U+0370-U+03FF)
  ...range(0x0391, 0x03A9), // Α-Ω
  ...range(0x03B1, 0x03C9), // α-ω
  ...range(0x03D0, 0x03FF),
  // Cyrillic basic (U+0410-U+044F)
  ...range(0x0410, 0x044F),
  // Coptic (selected U+2C80-U+2CFF subset)
  ...range(0x2C80, 0x2CFF),
]);

const EMOJI_FACES = [
  "😀", "😁", "😂", "🤣", "😃", "😄", "😅", "😆", "😉", "😊",
  "😋", "😎", "😍", "😘", "🥰", "😗", "😙", "😚", "🙂", "🤗",
  "🤩", "🤔", "🤨", "😐", "😑", "😶", "🙄", "😏", "😣", "😥",
  "😮", "🤐", "😯", "😪", "😫", "🥱", "😴", "😌", "😛", "😜",
  "😝", "🤤", "😒", "😓", "😔", "😕", "🙃", "🤑", "😲", "☹️",
  "🙁", "😖", "😞", "😟", "😤", "😢", "😭", "😦", "😧", "😨",
  "😩", "🤯", "😬", "😰", "😱", "🥵", "🥶", "😳", "🤪", "😵",
  "🥴", "😠", "😡", "🤬", "😷", "🤒", "🤕", "🤢", "🤮", "🥳",
  "🥺", "😇", "🤠", "🤡", "🥳", "🥸", "😎", "🤓", "🧐",
];

export const CHARACTER_CATEGORIES: CharacterCategory[] = [
  {
    id: "symbols",
    label: "Biểu tượng",
    icon: "✦",
    aliases: ["bieu tuong", "symbol", "sao", "star", "hinh khoi", "hinh", "trang tri"],
    chars: SYMBOLS,
  },
  {
    id: "hearts",
    label: "Trái tim",
    icon: "♥",
    aliases: ["trai tim", "tim", "heart", "love", "tinh yeu", "yeu"],
    chars: HEARTS,
  },
  {
    id: "arrows",
    label: "Mũi tên",
    icon: "→",
    aliases: ["mui ten", "arrow", "ten", "huong", "chi huong"],
    chars: ARROWS,
  },
  {
    id: "flowers",
    label: "Hoa & Thiên nhiên",
    icon: "❀",
    aliases: ["bong hoa", "hoa", "flower", "bong", "la", "cay", "thien nhien"],
    chars: FLOWERS,
  },
  {
    id: "music",
    label: "Âm nhạc",
    icon: "♪",
    aliases: ["am nhac", "nhac", "music", "nhac cu", "not nhac", "nốt nhạc"],
    chars: MUSIC,
  },
  {
    id: "math",
    label: "Toán học",
    icon: "∑",
    aliases: ["toan hoc", "toan", "math", "cong thuc", "pi", "sigma"],
    chars: MATH,
  },
  {
    id: "letter-fonts",
    label: "Chữ cái đặc biệt",
    icon: "𝔸",
    aliases: ["chu cai", "letter", "font chu", "bold", "italic", "script", "aesthetic"],
    chars: LETTER_FONTS,
  },
  {
    id: "brackets",
    label: "Khung / Dấu ngoặc",
    icon: "【】",
    aliases: ["khung", "dau ngoac", "ngoac", "bracket", "ngoac vuong", "ngoac nhon", "quote"],
    chars: BRACKETS,
  },
  {
    id: "lines",
    label: "Đường gạch & Khung",
    icon: "━",
    aliases: ["duong gach", "gach", "line", "khung", "vien", "border", "duong", "ke", "block"],
    chars: LINES_BOXES,
  },
  {
    id: "checks",
    label: "Tick & X",
    icon: "✓",
    aliases: ["tick", "check", "x", "dau nhan", "dau tich", "dau cheo", "dung sai", "yes no"],
    chars: CHECKS,
  },
  {
    id: "numbers",
    label: "Số đặc biệt",
    icon: "①",
    aliases: ["so dac biet", "so", "number", "123", "la ma", "roman", "so la ma", "vong tron"],
    chars: NUMBERS,
  },
  {
    id: "kawaii",
    label: "Kawaii / Biểu cảm",
    icon: "ʕ•ᴥ•ʔ",
    aliases: ["kawaii", "bieu cam", "mat cuoi", "emoticon", "emoji", "mat", "cuoi", "khoc", "gau", "meo", "kaomoji"],
    chars: KAWAII,
  },
  {
    id: "games",
    label: "Game / Gaming",
    icon: "༺",
    aliases: ["game", "gaming", "nickname", "ten game", "vua chua", "vua", "hoang gia", "kiem"],
    chars: GAMING,
  },
  {
    id: "weather",
    label: "Thời tiết / Thiên nhiên",
    icon: "☀",
    aliases: ["thoi tiet", "thien nhien", "weather", "nang", "mua", "tuyet", "mat troi", "may"],
    chars: WEATHER_NATURE,
  },
  {
    id: "punctuation",
    label: "Dấu câu đặc biệt",
    icon: "…",
    aliases: ["dau cau", "dau cham", "ba cham", "cham", "gach ngang", "dash", "punctuation"],
    chars: PUNCTUATION,
  },
  {
    id: "currency",
    label: "Tiền tệ",
    icon: "₫",
    aliases: ["tien te", "currency", "dollar", "dong", "euro", "yen", "ngan hang", "money"],
    chars: CURRENCY,
  },
  {
    id: "braille",
    label: "Chữ nổi Braille",
    icon: "⠀",
    aliases: ["braille", "chu noi", "cham noi"],
    chars: BRAILLE,
  },
  {
    id: "greek-cyrillic",
    label: "Hy Lạp / Slav",
    icon: "Ω",
    aliases: ["hy lap", "greek", "cyrillic", "nga", "slav", "alpha", "omega"],
    chars: GREEK_CYRILLIC,
  },
  {
    id: "emoji-faces",
    label: "Emoji mặt",
    icon: "😀",
    aliases: ["emoji", "mat", "cuoi", "khoc", "face"],
    chars: EMOJI_FACES,
  },
];
