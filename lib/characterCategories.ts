import { LETTER_GROUPS, LETTER_CHARS_FLAT } from "./letterVariants";
import { NUMBER_GROUPS, NUMBER_CHARS_FLAT } from "./numberVariants";

export type CharacterCategory = {
  id: string;
  label: string;
  icon: string;
  aliases?: string[];
  chars: string[];
  /** Optional per-letter/per-theme groups. When set, UI renders groups
   *  (label + chars row) instead of a single flat grid. */
  groups?: { label: string; chars: string[] }[];
};

function range(start: number, end: number, skip: number[] = []): string[] {
  const skipSet = new Set(skip);
  const out: string[] = [];
  for (let cp = start; cp <= end; cp++) {
    if (skipSet.has(cp)) continue;
    // Skip format/control characters that are invisible
    if (cp >= 0x2028 && cp <= 0x202F) continue;
    if (cp >= 0x2060 && cp <= 0x206F) continue;
    if (cp === 0x200B || cp === 0x200C || cp === 0x200D || cp === 0x200E || cp === 0x200F) continue;
    if (cp === 0xFEFF) continue;
    try {
      out.push(String.fromCodePoint(cp));
    } catch {
      /* invalid */
    }
  }
  return out;
}

function uniq(arr: string[]): string[] {
  return Array.from(new Set(arr));
}

// ─────────────── CATEGORIES ───────────────

const SYMBOLS = uniq([
  "★", "☆", "✦", "✧", "✩", "✪", "✫", "✬", "✭", "✮", "✯", "✰",
  "⋆", "✱", "✲", "✳", "✴", "✵", "✶", "✷", "✸", "✹", "✺",
  "❄", "❅", "❆", "❇", "❈", "❉", "❊", "❋", "⁂", "※", "⁑", "⁎", "⁕",
  "◆", "◇", "◈", "◉", "○", "●", "◌", "◍", "◎", "◐", "◑", "◒", "◓", "◔", "◕",
  "□", "■", "▢", "▣", "▤", "▥", "▦", "▧", "▨", "▩", "▪", "▫",
  "△", "▲", "▽", "▼", "◁", "◀", "▷", "▶", "◊",
  ...range(0x2600, 0x26FF),
  ...range(0x2700, 0x27BF),
  ...range(0x1F650, 0x1F67F),
  ...range(0x2B00, 0x2BFF),
]);

const HEARTS = uniq([
  "♥", "♡", "❤", "❥", "❣", "❦", "❧", "☙",
  "💕", "💖", "💗", "💘", "💝", "💞", "💟", "💓", "💌", "💋", "💔",
  "❣️", "❤️", "🧡", "💛", "💚", "💙", "💜", "🖤", "🤍", "🤎",
  "ღ", "ও", "꧁❤꧂", "『❤』", "♥‿♥", "(♥ω♥)", "(❤ω❤)", "(｡♥‿♥｡)",
  "♡°୭", "♡⃛", "ლ(♥‿♥ლ)", "(ɔ◔‿◔)ɔ ♥", "˗ˏˋ ♡ ˎˊ˗", "✧･ﾟ:♡", "♡ω♡",
  "❥❥❥", "♡♥♡", "♥♡♥", "💕💖💗", "❤❣❧",
]);

const ARROWS = uniq([
  ...range(0x2190, 0x21FF),
  ...range(0x27F0, 0x27FF),
  ...range(0x2900, 0x297F),
  "➔", "➘", "➙", "➚", "➛", "➜", "➝", "➞", "➟", "➠", "➡", "➢",
  "➣", "➤", "➥", "➦", "➧", "➨", "➩", "➪", "➫", "➬", "➭", "➮",
  "↺", "↻", "⟲", "⟳", "⤴", "⤵", "⤶", "⤷",
]);

const FLOWERS = uniq([
  "❀", "❁", "❃", "❋", "✿", "✾", "✽", "✼", "✻", "✺", "✹", "✸",
  "❊", "❉", "❈", "❇", "❆", "❅", "❄", "✲", "✳", "✴", "✵",
  "⚘", "⚜", "ꕥ", "ꕤ", "❂",
  "🌸", "🌺", "🌻", "🌼", "🌷", "🌹", "🥀", "💐", "🌱", "🌲", "🌳", "🌴",
  "🌵", "🌾", "🌿", "☘", "🍀", "🍁", "🍂", "🍃", "🌽", "🍄", "🌰",
]);

const MUSIC = uniq([
  "♩", "♪", "♫", "♬", "♭", "♮", "♯",
  "𝄞", "𝄢", "𝄡", "𝄐", "𝄑", "𝄒", "𝄓", "𝄔", "𝄕", "𝄖", "𝄗", "𝄘",
  "𝄙", "𝄚", "𝄛", "𝄜", "𝄝", "𝅝", "𝅗𝅥", "𝅘𝅥", "𝅘𝅥𝅮", "𝅘𝅥𝅯", "𝅘𝅥𝅰", "𝅘𝅥𝅱",
  ...range(0x1D100, 0x1D1FF),
  "🎵", "🎶", "🎼", "🎧", "🎤", "🎹", "🎸", "🎻", "🎺", "🎷", "🥁", "🪕", "📻", "🎙️",
]);

const MATH = uniq([
  // Mathematical Operators
  ...range(0x2200, 0x22FF),
  // Supplemental Mathematical Operators
  ...range(0x2A00, 0x2AFF),
  // Miscellaneous Mathematical Symbols-A / B
  ...range(0x27C0, 0x27EF),
  ...range(0x2980, 0x29FF),
  // Letterlike Symbols
  ...range(0x2100, 0x214F),
  "±", "×", "÷", "≠", "≈", "≤", "≥", "∞", "√", "∛", "∜",
  "°", "∫", "∏", "∮", "∂", "∇", "∆", "∅", "∈", "∉",
]);

const LETTER_FONTS = uniq([
  ...range(0x1D400, 0x1D7FF),
  ...range(0x24B6, 0x24E9),
  ...range(0xFF21, 0xFF5A),
  ...range(0x1D00, 0x1D7F),
]);

const NUMBERS = uniq([
  ...range(0x2460, 0x249B),
  ...range(0x2150, 0x218F),
  "➀", "➁", "➂", "➃", "➄", "➅", "➆", "➇", "➈", "➉",
  "➊", "➋", "➌", "➍", "➎", "➏", "➐", "➑", "➒", "➓",
]);

const BRACKETS = uniq([
  "【", "】", "〖", "〗", "〔", "〕", "『", "』", "「", "」",
  "《", "》", "〈", "〉", "«", "»", "⟪", "⟫", "⟨", "⟩",
  "⁅", "⁆", "⌈", "⌉", "⌊", "⌋", "⦃", "⦄", "⦇", "⦈", "⦉", "⦊",
  "︻", "︼", "︽", "︾", "︿", "﹀", "≪", "≫",
  ...range(0x2308, 0x230B),
  ...range(0x239B, 0x23B9),
  ...range(0x3008, 0x3011),
  ...range(0x3014, 0x301F),
  ...range(0xFE3D, 0xFE4F),
]);

const LINES_BOXES = uniq([
  ...range(0x2500, 0x257F),
  ...range(0x2580, 0x259F),
  ...range(0x25A0, 0x25FF),
]);

const CHECKS = uniq([
  "✓", "✔", "✗", "✘", "☑", "☒", "☐", "✅", "❌", "❎", "✕", "✖",
  "⊘", "⊗", "☓", "🗸", "🗹", "🗷",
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
  "(ಠ_ಠ)", "(¬_¬)", "(¬‿¬)", "(✿ ♥‿♥)", "(っ˘ω˘ς )",
  "(*^o^*)", "(>^_^)><(^o^<)", "╰(✿´⌣`✿)╯♡",
  "(´• ω •`)", "(╹◡╹)", "(´｡◕‿◕｡`)", "✧*｡ヾ(｡>v<｡)ﾉ*｡✧",
  "(੭ˊᵕˋ)੭*ੈ✩‧₊˚", "( ˶ˆ꒳ˆ˵ )", "(´｡• ᵕ •｡`) ♡",
  "(*˘︶˘*).｡.:*♡", "( ´ ▽ ` ).｡oO", "(ㆁᴗㆁ✿)",
  "(◍•ᴗ•◍)", "(*^ω^*)", "(◕‿◕✿)", "(｡•̀ᴗ-)✧",
  "♪(´ε｀ )", "ヾ(⌐■_■)ノ♪", "(•̀ᴗ•́)و ̑̑", "(｢•ω•)｢",
  "(◞ꈍ∇ꈍ)◞⋆*✩⑅◡̈⃝*", "໒(⊙ᴗ⊙)७✎", "(｀∀´)Ψ", "(>ᴗ•)",
];

const GAMING = uniq([
  "༺", "༻", "꧁", "꧂", "☬", "⚔", "⚡", "☠", "☣", "☢", "⚠", "✪",
  "⛧", "♛", "♕", "♚", "♔", "♜", "♖", "♝", "♗", "♞", "♘",
  "◥", "◤", "◢", "◣", "⚝", "✦", "✧", "ღ", "⚜", "❦", "❧",
  "꒰", "꒱", "❂", "۞", "۩", "▰", "▱",
  ...range(0x2654, 0x265F),
  "༄", "༅", "༆", "༇", "༈", "༉", "༊", "ༀ", "༓", "༒", "༐",
  "⸙", "⊱", "⊰", "⸎", "⸓", "❝", "❞", "✐", "✎", "✑",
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
  ...range(0x2010, 0x2027),
  ...range(0x2030, 0x205E),
  ...range(0x2E00, 0x2E7F),
  ...range(0x3001, 0x3007),
  ...range(0x3012, 0x3013),
  ...range(0x3020, 0x303F),
]);

const CURRENCY = uniq([
  ...range(0x20A0, 0x20CF),
  "$", "¢", "£", "¥", "€", "₫", "₹", "₽", "₩", "₪", "₱", "฿",
]);

const BRAILLE = range(0x2800, 0x28FF);

const GREEK = uniq([
  ...range(0x0370, 0x03FF),
  ...range(0x1F00, 0x1FFE),
]);

const CYRILLIC = uniq([
  ...range(0x0400, 0x04FF),
  ...range(0x0500, 0x052F),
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
  "🥺", "😇", "🤠", "🤡", "🥸", "🤓", "🧐",
];

const HANDS_PEOPLE = [
  "👋", "🤚", "🖐️", "✋", "🖖", "👌", "🤌", "🤏", "✌️", "🤞", "🤟", "🤘",
  "🤙", "👈", "👉", "👆", "🖕", "👇", "☝️", "👍", "👎", "✊", "👊", "🤛",
  "🤜", "👏", "🙌", "👐", "🤲", "🤝", "🙏", "✍️", "💅", "🤳", "💪", "🦾",
  "🦿", "🦵", "🦶", "👂", "🦻", "👃", "🧠", "🦷", "🦴", "👀", "👁️", "👅",
  "👄", "🫦", "👶", "🧒", "👦", "👧", "🧑", "👱", "👨", "🧔", "👩", "🧓",
  "👴", "👵", "🙍", "🙎", "🙅", "🙆", "💁", "🙋", "🧏", "🙇", "🤦", "🤷",
];

const ANIMALS = [
  "🐶", "🐱", "🐭", "🐹", "🐰", "🦊", "🐻", "🐼", "🐨", "🐯", "🦁", "🐮",
  "🐷", "🐽", "🐸", "🐵", "🙈", "🙉", "🙊", "🐒", "🐔", "🐧", "🐦", "🐤",
  "🐣", "🐥", "🦆", "🦅", "🦉", "🦇", "🐺", "🐗", "🐴", "🦄", "🐝", "🐛",
  "🦋", "🐌", "🐞", "🐜", "🦟", "🦗", "🕷️", "🕸️", "🦂", "🐢", "🐍", "🦎",
  "🦖", "🦕", "🐙", "🦑", "🦐", "🦞", "🦀", "🐡", "🐠", "🐟", "🐬", "🐳",
  "🐋", "🦈", "🐊", "🐅", "🐆", "🦓", "🦍", "🦧", "🐘", "🦛", "🦏", "🐪",
  "🐫", "🦒", "🦘", "🐃", "🐂", "🐄", "🐎", "🐖", "🐏", "🐑", "🦙", "🐐",
  "🦌", "🐕", "🐩", "🦮", "🐕‍🦺", "🐈", "🐓", "🦃", "🦚", "🦜", "🦢", "🦩",
];

const FOOD_DRINK = [
  "🍇", "🍈", "🍉", "🍊", "🍋", "🍌", "🍍", "🥭", "🍎", "🍏", "🍐", "🍑",
  "🍒", "🍓", "🫐", "🥝", "🍅", "🫒", "🥥", "🥑", "🍆", "🥔", "🥕", "🌽",
  "🌶️", "🫑", "🥒", "🥬", "🥦", "🧄", "🧅", "🍄", "🥜", "🌰", "🍞", "🥐",
  "🥖", "🫓", "🥨", "🥯", "🥞", "🧇", "🧀", "🍖", "🍗", "🥩", "🥓", "🍔",
  "🍟", "🍕", "🌭", "🥪", "🌮", "🌯", "🫔", "🥙", "🧆", "🥚", "🍳", "🥘",
  "🍲", "🫕", "🥣", "🥗", "🍿", "🧈", "🧂", "🥫", "🍱", "🍘", "🍙", "🍚",
  "🍛", "🍜", "🍝", "🍠", "🍢", "🍣", "🍤", "🍥", "🥮", "🍡", "🥟", "🥠",
  "🥡", "🦀", "🦞", "🦐", "🦑", "🦪", "🍦", "🍧", "🍨", "🍩", "🍪", "🎂",
  "🍰", "🧁", "🥧", "🍫", "🍬", "🍭", "🍮", "🍯", "🍼", "🥛", "☕", "🍵",
  "🍶", "🍾", "🍷", "🍸", "🍹", "🍺", "🍻", "🥂", "🥃", "🥤", "🧋", "🧃",
];

const TRAVEL = [
  "🚀", "✈️", "🛩️", "🛫", "🛬", "🪂", "💺", "🚁", "🛸", "🚂", "🚃", "🚄",
  "🚅", "🚆", "🚇", "🚈", "🚉", "🚊", "🚝", "🚞", "🚋", "🚌", "🚍", "🚎",
  "🚐", "🚑", "🚒", "🚓", "🚔", "🚕", "🚖", "🚗", "🚘", "🚙", "🛻", "🚚",
  "🚛", "🚜", "🏎️", "🏍️", "🛵", "🦽", "🦼", "🛴", "🚲", "🛹", "🛼", "🚏",
  "🛣️", "🛤️", "🛢️", "⛽", "🚨", "🚥", "🚦", "🛑", "🚧", "⚓", "⛵", "🛶",
  "🚤", "🛳️", "⛴️", "🛥️", "🚢",
  "🗺️", "🗿", "🗽", "🗼", "🏰", "🏯", "🏟️", "🎡", "🎢", "🎠", "⛲", "⛱️",
  "🏖️", "🏝️", "🏜️", "🌋", "⛰️", "🏔️", "🗻", "🏕️", "⛺", "🏠", "🏡", "🏘️",
  "🏚️", "🏗️", "🏭", "🏢", "🏬", "🏣", "🏤", "🏥", "🏦", "🏨", "🏪", "🏫",
  "🏩", "💒", "🏛️", "⛪", "🕌", "🛕", "🕍", "🕋", "⛩️",
];

const SPORTS = [
  "⚽", "🏀", "🏈", "⚾", "🥎", "🎾", "🏐", "🏉", "🥏", "🎱", "🪀", "🏓",
  "🏸", "🏒", "🏑", "🥍", "🏏", "🪃", "🥅", "⛳", "🪁", "🏹", "🎣", "🤿",
  "🥊", "🥋", "🎽", "🛹", "🛼", "🛷", "⛸️", "🥌", "🎿", "⛷️", "🏂", "🪂",
  "🏋️", "🤼", "🤸", "⛹️", "🤺", "🤾", "🏌️", "🏇", "🧘", "🏄", "🏊", "🤽",
  "🚣", "🧗", "🚵", "🚴", "🏆", "🥇", "🥈", "🥉", "🏅", "🎖️", "🏵️", "🎗️",
  "🎫", "🎟️", "🎪", "🤹", "🎭", "🎨", "🎬", "🎤", "🎧", "🎼", "🎹", "🥁",
  "🎷", "🎺", "🎸", "🪕", "🎻", "🎲", "♟️", "🎯", "🎳", "🎮", "🎰", "🧩",
];

const OBJECTS = [
  "⌚", "📱", "📲", "💻", "⌨️", "🖥️", "🖨️", "🖱️", "🖲️", "🕹️", "🗜️", "💽",
  "💾", "💿", "📀", "📼", "📷", "📸", "📹", "🎥", "📽️", "🎞️", "📞", "☎️",
  "📟", "📠", "📺", "📻", "🎙️", "🎚️", "🎛️", "🧭", "⏱️", "⏲️", "⏰", "🕰️",
  "⌛", "⏳", "📡", "🔋", "🔌", "💡", "🔦", "🕯️", "🪔", "🧯", "🛢️", "💸",
  "💵", "💴", "💶", "💷", "🪙", "💰", "💳", "💎", "⚖️", "🪜", "🧰", "🪛",
  "🔧", "🔨", "⚒️", "🛠️", "⛏️", "🪚", "🔩", "⚙️", "🪤", "🧱", "⛓️", "🧲",
  "🔫", "💣", "🧨", "🪓", "🔪", "🗡️", "⚔️", "🛡️", "🚬", "⚰️", "🪦", "⚱️",
  "🏺", "🔮", "📿", "🧿", "💈", "⚗️", "🔭", "🔬", "🕳️", "🩹", "🩺", "💊",
  "💉", "🩸", "🧬", "🦠", "🧫", "🧪", "🌡️", "🧹", "🪠", "🧺", "🧻", "🚽",
  "🚰", "🚿", "🛁", "🛀", "🧼", "🪥", "🪒", "🧽", "🧴", "🛎️", "🔑", "🗝️",
  "🚪", "🪑", "🛋️", "🛏️", "🛌", "🧸", "🪆", "🖼️", "🪞", "🪟", "🛍️", "🛒",
  "🎁", "🎈", "🎏", "🎀", "🎊", "🎉", "🎎", "🏮", "🎐", "🧧", "✉️", "📩",
  "📨", "📧", "💌", "📥", "📤", "📦", "🏷️", "📪", "📫", "📬", "📭", "📮",
  "📯", "📜", "📃", "📄", "📑", "🧾", "📊", "📈", "📉", "🗒️", "🗓️", "📆",
  "📅", "🗑️", "📇", "🗃️", "🗳️", "🗄️", "📋", "📁", "📂", "🗂️", "🗞️", "📰",
  "📓", "📔", "📒", "📕", "📗", "📘", "📙", "📚", "📖", "🔖", "🧷", "🔗",
  "📎", "🖇️", "📐", "📏", "🧮", "📌", "📍", "✂️", "🖊️", "🖋️", "✒️", "🖌️",
  "🖍️", "📝", "✏️", "🔍", "🔎", "🔏", "🔐", "🔒", "🔓",
];

const ZODIAC = [
  "♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓",
  "⛎",
  "🐀", "🐂", "🐅", "🐇", "🐉", "🐍", "🐎", "🐐", "🐒", "🐓", "🐕", "🐖",
];

const AESTHETIC_DECORATIONS = [
  "౨ৎ", "ᶻ 𝗓 𐰁", ".ᐟ", "ᯓᡣ𐭩", "´꒳`", "𓇼 ⋆｡˚ 𓆝", "⋆｡˚ 𓇼",
  "𓍯𓂃𓏧♡", "જ⁀➴", "♡🎀", "모ᥫᩣ", "𝜗𝜚", "×͜×", "ྀིྀི", "໒꒱",
  "ˇ⸝", "ဗီူ⸜", "⋅˚₊‧ ଳ", "⋆.࿔*:･", "ϟ - ⚡︎ - ϟ",
  "♋︎ꔫ♌︎♍︎♐︎♉︎♈︎", "ʚရှီɞ", "⋆˚࿔ 𝐧𝐚𝐦𝐞 𝜗𝜚˚⋆",
  "꧁ᬊᬁᴀɴɢᴇʟᬊ᭄꧂", "ᶻ 𝗓 𐰁⋆", "౨ৎ˚⟡˖ ࣪", "ᡣ𐭩˚⋆𐙚｡",
  "𖦹.ᡣ𐭩˚", "ᝰ.ᐟ", "≽^• ˕ • ྀི≼", "୨ৎ", "ᥫ᭡", "ᰔᩚᰔ",
  "‧₊˚🖇️✩ ₊˚🎧⊹♡", "「 ✦ 𝐍𝐚𝐦𝐞 ✦ 」", "╭∩╮( •̀_•́ )╭∩╮",
  "𓇼 ⋆.˚ 𓆉 𓆝 𓆡⋆.˚ 𓇼", "꧁𝔂𝓪𝓼𝓼 𝓺𝓾𝓮𝓮𝓷꧂",
  "𐙚⋆°｡⋆", "♡༘˚⋆𐙚｡⋆𖦹.✧˚♡", "☠︎︎༒︎✞︎🕸𖤐", "≽^•⩊•^≼",
  "⋆.˚🦋༘⋆", "⚘.ᥫ᭡⋆˚✿˖°", "⋆𐙚₊˚⊹♡", "° ᡣ𐭩 . ° .",
  "˚˖𓍢ִ໋🌷͙֒✧˚.", "🎀༘⋆", "（ ͜.人 ͜.）",
  "▶︎ •၊၊||၊|။||||။‌၊|• 0:10", "ूाीू.", "⋆♱ 𝐄𝐑𝐄𝐍. ✮",
  "°❀⋆.ೃ࿔*:･", "ﮩ٨ـﮩﮩ٨ـ♡ﮩ٨ـﮩﮩ٨ـ", "୧⍤⃝💐💋", "𓀐𓂺 𓀐𓂸",
  "ᥫ᭡.", "♒︎⛧°𓃵", "⋆༺⸸༻⋆", "𓃵°⛧", "^ྀི♏︎", "ꪆৎ",
  "╰‿╯", "၄၃", "🧸🎀", "⋆˚𝜗𝜚˚⋆", "╭∩╮ʕ•ᴥ•ʔ╭∩╮",
  "꧁ঔৣ☬✞𝓓𝖔𝖓✞☬ঔৣ꧂", "╾━╤デ╦︻", "(•⤙•)", "•⩊•", "˖°",
  "『CT』", "┊ ㊝TiD亗", "❖︵𝑐𝑟υѕн⁀ᶦᵈᵒᶫ", "୨୧₊˚⊹ ᰔ",
  "⋆˚࿔ 𝐌𝑬 𝜗𝜚˚⋆", "*ੈ✩‧₊˚", "༄𝕮𝖍𝖎𝖑𝖑࿐", "♪♫༄", "⪩. .⪨",
  "𓆩♡𓆪", "«✮ 𝐧𝐚𝐦𝐞 ✮»", "𓇼 ⋆｡˚ 𓆝", "꒰ᐢ. .ᐢ꒱", "⋆ ˚｡⋆",
  "୨୧˚⋆𐙚₊˚⊹♡", "♕౨ৎ", "𝔄𝔩𝔭𝔥𝔞 𝔰𝔦𝔤𝔪𝔞", "౨ৎ𐙚",
  "≽^•༚• ྀི≼", "ೀ", "°ᡣ𐭩 . ° .", "εつ▄█▀█●", "♑︎", "♡꧂",
  "꧁. ꧂", "𓍯𓂃𐙚 ⋆˚｡⋆", "╭∩╮( •̀_·́ )╭∩╮", "✧𓆉 ⋆.˚",
  "𓇼 ⋆.˚", "𓆟", "( -_•)╦̵̵̿╤─", "( •̯́ ₃ •̯̀)", "જ⁀➴₊˚✧",
  "𑁍.ೃ࿔*:･", "🐰ྀི", "ᦚ( ◍•ᴗ•◍)", "⋆. 𐙚 ˚", "𓆝 𓆟 𓆞 𓆝 𓆟",
  "✿BＡＤ☠BＯＹ✿", "‿", "≽^- ˕ -^≼", "♓︎", "❀˖°⋆｡‧₊°",
  "♱༺𓆩❦︎𓆪༻♱", "༉‧₊˚.", "ᶠYͧoͨᵏu", "𓀐𓂸𓀐𓂸", "𓆰♕𓆪",
  "˚₊‧꒰ა ♱ ໒꒱ ‧₊˚", "𝑴𝒆𝒐𝒘. ฅ(•- •マ.", "⋅˚₊‧ 🜲 ‧₊˚ ⋅",
  "ꨄ", "꧁༺ＳＵＮ♕♡𓆩ꨄ︎𓆪", "(⸝⸝ᴗ﹏ᴗ⸝⸝) ᶻ 𝗓 𐰁", "ꨄ︎", "✎ᝰ",
  "( ⸝⸝´꒳`⸝⸝)", "◡̈*ੈ༘⋆", "ᡣ𐭩ྀིྀི", "𓆩✧𓆪",
  "₊˚⊹꒷⋆ ˚ ꩜ ｡", "⋆୨୧˚", "ヾ( ˃ᴗ˂ )◞ • *✰", "₊˚⊹ㅤ♡ྀི ₊.ᐟ",
];

const PLAYING_CARDS = uniq([...range(0x1F0A0, 0x1F0FF)]);
const MAHJONG = uniq([...range(0x1F000, 0x1F02F)]);
const DOMINO = uniq([...range(0x1F030, 0x1F09F)]);
const ALCHEMY = uniq([...range(0x1F700, 0x1F773)]);
const RUNIC_OGHAM = uniq([...range(0x16A0, 0x16FF), ...range(0x1680, 0x169F)]);
const CJK_RADICALS = uniq([...range(0x2F00, 0x2FDF), ...range(0x2E80, 0x2EFF)]);
const CJK_COMPAT = uniq([...range(0x3300, 0x33FF)]);
const BOPOMOFO = uniq([...range(0x3100, 0x312F), ...range(0x31A0, 0x31BF)]);
const HIRAGANA_KATAKANA = uniq([
  ...range(0x3041, 0x3096),
  ...range(0x30A1, 0x30FA),
  ...range(0x31F0, 0x31FF),
]);
const HANGUL_JAMO = uniq([...range(0x3131, 0x318E)]);
const HEBREW = uniq([...range(0x05D0, 0x05EA), ...range(0x05F0, 0x05F2)]);
const ARABIC = uniq([
  ...range(0x0621, 0x063A),
  ...range(0x0641, 0x064A),
  ...range(0xFE70, 0xFEFC),
]);
const DEVANAGARI = uniq([...range(0x0905, 0x0939), ...range(0x0950, 0x0950)]);
const THAI_LAO = uniq([...range(0x0E01, 0x0E5B), ...range(0x0E81, 0x0EDF)]);
const MYANMAR_KHMER = uniq([...range(0x1000, 0x1049), ...range(0x1780, 0x17DC)]);
const ANCIENT = uniq([...range(0x10300, 0x1032F), ...range(0x10330, 0x1034F)]);
const ZODIAC_ALCHEMY_OCCULT = uniq([
  "☿", "♀", "♁", "♂", "♃", "♄", "♅", "♆", "♇",
  "☉", "☽", "☾",
  "☥", "☦", "☧", "☨", "☩", "☪", "☫", "☬", "☭",
  "⚚", "⚛", "☤", "⚕", "☯", "☸", "卍", "卐",
  ...range(0x1F700, 0x1F773),
]);

export const CHARACTER_CATEGORIES: CharacterCategory[] = [
  // ─── Chữ & Số biến thể (grouped A-Z / 0-9, các font Unicode) ───
  {
    id: "letter-variants",
    label: "Chữ cái A–Z biến thể",
    icon: "Ⓐ",
    aliases: ["chu cai", "a z", "alphabet", "bien the", "letter", "abc", "per letter", "font chu"],
    chars: LETTER_CHARS_FLAT,
    groups: LETTER_GROUPS,
  },
  {
    id: "number-variants",
    label: "Số biến thể",
    icon: "①",
    aliases: ["so bien the", "number", "so", "123", "la ma", "roman", "phan so", "fraction", "2k", "nam", "year"],
    chars: NUMBER_CHARS_FLAT,
    groups: NUMBER_GROUPS,
  },

  // ─── Trang trí & Cảm xúc (cho game name / bio) ───
  { id: "aesthetic", label: "Trang trí bio", icon: "౨ৎ",
    aliases: ["aesthetic", "trang tri", "bio", "deco", "combo", "y2k", "tumblr", "gen z"],
    chars: AESTHETIC_DECORATIONS },
  { id: "kawaii", label: "Kawaii / Biểu cảm", icon: "ʕ•ᴥ•ʔ",
    aliases: ["kawaii", "bieu cam", "mat cuoi", "emoticon", "kaomoji", "mat", "cuoi", "khoc"],
    chars: KAWAII },
  { id: "games", label: "Trang trí Game", icon: "༺",
    aliases: ["game", "gaming", "nickname", "ten game", "vua chua", "hoang gia", "kiem"],
    chars: GAMING },

  // ─── Biểu tượng hình học & trang trí ───
  { id: "symbols", label: "Biểu tượng & Sao", icon: "✦",
    aliases: ["bieu tuong", "symbol", "sao", "star", "hinh khoi", "hinh", "trang tri", "sparkle"],
    chars: SYMBOLS },
  { id: "hearts", label: "Trái tim", icon: "♥",
    aliases: ["trai tim", "tim", "heart", "love", "tinh yeu", "yeu"], chars: HEARTS },
  { id: "arrows", label: "Mũi tên", icon: "→",
    aliases: ["mui ten", "arrow", "ten", "huong", "chi huong"], chars: ARROWS },
  { id: "flowers", label: "Hoa & Lá", icon: "❀",
    aliases: ["bong hoa", "hoa", "flower", "bong", "la", "cay"], chars: FLOWERS },
  { id: "weather", label: "Thời tiết & Vũ trụ", icon: "☀",
    aliases: ["thoi tiet", "weather", "nang", "mua", "tuyet", "mat troi", "may", "vu tru", "mat trang", "trai dat"],
    chars: WEATHER_NATURE },
  { id: "zodiac", label: "Cung hoàng đạo", icon: "♈",
    aliases: ["cung hoang dao", "zodiac", "12 con giap", "12 cung"], chars: ZODIAC },

  // ─── Công cụ soạn thảo ───
  { id: "brackets", label: "Khung / Dấu ngoặc", icon: "【】",
    aliases: ["khung", "dau ngoac", "ngoac", "bracket", "ngoac vuong", "quote"], chars: BRACKETS },
  { id: "lines", label: "Đường gạch & Block", icon: "━",
    aliases: ["duong gach", "gach", "line", "khung", "vien", "border", "duong", "ke", "block"],
    chars: LINES_BOXES },
  { id: "checks", label: "Tick & X", icon: "✓",
    aliases: ["tick", "check", "x", "dau nhan", "dau tich", "dau cheo", "yes no"], chars: CHECKS },
  { id: "punctuation", label: "Dấu câu đặc biệt", icon: "…",
    aliases: ["dau cau", "dau cham", "ba cham", "cham", "gach ngang", "dash", "punctuation"],
    chars: PUNCTUATION },

  // ─── Kỹ thuật ───
  { id: "math", label: "Toán học", icon: "∑",
    aliases: ["toan hoc", "toan", "math", "cong thuc", "operator"], chars: MATH },
  { id: "currency", label: "Tiền tệ", icon: "₫",
    aliases: ["tien te", "currency", "dollar", "dong", "euro", "yen", "money"], chars: CURRENCY },
  { id: "music", label: "Âm nhạc", icon: "♪",
    aliases: ["am nhac", "nhac", "music", "nhac cu", "not nhac"], chars: MUSIC },
  { id: "braille", label: "Chữ nổi Braille", icon: "⠿",
    aliases: ["braille", "chu noi", "cham noi"], chars: BRAILLE },

  // ─── Bảng chữ cái khác (lookalike để giả mạo chữ Latin) ───
  { id: "greek", label: "Hy Lạp", icon: "Ω",
    aliases: ["hy lap", "greek", "alpha", "omega", "beta", "gamma"], chars: GREEK },
  { id: "cyrillic", label: "Cyrillic / Nga", icon: "Я",
    aliases: ["cyrillic", "nga", "slav", "russia"], chars: CYRILLIC },

  // ─── Emoji (phổ biến, hiển thị tốt trên mọi hệ điều hành) ───
  { id: "emoji-faces", label: "Emoji mặt cười", icon: "😀",
    aliases: ["emoji", "mat", "cuoi", "khoc", "face"], chars: EMOJI_FACES },
  { id: "hands-people", label: "Bàn tay & Người", icon: "👋",
    aliases: ["tay", "nguoi", "hand", "body", "person"], chars: HANDS_PEOPLE },
  { id: "animals", label: "Động vật", icon: "🐶",
    aliases: ["dong vat", "animal", "cho", "meo", "chim", "con vat", "ca", "khi"], chars: ANIMALS },
  { id: "food-drink", label: "Đồ ăn & Đồ uống", icon: "🍕",
    aliases: ["do an", "do uong", "food", "drink", "banh", "trai cay", "fruit"], chars: FOOD_DRINK },
  { id: "travel", label: "Du lịch & Phương tiện", icon: "✈️",
    aliases: ["du lich", "travel", "xe", "vehicle", "may bay", "tau", "nha"], chars: TRAVEL },
  { id: "sports", label: "Thể thao & Giải trí", icon: "⚽",
    aliases: ["the thao", "sport", "bong da", "trophy"], chars: SPORTS },
  { id: "objects", label: "Đồ vật", icon: "📱",
    aliases: ["do vat", "object", "dien thoai", "dong ho", "sach"], chars: OBJECTS },

  // ─── Font chữ bổ sung (Math Alphanumeric, Fullwidth, Enclosed…) ───
  { id: "letter-fonts", label: "Chữ cái đặc biệt", icon: "𝔸",
    aliases: ["chu cai dac biet", "letter", "font chu", "bold", "italic", "script", "aesthetic", "fullwidth"],
    chars: LETTER_FONTS },
  { id: "numbers", label: "Số đặc biệt", icon: "①",
    aliases: ["so dac biet", "so", "number", "123", "la ma", "roman", "vong tron"], chars: NUMBERS },

  // ─── Bài / Mạt chược / Domino ───
  { id: "playing-cards", label: "Bài tây", icon: "🂡",
    aliases: ["bai tay", "card", "bai", "poker", "bich", "chuon", "ro"], chars: PLAYING_CARDS },
  { id: "mahjong", label: "Mạt chược", icon: "🀄",
    aliases: ["mat chuoc", "mahjong"], chars: MAHJONG },
  { id: "domino", label: "Domino", icon: "🁈",
    aliases: ["domino"], chars: DOMINO },

  // ─── Huyền học / cổ đại ───
  { id: "alchemy", label: "Giả kim / Huyền bí", icon: "🜀",
    aliases: ["gia kim", "alchemy", "huyen bi", "ma thuat", "occult"], chars: ALCHEMY },
  { id: "runic-ogham", label: "Runic & Ogham", icon: "ᚠ",
    aliases: ["runic", "ogham", "viking", "co xua"], chars: RUNIC_OGHAM },
  { id: "occult", label: "Bói toán / Huyền học", icon: "☯",
    aliases: ["boi toan", "huyen hoc", "planet", "am duong", "tao giao"], chars: ZODIAC_ALCHEMY_OCCULT },

  // ─── Bảng chữ cái Á Đông ───
  { id: "cjk-radicals", label: "Hán tự bộ thủ", icon: "⼀",
    aliases: ["han tu", "bo thu", "kangxi", "radical", "chinese"], chars: CJK_RADICALS },
  { id: "cjk-compat", label: "Ký tự vuông Á Đông", icon: "㍿",
    aliases: ["ky tu vuong", "cjk", "compat", "square"], chars: CJK_COMPAT },
  { id: "bopomofo", label: "Bopomofo (Zhuyin)", icon: "ㄅ",
    aliases: ["bopomofo", "zhuyin", "chinese", "dai loan"], chars: BOPOMOFO },
  { id: "hiragana-katakana", label: "Hiragana & Katakana", icon: "あ",
    aliases: ["hiragana", "katakana", "nhat ban", "japanese"], chars: HIRAGANA_KATAKANA },
  { id: "hangul-jamo", label: "Hangul (Hàn)", icon: "ㄱ",
    aliases: ["hangul", "jamo", "korean", "han quoc", "tieng han"], chars: HANGUL_JAMO },

  // ─── Bảng chữ cái khác ───
  { id: "hebrew", label: "Hebrew (Do Thái)", icon: "א",
    aliases: ["hebrew", "do thai", "israel"], chars: HEBREW },
  { id: "arabic", label: "Ả Rập", icon: "ب",
    aliases: ["arabic", "a rap", "islam"], chars: ARABIC },
  { id: "devanagari", label: "Devanagari (Ấn)", icon: "अ",
    aliases: ["devanagari", "an do", "india", "hindu", "sanskrit"], chars: DEVANAGARI },
  { id: "thai-lao", label: "Thái / Lào", icon: "ก",
    aliases: ["thai", "lao", "thailand", "laos"], chars: THAI_LAO },
  { id: "myanmar-khmer", label: "Myanmar / Khmer", icon: "က",
    aliases: ["myanmar", "khmer", "campuchia", "burmese"], chars: MYANMAR_KHMER },
  { id: "ancient", label: "Chữ cổ (Phoenician / Greek cổ)", icon: "𐤀",
    aliases: ["chu co", "ancient", "phoenician", "co dai", "lich su"], chars: ANCIENT },
];
