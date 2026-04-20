import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const CHARACTERS: Array<{ char: string; name: string; category: string; tags: string[] }> = [
  { char: "★", name: "Ngôi sao đen", category: "symbols", tags: ["sao", "star"] },
  { char: "☆", name: "Ngôi sao trắng", category: "symbols", tags: ["sao", "star"] },
  { char: "✿", name: "Bông hoa", category: "nature", tags: ["hoa", "flower"] },
  { char: "❀", name: "Bông hoa nhỏ", category: "nature", tags: ["hoa", "flower"] },
  { char: "♛", name: "Vương miện hoàng hậu", category: "royal", tags: ["vuong mien", "crown"] },
  { char: "♚", name: "Vương miện vua", category: "royal", tags: ["vuong mien", "king"] },
  { char: "♡", name: "Trái tim viền", category: "love", tags: ["tim", "heart"] },
  { char: "❤", name: "Trái tim đỏ", category: "love", tags: ["tim", "heart"] },
  { char: "☾", name: "Mặt trăng lưỡi liềm", category: "nature", tags: ["trang", "moon"] },
  { char: "☀", name: "Mặt trời", category: "nature", tags: ["mat troi", "sun"] },
  { char: "⚡", name: "Tia sét", category: "weather", tags: ["set", "lightning"] },
  { char: "✦", name: "Ngôi sao bốn cánh", category: "symbols", tags: ["sao"] },
  { char: "✧", name: "Ngôi sao bốn cánh viền", category: "symbols", tags: ["sao"] },
  { char: "꧁", name: "Hoa văn trái", category: "decorator", tags: ["trang tri"] },
  { char: "꧂", name: "Hoa văn phải", category: "decorator", tags: ["trang tri"] },
  { char: "༺", name: "Hoa Tạng bên trái", category: "decorator", tags: ["trang tri"] },
  { char: "༻", name: "Hoa Tạng bên phải", category: "decorator", tags: ["trang tri"] },
  { char: "彡", name: "Núi cuộn", category: "japanese", tags: ["jp"] },
  { char: "゚", name: "Chấm tròn Nhật", category: "japanese", tags: ["jp"] },
  { char: "ッ", name: "Tsu nhỏ", category: "japanese", tags: ["jp"] },
  { char: "ツ", name: "Mặt cười Tsu", category: "japanese", tags: ["jp", "cuoi"] },
  { char: "☁", name: "Đám mây", category: "weather", tags: ["may", "cloud"] },
  { char: "♪", name: "Nốt nhạc", category: "music", tags: ["nhac", "music"] },
  { char: "♫", name: "Chuỗi nốt nhạc", category: "music", tags: ["nhac"] },
  { char: "❄", name: "Bông tuyết", category: "weather", tags: ["tuyet"] },
  { char: "✈", name: "Máy bay", category: "travel", tags: ["may bay"] },
  { char: "⚽", name: "Quả bóng đá", category: "sport", tags: ["bong da"] },
  { char: "☘", name: "Cỏ ba lá", category: "nature", tags: ["co"] },
  { char: "✨", name: "Lấp lánh", category: "symbols", tags: ["sparkle"] },
  { char: "◆", name: "Kim cương đen", category: "shapes", tags: ["kim cuong"] },
];

// Helper: post `n` days ago
function daysAgo(n: number): Date {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d;
}

const POSTS: Array<{
  title: string;
  slug: string;
  category: string;
  tags: string[];
  excerpt: string;
  content: string;
  thumbnail: string | null;
  seoTitle: string;
  seoDescription: string;
  createdAt: Date;
}> = [
  {
    title: "Top 50 ký tự đặc biệt đẹp nhất cho tên game 2026",
    slug: "top-50-ky-tu-dac-biet-dep-nhat-cho-ten-game",
    category: "Mẹo đặt tên",
    tags: ["game", "nickname", "ký tự đặc biệt"],
    excerpt:
      "Tổng hợp 50+ ký tự đặc biệt, biểu tượng đẹp được game thủ yêu thích nhất năm 2026. Copy & dán vào nickname của bạn.",
    content: `<p>Ký tự đặc biệt đang được game thủ sử dụng để tạo nên những nickname ấn tượng. Bài viết này tổng hợp các ký tự hot nhất 2026.</p>
<h2>1. Nhóm ngôi sao ★ ☆ ✦ ✧</h2>
<p>Ký tự ngôi sao luôn là lựa chọn hàng đầu để tô điểm cho nickname.</p>
<h2>2. Nhóm hoa lá ✿ ❀ ☘</h2>
<p>Phù hợp cho nickname nữ tính, dịu dàng.</p>
<h2>3. Nhóm biểu tượng hoàng gia ♛ ♚ ♔</h2>
<p>Dành cho các game thủ muốn thể hiện đẳng cấp.</p>
<h2>4. Nhóm trang trí bio ꧁ ꧂ ༺ ༻</h2>
<p>Đóng khung tên cho vẻ ngoài "chất" ngay lập tức.</p>`,
    thumbnail:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80",
    seoTitle: "Top 50 ký tự đặc biệt đẹp nhất 2026 | Kitudacbiet",
    seoDescription:
      "Tổng hợp 50+ ký tự đặc biệt, biểu tượng hot nhất 2026 để tạo nickname game ấn tượng.",
    createdAt: daysAgo(2),
  },
  {
    title: "Cách tạo tên game đẹp với font chữ đặc biệt",
    slug: "cach-tao-ten-game-dep-voi-font-chu-dac-biet",
    category: "Hướng dẫn",
    tags: ["font", "generator", "ký tự"],
    excerpt:
      "Hướng dẫn từng bước để tạo tên game đẹp với font chữ đặc biệt sử dụng công cụ Generator miễn phí.",
    content: `<p>Bạn muốn có một nickname game thật độc đáo? Hãy thử công cụ Generator của chúng tôi.</p>
<h2>Bước 1: Nhập tên của bạn</h2>
<p>Truy cập <a href="/#generator">khu Generator</a> trên trang chủ và nhập tên.</p>
<h2>Bước 2: Chọn font yêu thích</h2>
<p>Có hơn 90 font chữ để lựa chọn — từ Bold, Italic, Script đến Fraktur, Double-struck.</p>
<h2>Bước 3: Copy và sử dụng</h2>
<p>Click để copy và dán vào game của bạn.</p>`,
    thumbnail:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80",
    seoTitle: "Cách tạo tên game đẹp với font chữ đặc biệt | Kitudacbiet",
    seoDescription:
      "Hướng dẫn tạo nickname game đẹp với hơn 90 font chữ đặc biệt. Miễn phí và dễ dùng.",
    createdAt: daysAgo(5),
  },
  {
    title: "Thư viện Unicode — Tất cả ký tự đặc biệt tại một nơi",
    slug: "thu-vien-unicode-tat-ca-ky-tu-dac-biet",
    category: "Mẹo đặt tên",
    tags: ["unicode", "thư viện"],
    excerpt:
      "Khám phá thư viện Unicode đầy đủ nhất với hàng nghìn ký tự đặc biệt được phân loại rõ ràng.",
    content: `<p>Thư viện ký tự Unicode của chúng tôi được phân loại theo chủ đề: ngôi sao, hoa lá, trái tim, biểu tượng, Kawaii…</p>
<p>Truy cập <a href="/characters">trang Kho ký tự</a> để xem đầy đủ hơn 9.000 ký tự.</p>
<h2>Tính năng nổi bật</h2>
<ul>
  <li>Phân loại theo 45+ danh mục</li>
  <li>Kho chứa để ghép nhiều ký tự lại với nhau</li>
  <li>Copy một chạm, dán mọi nơi</li>
</ul>`,
    thumbnail:
      "https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=800&q=80",
    seoTitle: "Thư viện Unicode — Ký tự đặc biệt đầy đủ | Kitudacbiet",
    seoDescription:
      "Thư viện Unicode đầy đủ, phân loại theo chủ đề. Tìm và copy ký tự đặc biệt dễ dàng.",
    createdAt: daysAgo(8),
  },
  {
    title: "10 mẹo đặt tên Liên Quân Mobile hay và không đụng hàng",
    slug: "10-meo-dat-ten-lien-quan-hay-khong-dung-hang",
    category: "Mẹo đặt tên",
    tags: ["Liên Quân", "MOBA", "nickname"],
    excerpt:
      "Bí kíp đặt tên Liên Quân độc lạ, không trùng với người khác — dùng ký tự đặc biệt kết hợp font chữ để tạo điểm nhấn.",
    content: `<p>Liên Quân Mobile có hàng chục triệu người chơi, tên trùng là chuyện thường. Đây là 10 mẹo giúp tên bạn nổi bật.</p>
<h2>1. Kết hợp ký tự Tạng</h2>
<p>Thêm <code>꧁</code> và <code>꧂</code> bao quanh tên, kiểu <code>꧁Tên꧂</code>.</p>
<h2>2. Dùng font Fraktur</h2>
<p>Biến "NamPham" → "𝔑𝔞𝔪𝔓𝔥𝔞𝔪" để tạo vibe hoàng gia.</p>
<h2>3. Thêm biểu tượng kiếm</h2>
<p>⚔ trước/sau tên thể hiện chất game thủ.</p>`,
    thumbnail:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&q=80",
    seoTitle: "10 mẹo đặt tên Liên Quân Mobile hay | Kitudacbiet",
    seoDescription:
      "Bí kíp đặt tên Liên Quân độc lạ với ký tự đặc biệt và font chữ Unicode.",
    createdAt: daysAgo(12),
  },
  {
    title: "Tên Free Fire chất lừ — gợi ý 30 nickname ngầu nhất",
    slug: "ten-free-fire-chat-lu-30-nickname-ngau",
    category: "Mẹo đặt tên",
    tags: ["Free Fire", "FF", "nickname"],
    excerpt:
      "30 ý tưởng nickname Free Fire ngầu, hợp gu game thủ — từ tên ngắn gọn đến tên có trang trí bằng ký tự đặc biệt.",
    content: `<p>Free Fire đề cao tính cá nhân — tên nhân vật là "chữ ký" của bạn. Tham khảo 30 gợi ý sau.</p>
<h2>Nhóm ngắn gọn</h2>
<p>Kⁱⁿᵍ, Řøňỉň, Ɓłǻçҟ, Ṧħåđøẅ…</p>
<h2>Nhóm có ký tự đặc biệt</h2>
<p>༒Ƚọ͞vε༒, ★彡Ŋαмε彡★, ꧁ঔৣ☬King☬ঔৣ꧂</p>
<h2>Nhóm teen</h2>
<p>Mʏ Nᴀᴍᴇ, Cʟᴀss ᴛʜᴇ Fɪʀsᴛ…</p>`,
    thumbnail:
      "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800&q=80",
    seoTitle: "Tên Free Fire chất lừ — 30 nickname ngầu | Kitudacbiet",
    seoDescription:
      "Tổng hợp 30 nickname Free Fire ngầu nhất với ký tự đặc biệt và trang trí.",
    createdAt: daysAgo(15),
  },
  {
    title: "Font chữ Aesthetic — xu hướng mới cho bio Instagram",
    slug: "font-chu-aesthetic-bio-instagram",
    category: "Xu hướng",
    tags: ["Instagram", "aesthetic", "bio"],
    excerpt:
      "Font Aesthetic đang làm mưa làm gió trên Instagram, TikTok. Cách nhập font và ứng dụng vào bio cá nhân.",
    content: `<p>Font Aesthetic giúp bio Instagram của bạn có phong cách riêng — mềm mại, hoài cổ, nghệ thuật.</p>
<h2>Các biến thể phổ biến</h2>
<ul>
  <li>Script: 𝓗𝓮𝓵𝓵𝓸</li>
  <li>Fullwidth: Ｈｅｌｌｏ</li>
  <li>Fraktur: 𝔥𝔢𝔩𝔩𝔬</li>
</ul>
<h2>Mẹo kết hợp với ký tự trang trí</h2>
<p>Thêm ౨ৎ, ⋆˚, 𝜗𝜚 vào đầu/cuối dòng bio để tăng vibe "gen Z".</p>`,
    thumbnail:
      "https://images.unsplash.com/photo-1611605698335-8b1569810432?w=800&q=80",
    seoTitle: "Font chữ Aesthetic cho bio Instagram | Kitudacbiet",
    seoDescription:
      "Hướng dẫn dùng font Aesthetic cho bio IG/TikTok — xu hướng 2026.",
    createdAt: daysAgo(20),
  },
  {
    title: "Ký tự đặc biệt trong Zalo — có chạy được không?",
    slug: "ky-tu-dac-biet-trong-zalo",
    category: "Hướng dẫn",
    tags: ["Zalo", "messenger"],
    excerpt:
      "Trả lời câu hỏi phổ biến: ký tự đặc biệt có dùng được trên Zalo, trên tên, trạng thái và tin nhắn không?",
    content: `<p>Có — Zalo hỗ trợ đầy đủ Unicode nên tất cả ký tự đặc biệt đều hiển thị tốt.</p>
<h2>Các vị trí bạn có thể dùng</h2>
<ul>
  <li>Tên hiển thị (họ tên)</li>
  <li>Trạng thái / Status</li>
  <li>Tin nhắn trò chuyện</li>
  <li>Tên nhóm chat</li>
</ul>
<h2>Lưu ý</h2>
<p>Một số ký tự Emoji mới có thể không hiển thị trên điện thoại cũ.</p>`,
    thumbnail:
      "https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=800&q=80",
    seoTitle: "Ký tự đặc biệt trong Zalo có dùng được không? | Kitudacbiet",
    seoDescription:
      "Hướng dẫn dùng ký tự đặc biệt trên Zalo cho tên, status và tin nhắn.",
    createdAt: daysAgo(25),
  },
  {
    title: "Tạo chữ viết tay đẹp online — không cần cài đặt",
    slug: "tao-chu-viet-tay-dep-online",
    category: "Hướng dẫn",
    tags: ["chữ viết tay", "script"],
    excerpt:
      "Biến văn bản thường thành chữ viết tay uyển chuyển bằng Unicode — chạy 100% trên trình duyệt, miễn phí.",
    content: `<p>Không cần cài app hay font, bạn có thể chuyển bất kỳ đoạn văn bản nào sang kiểu viết tay chỉ trong giây.</p>
<h2>Công cụ của chúng tôi</h2>
<p>Truy cập <a href="/tao-ky-tu/chu-viet-tay">Tạo kí tự → Chữ viết tay</a> — nhập văn bản và copy biến thể yêu thích.</p>
<h2>Biến thể có sẵn</h2>
<ul>
  <li>Script (𝓗𝓮𝓵𝓵𝓸)</li>
  <li>Bold Script (𝓗𝓮𝓵𝓵𝓸)</li>
  <li>Italic, Fraktur…</li>
</ul>`,
    thumbnail:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=80",
    seoTitle: "Tạo chữ viết tay đẹp online miễn phí | Kitudacbiet",
    seoDescription:
      "Công cụ online chuyển văn bản thành chữ viết tay — không cần cài đặt.",
    createdAt: daysAgo(30),
  },
  {
    title: "Bí quyết đặt tên Facebook đẹp 2026",
    slug: "bi-quyet-dat-ten-facebook-dep-2026",
    category: "Mẹo đặt tên",
    tags: ["Facebook", "tên FB"],
    excerpt:
      "Tổng hợp công thức đặt tên Facebook đẹp, hợp xu hướng 2026 — tránh bị Facebook khóa vì tên lạ.",
    content: `<p>Facebook ngày càng khắt khe với tên tài khoản chứa ký tự đặc biệt. Dưới đây là cách đặt tên đẹp mà an toàn.</p>
<h2>Nguyên tắc an toàn</h2>
<ul>
  <li>Giữ nguyên một phần tên thật</li>
  <li>Chỉ trang trí nhẹ phần tên giữa / đệm</li>
  <li>Tránh ký tự quá đặc biệt (Zalgo, Mirror)</li>
</ul>
<h2>Công thức gợi ý</h2>
<p>[Tên thật] + [ký tự trang trí nhẹ] → ví dụ "Minh ✦ Nguyễn".</p>`,
    thumbnail:
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80",
    seoTitle: "Bí quyết đặt tên Facebook đẹp 2026 | Kitudacbiet",
    seoDescription:
      "Cách đặt tên Facebook đẹp, hợp xu hướng 2026 mà không bị khóa tài khoản.",
    createdAt: daysAgo(40),
  },
  {
    title: "Danh sách kaomoji siêu cute cho chat & bình luận",
    slug: "danh-sach-kaomoji-sieu-cute",
    category: "Xu hướng",
    tags: ["kaomoji", "emoji", "cute"],
    excerpt:
      "Kaomoji Nhật Bản cực dễ thương: ʕ•ᴥ•ʔ, (｡♥‿♥｡)… thêm gia vị cho tin nhắn và bình luận.",
    content: `<p>Kaomoji là emoji kiểu Nhật dùng chỉ ký tự Unicode — không phụ thuộc nền tảng.</p>
<h2>Nhóm mặt cười</h2>
<p>(◕‿◕), (｡◕‿◕｡), (✿◠‿◠), (◕ᴗ◕✿)</p>
<h2>Nhóm thú cưng</h2>
<p>ʕ•ᴥ•ʔ, ʕ◉ᴥ◉ʔ, (=^･ω･^=), (=^-ω-^=)</p>
<h2>Nhóm biểu cảm mạnh</h2>
<p>(╯°□°)╯︵ ┻━┻, ¯\\_(ツ)_/¯, (ಥ﹏ಥ)</p>`,
    thumbnail:
      "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800&q=80",
    seoTitle: "Danh sách kaomoji siêu cute | Kitudacbiet",
    seoDescription:
      "Tổng hợp kaomoji Nhật Bản đáng yêu nhất để dùng trong chat, bình luận.",
    createdAt: daysAgo(50),
  },
  {
    title: "Chữ Unicode trên TikTok — làm bio nổi bật",
    slug: "chu-unicode-tiktok-bio-noi-bat",
    category: "Xu hướng",
    tags: ["TikTok", "bio"],
    excerpt:
      "Cách dùng chữ Unicode cho bio TikTok giúp hồ sơ của bạn nổi bật giữa hàng triệu người dùng.",
    content: `<p>Bio TikTok chỉ có 80 ký tự — phải làm sao cho thật ấn tượng. Unicode là giải pháp.</p>
<h2>Mẫu bio gợi ý</h2>
<ul>
  <li>✦ 𝒯𝑒𝒶𝓂 𝐿𝒾𝑔𝒽𝓉 ✦</li>
  <li>໒꒰ྀི❀ Bio Nhẹ Nhàng ❀꒱ྀི७</li>
  <li>𝑵𝒂𝒎𝒆 ‧₊˚ ↞ Sinh 2k6</li>
</ul>`,
    thumbnail:
      "https://images.unsplash.com/photo-1611605698335-8b1569810432?w=800&q=80",
    seoTitle: "Chữ Unicode cho bio TikTok nổi bật | Kitudacbiet",
    seoDescription:
      "Hướng dẫn dùng chữ Unicode cho bio TikTok — mẫu bio đẹp và gợi ý.",
    createdAt: daysAgo(60),
  },
  {
    title: "Vì sao một số ký tự hiển thị thành ô vuông?",
    slug: "vi-sao-ky-tu-hien-thi-thanh-o-vuong",
    category: "Hướng dẫn",
    tags: ["unicode", "font", "troubleshoot"],
    excerpt:
      "Ô vuông trống (tofu) xuất hiện khi thiết bị thiếu font hiển thị. Cách khắc phục và lựa chọn ký tự an toàn.",
    content: `<p>Hiện tượng "tofu" (ô vuông ☐) xảy ra khi ký tự Unicode không có glyph trong font hệ thống.</p>
<h2>Nguyên nhân</h2>
<ul>
  <li>Thiết bị cũ, font thiếu các ký tự mới</li>
  <li>Ký tự thuộc bảng chữ cái hiếm (Runic, Phoenician, Alchemy…)</li>
</ul>
<h2>Cách khắc phục</h2>
<ul>
  <li>Cập nhật OS/trình duyệt lên bản mới</li>
  <li>Tránh dùng các ký tự hiếm trong game/MXH công cộng</li>
  <li>Ưu tiên Latin Extended, Math Alphanumeric — được hỗ trợ rộng rãi</li>
</ul>`,
    thumbnail:
      "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80",
    seoTitle: "Vì sao ký tự hiển thị thành ô vuông? | Kitudacbiet",
    seoDescription:
      "Giải thích hiện tượng tofu (ô vuông) và cách khắc phục khi dùng Unicode.",
    createdAt: daysAgo(75),
  },
  {
    title: "Cách copy ký tự đặc biệt không bị thành dấu hỏi",
    slug: "cach-copy-ky-tu-dac-biet-khong-bi-dau-hoi",
    category: "Hướng dẫn",
    tags: ["copy", "paste"],
    excerpt:
      "Khi copy-dán ký tự đôi lúc thành dấu hỏi ?. Nguyên nhân là encoding — bài viết hướng dẫn cách khắc phục.",
    content: `<p>Khi copy ký tự đặc biệt vào form cũ, đôi khi chỉ thấy dấu <code>?</code>. Nguyên nhân: form dùng encoding không hỗ trợ UTF-8.</p>
<h2>Giải pháp</h2>
<ul>
  <li>Kiểm tra xem form có hỗ trợ Unicode không</li>
  <li>Dùng trình duyệt mới nhất (Chrome/Firefox/Edge)</li>
  <li>Nếu vẫn không được, dùng phiên bản ASCII gần nhất (A thay vì 𝐀)</li>
</ul>`,
    thumbnail:
      "https://images.unsplash.com/photo-1555421689-491a97ff2040?w=800&q=80",
    seoTitle: "Copy ký tự đặc biệt không bị dấu hỏi | Kitudacbiet",
    seoDescription: "Khắc phục lỗi copy ký tự Unicode thành dấu ? do encoding.",
    createdAt: daysAgo(90),
  },
  {
    title: "15 biểu tượng trái tim Unicode đầy đủ ý nghĩa",
    slug: "15-bieu-tuong-trai-tim-unicode",
    category: "Mẹo đặt tên",
    tags: ["trái tim", "heart"],
    excerpt:
      "Mỗi biểu tượng trái tim Unicode mang một ý nghĩa riêng. Cùng khám phá và chọn cho mình biểu tượng phù hợp.",
    content: `<p>Không chỉ có ❤, Unicode có hơn 15 biểu tượng trái tim với ý nghĩa khác nhau.</p>
<h2>Trái tim phổ thông</h2>
<p>♥ ♡ ❤ ❥ ღ — dùng trong tin nhắn, bio.</p>
<h2>Trái tim nghệ thuật</h2>
<p>❣ ❦ ❧ ☙ — hợp cho thiệp, trang trí.</p>
<h2>Trái tim biểu cảm</h2>
<p>💕 💖 💗 💘 💝 💞 💟 — emoji đa sắc.</p>`,
    thumbnail:
      "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=800&q=80",
    seoTitle: "15 biểu tượng trái tim Unicode | Kitudacbiet",
    seoDescription:
      "Tất cả biểu tượng trái tim Unicode kèm ý nghĩa và cách sử dụng.",
    createdAt: daysAgo(105),
  },
  {
    title: "Làm nickname đôi cho game MOBA — mẫu và cách phối",
    slug: "lam-nickname-doi-game-moba",
    category: "Mẹo đặt tên",
    tags: ["nickname đôi", "MOBA", "couple"],
    excerpt:
      "Couple trong game muốn có nickname đôi đồng bộ? Bài viết gợi ý công thức phối tên đẹp cho cả hai.",
    content: `<p>Nickname đôi giúp cả hai thể hiện sự kết nối trong game. Mẫu phối đơn giản dưới đây ai cũng áp dụng được.</p>
<h2>Công thức 1: Đối xứng</h2>
<p>꧁❤King❤꧂ ↔ ꧁❤Queen❤꧂</p>
<h2>Công thức 2: Cặp trái ngược</h2>
<p>☀Sun☀ ↔ ☾Moon☾</p>
<h2>Công thức 3: Cùng prefix</h2>
<p>✦A.An✦ ↔ ✦A.Linh✦</p>`,
    thumbnail:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80",
    seoTitle: "Nickname đôi cho game MOBA | Kitudacbiet",
    seoDescription:
      "Gợi ý công thức phối nickname đôi đồng bộ cho couple trong game.",
    createdAt: daysAgo(120),
  },
  {
    title: "20 nickname PUBG Mobile chất lừ nhất 2026",
    slug: "20-nickname-pubg-mobile-chat-lu",
    category: "Mẹo đặt tên",
    tags: ["PUBG", "FPS", "nickname"],
    excerpt:
      "Tổng hợp 20 nickname PUBG Mobile chất lừ — từ tên ngắn gọn mang phong cách lính bắn tỉa đến tên có ký tự ngầu.",
    content: `<p>PUBG Mobile đề cao phong cách lính — tên nhân vật cần ngắn, có "chất". Dưới đây là 20 gợi ý.</p>
<h2>Nhóm mạnh mẽ</h2>
<p>Sᴏʟᴏ×ᴋɪɴɢ, Sɴɪᴘᴇʀᴢ, ⚔Dᴇᴀᴛʜ⚔, Sʜᴀᴅᴏᴡ☠</p>
<h2>Nhóm bí ẩn</h2>
<p>༒Ɠʜᴏsᴛ༒, ƝɪɴᴊᴀX, ☬Rᴏɴɪɴ☬</p>
<h2>Nhóm teen</h2>
<p>Ꮇy Ꮀαme, Β∂β, Cʟᴀss ᴏғ 2026</p>`,
    thumbnail:
      "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=800&q=80",
    seoTitle: "20 nickname PUBG Mobile chất lừ 2026 | Kitudacbiet",
    seoDescription: "Gợi ý 20 nickname PUBG Mobile ngầu nhất cho game thủ 2026.",
    createdAt: daysAgo(130),
  },
  {
    title: "Tên nhóm chat cute — ý tưởng cho Messenger, Zalo",
    slug: "ten-nhom-chat-cute",
    category: "Mẹo đặt tên",
    tags: ["nhóm chat", "messenger", "zalo"],
    excerpt:
      "Hết ý tưởng đặt tên nhóm chat? Tham khảo 30+ tên nhóm cute, dễ thương cho gia đình, bạn bè, lớp học.",
    content: `<p>Tên nhóm thể hiện tinh thần cả hội. Đây là gợi ý theo từng tình huống.</p>
<h2>Nhóm bạn thân</h2>
<p>✨ Hội Ăn Uống ✨, 💕 Bff Forever 💕, (｡♥‿♥｡) Hội Chill (｡♥‿♥｡)</p>
<h2>Nhóm gia đình</h2>
<p>🏡 Gia Đình Tôi 🏡, 💖 Nhà Ta Thôi 💖, ꧁Gia Đình Yêu꧂</p>
<h2>Nhóm lớp học</h2>
<p>📚 Lớp 12A1 ⭐, ✦Team Cày Deadline✦, 🎓Class Of Us🎓</p>`,
    thumbnail:
      "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800&q=80",
    seoTitle: "Tên nhóm chat cute cho Messenger, Zalo | Kitudacbiet",
    seoDescription:
      "Ý tưởng tên nhóm chat cute, dễ thương cho gia đình, bạn bè, lớp học.",
    createdAt: daysAgo(140),
  },
  {
    title: "Ký tự đặc biệt trong Discord — dùng làm sao cho đẹp",
    slug: "ky-tu-dac-biet-trong-discord",
    category: "Hướng dẫn",
    tags: ["Discord", "server", "nickname"],
    excerpt:
      "Discord hỗ trợ đầy đủ Unicode — đây là cách dùng ký tự đặc biệt trang trí tên server, role và profile cho pro.",
    content: `<p>Discord là nền tảng gaming/community — nickname và tên server rất quan trọng.</p>
<h2>Cho username</h2>
<p>Dùng font Bold, Fraktur hoặc Double-struck để nổi bật trên chat: 𝐒𝐡𝐚𝐝𝐨𝐰, 𝔎𝔦𝔫𝔤, 𝕂𝕚𝕥𝕖.</p>
<h2>Cho tên server</h2>
<p>꧁✦Server Name✦꧂ — đóng khung bằng ký tự decorative Tạng / Myanmar.</p>
<h2>Cho role</h2>
<p>Kết hợp emoji + chữ Fullwidth: 👑 Ａｄｍｉｎ, 🎮 Ｐｌａｙｅｒ.</p>`,
    thumbnail:
      "https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=800&q=80",
    seoTitle: "Ký tự đặc biệt trong Discord | Kitudacbiet",
    seoDescription: "Cách dùng Unicode trang trí server, role, nickname Discord.",
    createdAt: daysAgo(150),
  },
  {
    title: "Top 10 font Unicode đẹp nhất không thể bỏ qua",
    slug: "top-10-font-unicode-dep-nhat",
    category: "Xu hướng",
    tags: ["font", "unicode", "top"],
    excerpt:
      "Trong hàng trăm font Unicode, đây là 10 font đáng dùng nhất — đẹp, tương thích rộng và trendy.",
    content: `<p>Chọn font đẹp nhưng ít bị lỗi là cả một nghệ thuật. 10 font sau là lựa chọn an toàn.</p>
<ol>
  <li><strong>Serif Bold</strong> — 𝐊𝐢𝐭𝐮</li>
  <li><strong>Sans Bold</strong> — 𝗞𝗶𝘁𝘂</li>
  <li><strong>Italic</strong> — 𝐾𝑖𝑡𝑢</li>
  <li><strong>Script</strong> — 𝒦𝒾𝓉𝓊</li>
  <li><strong>Bold Script</strong> — 𝓚𝓲𝓽𝓾</li>
  <li><strong>Fraktur</strong> — 𝔎𝔦𝔱𝔲</li>
  <li><strong>Double-struck</strong> — 𝕂𝕚𝕥𝕦</li>
  <li><strong>Monospace</strong> — 𝙺𝚒𝚝𝚞</li>
  <li><strong>Fullwidth</strong> — Ｋｉｔｕ</li>
  <li><strong>Small Caps</strong> — Kɪᴛᴜ</li>
</ol>`,
    thumbnail:
      "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80",
    seoTitle: "Top 10 font Unicode đẹp nhất | Kitudacbiet",
    seoDescription: "10 font Unicode đẹp và an toàn nhất, hỗ trợ rộng trên mọi thiết bị.",
    createdAt: daysAgo(160),
  },
  {
    title: "Chữ Unicode trên iOS vs Android — có khác nhau?",
    slug: "chu-unicode-tren-ios-vs-android",
    category: "Hướng dẫn",
    tags: ["iOS", "Android", "compatibility"],
    excerpt:
      "So sánh khả năng hiển thị chữ Unicode giữa iPhone và điện thoại Android — cái nào hỗ trợ tốt hơn?",
    content: `<p>Cả iOS và Android đều hỗ trợ Unicode đầy đủ, nhưng có vài khác biệt về font mặc định.</p>
<h2>iOS</h2>
<p>Dùng font San Francisco — hỗ trợ tốt các biến thể mới nhất, emoji mượt, màu sắc đồng đều.</p>
<h2>Android</h2>
<p>Dùng Roboto + Noto — hỗ trợ Unicode rộng nhưng một số ký tự hiếm render khác iOS.</p>
<h2>Kết luận</h2>
<p>iOS thường đẹp hơn cho emoji, Android đầy đủ hơn cho bảng chữ cái không Latin (Thái, Ả Rập…).</p>`,
    thumbnail:
      "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?w=800&q=80",
    seoTitle: "Chữ Unicode trên iOS vs Android | Kitudacbiet",
    seoDescription: "So sánh hỗ trợ Unicode giữa iPhone và Android.",
    createdAt: daysAgo(170),
  },
  {
    title: "Cách tạo chữ gạch ngang, gạch chân bằng Unicode",
    slug: "cach-tao-chu-gach-ngang-gach-chan-unicode",
    category: "Hướng dẫn",
    tags: ["strikethrough", "underline"],
    excerpt:
      "Không có tính năng gạch ngang / gạch chân? Unicode giải quyết — hoạt động ngay cả trên TikTok, Instagram.",
    content: `<p>TikTok, IG không có nút gạch ngang/gạch chân như Word. Nhưng Unicode có combining diacritic làm điều đó.</p>
<h2>Gạch ngang</h2>
<p>Văn bản → V̶ă̶n̶ ̶b̶ả̶n̶ (thêm U+0336 sau mỗi ký tự).</p>
<h2>Gạch chân</h2>
<p>Văn bản → V̲ă̲n̲ ̲b̲ả̲n̲ (U+0332).</p>
<h2>Gạch đè</h2>
<p>Văn bản → V̅ă̅n̅ ̅b̅ả̅n̅ (U+0305).</p>
<p>Công cụ <a href="/#generator">Generator</a> có sẵn các biến thể này.</p>`,
    thumbnail:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=80",
    seoTitle: "Tạo chữ gạch ngang, gạch chân bằng Unicode | Kitudacbiet",
    seoDescription: "Hướng dẫn tạo chữ strikethrough, underline bằng Unicode combining.",
    createdAt: daysAgo(180),
  },
  {
    title: "Trang trí bio Facebook — 15 mẫu hot 2026",
    slug: "trang-tri-bio-facebook-15-mau-hot",
    category: "Xu hướng",
    tags: ["Facebook", "bio"],
    excerpt:
      "Bio Facebook có giới hạn 101 ký tự — tận dụng Unicode để nhồi nhiều thông tin đẹp và nổi bật.",
    content: `<p>Bio FB ngắn nhưng phải thu hút. Tham khảo 15 mẫu đang viral 2026.</p>
<ul>
  <li>✦ Lặng lẽ sống ∙ Nhẹ nhàng yêu ✦</li>
  <li>｡˚𓏲 𝑵𝒂𝒎𝒆 ʚĭɞ ♡ Sinh 2k5</li>
  <li>🖤 Just Me, Myself & I 🖤</li>
  <li>꧁ 𝓓𝓻𝓮𝓪𝓶𝓮𝓻 ꧂ ∙ In My Own World</li>
  <li>⚡ Fast Life ∙ Slow Heart ⚡</li>
</ul>`,
    thumbnail:
      "https://images.unsplash.com/photo-1562577309-4932fdd64cd1?w=800&q=80",
    seoTitle: "Trang trí bio Facebook 15 mẫu hot 2026 | Kitudacbiet",
    seoDescription: "15 mẫu bio Facebook đẹp và viral năm 2026.",
    createdAt: daysAgo(190),
  },
  {
    title: "Ký tự Zalgo — tạo text kinh dị, glitch",
    slug: "ky-tu-zalgo-tao-text-kinh-di",
    category: "Xu hướng",
    tags: ["zalgo", "glitch", "horror"],
    excerpt:
      "Zalgo là kiểu text phủ nhiều diacritic tạo hiệu ứng kinh dị/glitch — phù hợp thương hiệu Halloween, gaming horror.",
    content: `<p>Zalgo text trông như bị "nhiễu" — rất hợp cho nickname Halloween hay game horror.</p>
<h2>Mẫu Zalgo</h2>
<p>H̶̛͎̗̒ę̵̊l̸͇̬̊̿ĺ̷͍̒o̸̠͒</p>
<h2>Cách tạo</h2>
<p>Tới <a href="/#generator">công cụ Generator</a>, chọn kiểu Zalgo — nhập văn bản thường, copy kết quả.</p>
<h2>Lưu ý</h2>
<p>Nhiều nền tảng (Facebook, Instagram) đã bắt đầu lọc Zalgo — test trước khi dùng chính thức.</p>`,
    thumbnail:
      "https://images.unsplash.com/photo-1508361727343-ca787442dcd7?w=800&q=80",
    seoTitle: "Ký tự Zalgo — tạo text kinh dị, glitch | Kitudacbiet",
    seoDescription:
      "Hướng dẫn tạo Zalgo text để dùng cho nickname Halloween, gaming horror.",
    createdAt: daysAgo(200),
  },
  {
    title: "Chữ to đẹp viết trên Notion — mẹo định dạng",
    slug: "chu-to-dep-viet-tren-notion",
    category: "Hướng dẫn",
    tags: ["Notion", "workspace"],
    excerpt:
      "Notion không hỗ trợ font tuỳ chỉnh — nhưng Unicode giúp bạn tạo điểm nhấn trong tài liệu.",
    content: `<p>Notion dùng font mặc định, không custom được. Nhưng bạn có thể chèn Unicode để nổi bật heading.</p>
<h2>Mẹo heading phụ</h2>
<p>Thay vì H3 bình thường, dùng font Bold Unicode: 𝐂𝐡𝐮̛𝐨̛𝐧𝐠 𝟏 ∙ 𝐃𝐞𝐬𝐢𝐠𝐧.</p>
<h2>Dùng icon đầu dòng</h2>
<p>✦ Việc 1 — ✦ Việc 2 — ✦ Việc 3.</p>
<h2>Tạo separator</h2>
<p>━━━━━━━━━━━━━━━━ hoặc ✦ ∙ ✧ ∙ ✦</p>`,
    thumbnail:
      "https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=800&q=80",
    seoTitle: "Chữ to đẹp viết trên Notion | Kitudacbiet",
    seoDescription: "Mẹo dùng Unicode để định dạng tài liệu Notion đẹp hơn.",
    createdAt: daysAgo(210),
  },
  {
    title: "Unicode trong SEO title — tốt hay xấu?",
    slug: "unicode-trong-seo-title",
    category: "Hướng dẫn",
    tags: ["SEO", "title", "marketing"],
    excerpt:
      "Dùng ký tự đặc biệt trong tiêu đề SEO có tăng CTR? Phân tích lợi hại và khuyến nghị cho người làm content.",
    content: `<p>Unicode trong title có thể tăng CTR nhờ nổi bật hơn trên SERP, nhưng cũng có rủi ro.</p>
<h2>Ưu điểm</h2>
<ul>
  <li>Thu hút mắt người đọc</li>
  <li>Tạo dấu ấn thương hiệu</li>
</ul>
<h2>Rủi ro</h2>
<ul>
  <li>Google có thể bỏ qua hoặc thay thế</li>
  <li>Khó đọc cho screen reader</li>
  <li>Có thể bị phạt nếu lạm dụng</li>
</ul>
<h2>Khuyến nghị</h2>
<p>Chỉ dùng 1-2 ký tự nhẹ như ✦, →, ★ ở đầu/cuối title. Tránh Zalgo, Fraktur trong title chính.</p>`,
    thumbnail:
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&q=80",
    seoTitle: "Unicode trong SEO title — tốt hay xấu? | Kitudacbiet",
    seoDescription: "Phân tích lợi hại của việc dùng Unicode trong SEO title.",
    createdAt: daysAgo(220),
  },
  {
    title: "Tổng hợp 100 ký tự trang trí hot nhất TikTok",
    slug: "100-ky-tu-trang-tri-hot-tiktok",
    category: "Xu hướng",
    tags: ["TikTok", "aesthetic", "decoration"],
    excerpt:
      "TikTok Gen Z đang bùng nổ với ký tự trang trí ꒰ ꒱ ౨ৎ ⋆ ˚. Danh sách 100 ký tự hot bạn phải biết.",
    content: `<p>Xu hướng 2026 trên TikTok là dùng cụm decorative ngắn để viết caption/bio.</p>
<h2>Nhóm kẹp bao</h2>
<p>꒰ ꒱ ⋆｡˚ ⊹ ˚.⋆ ༘ ⋆˙</p>
<h2>Nhóm chấm & sao</h2>
<p>⋆ · ✦ ✧ ✩ ౨ৎ ♡ ˗ˏˋ ˎˊ˗</p>
<h2>Nhóm cá / ocean</h2>
<p>𓆝 𓆟 𓆞 𓇼 ⋆｡˚ 𓆉</p>
<h2>Nhóm mặt/thú</h2>
<p>ʕ•ᴥ•ʔ ≽^•⩊•^≼ (｡♥‿♥｡) ૮₍ ´ ꒳ \` ₎ა</p>`,
    thumbnail:
      "https://images.unsplash.com/photo-1611605698335-8b1569810432?w=800&q=80",
    seoTitle: "100 ký tự trang trí hot nhất TikTok | Kitudacbiet",
    seoDescription: "Danh sách 100 ký tự decorative hot nhất trên TikTok 2026.",
    createdAt: daysAgo(230),
  },
  {
    title: "Ký tự đặc biệt cho Roblox — test trước khi dùng",
    slug: "ky-tu-dac-biet-cho-roblox",
    category: "Mẹo đặt tên",
    tags: ["Roblox", "kids", "nickname"],
    excerpt:
      "Roblox có bộ lọc nghiêm ngặt — không phải ký tự nào cũng dùng được. Hướng dẫn chọn ký tự an toàn.",
    content: `<p>Roblox đặc biệt khắt khe với username vì đa số user là trẻ em. Chỉ ký tự Latin cơ bản + số được chấp nhận cho username chính.</p>
<h2>Username chính</h2>
<p>Chỉ A-Z, a-z, 0-9 và dấu gạch dưới _.</p>
<h2>Display name</h2>
<p>Cho phép một số Unicode nhưng bị bộ lọc từ ngữ. Test qua form tạo trước.</p>
<h2>Chat</h2>
<p>Hầu hết Unicode bị lọc, chỉ giữ Latin + số.</p>`,
    thumbnail:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80",
    seoTitle: "Ký tự đặc biệt cho Roblox | Kitudacbiet",
    seoDescription: "Hướng dẫn dùng ký tự đặc biệt cho username và display name Roblox.",
    createdAt: daysAgo(240),
  },
  {
    title: "Bảng đối chiếu Unicode vs ASCII — hiểu để dùng đúng",
    slug: "bang-doi-chieu-unicode-vs-ascii",
    category: "Hướng dẫn",
    tags: ["unicode", "ascii", "kiến thức"],
    excerpt:
      "Hiểu sự khác biệt giữa Unicode và ASCII giúp bạn chọn đúng ký tự và tránh lỗi khi dùng trên các hệ thống cũ.",
    content: `<p>ASCII là bảng mã 128 ký tự, Unicode là chuẩn hiện đại với hơn 144.000 ký tự.</p>
<h2>ASCII (0-127)</h2>
<p>Chỉ chữ Latin A-Z, a-z, số 0-9, dấu câu cơ bản. An toàn 100% trên mọi hệ thống cũ.</p>
<h2>Unicode (U+0000 - U+10FFFF)</h2>
<p>Bao gồm tất cả ngôn ngữ + emoji + ký tự đặc biệt. Cần hệ thống hỗ trợ UTF-8.</p>
<h2>Khi nào dùng ASCII?</h2>
<p>Database cũ, email header, URL slug, tên file.</p>
<h2>Khi nào dùng Unicode?</h2>
<p>Web hiện đại, app mobile, MXH, game mới.</p>`,
    thumbnail:
      "https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=800&q=80",
    seoTitle: "Bảng đối chiếu Unicode vs ASCII | Kitudacbiet",
    seoDescription: "Hiểu sự khác biệt giữa Unicode và ASCII để chọn đúng ký tự.",
    createdAt: daysAgo(260),
  },
  {
    title: "Ký tự đặc biệt cho Minecraft — tên server và sign",
    slug: "ky-tu-dac-biet-cho-minecraft",
    category: "Mẹo đặt tên",
    tags: ["Minecraft", "server", "sign"],
    excerpt:
      "Minecraft có hệ thống mã màu § và hỗ trợ Unicode trong sign/server name. Hướng dẫn chi tiết.",
    content: `<p>Minecraft Java Edition hỗ trợ Unicode rộng cho tên server, motd và sign.</p>
<h2>Tên server (MOTD)</h2>
<p>Dùng ký tự Tạng và ngôi sao: ༺✦Server Name✦༻</p>
<h2>Sign (biển trong game)</h2>
<p>Chèn trực tiếp ký tự Unicode: ⚔ Shop ⚔, ♛ VIP ♛.</p>
<h2>Lưu ý</h2>
<p>Bedrock Edition hạn chế hơn Java — chỉ hỗ trợ Latin Extended.</p>`,
    thumbnail:
      "https://images.unsplash.com/photo-1587573089734-09cb69c0f2b4?w=800&q=80",
    seoTitle: "Ký tự đặc biệt cho Minecraft | Kitudacbiet",
    seoDescription: "Cách dùng Unicode cho tên server, MOTD, sign trong Minecraft.",
    createdAt: daysAgo(280),
  },
];

const SLOTS = [
  { name: "HEADER", description: "Banner trên đầu trang" },
  { name: "SIDEBAR", description: "Quảng cáo bên cạnh nội dung" },
  { name: "FOOTER", description: "Banner chân trang" },
  { name: "IN_POST", description: "Chèn trong bài viết" },
];

async function main() {
  console.log("→ Seeding admin user...");
  const adminEmail = "admin@kitudacbiet.local";
  const adminPass = "admin123";
  const passwordHash = await bcrypt.hash(adminPass, 10);
  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: { email: adminEmail, passwordHash, role: "admin" },
  });
  console.log(`  ✔ Admin: ${adminEmail} / ${adminPass}`);

  console.log("→ Seeding ad slots...");
  for (const s of SLOTS) {
    await prisma.adSlot.upsert({
      where: { name: s.name },
      update: { description: s.description },
      create: s,
    });
  }

  console.log("→ Seeding characters...");
  await prisma.character.deleteMany();
  await prisma.character.createMany({
    data: CHARACTERS.map((c, i) => ({
      ...c,
      unicode: `U+${c.char.codePointAt(0)?.toString(16).toUpperCase().padStart(4, "0")}`,
      popularity: CHARACTERS.length - i,
    })),
  });

  console.log("→ Seeding posts...");
  // Wipe and recreate so createdAt dates take effect
  await prisma.post.deleteMany();
  for (const p of POSTS) {
    await prisma.post.create({ data: p });
  }
  console.log(`  ✔ ${POSTS.length} posts inserted`);

  console.log("✅ Done.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
