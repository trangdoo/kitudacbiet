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
    title:
      "Kí Tự Hay Là Gì? Tổng Hợp Tính Năng & Cách Tạo Tên Ký Tự Đẹp 2026",
    slug: "ki-tu-hay-la-gi-tinh-nang-cach-tao-ten-ky-tu-dep-2026",
    category: "Giới thiệu",
    tags: [
      "kí tự hay",
      "kitudacbiet",
      "ký tự đặc biệt",
      "tên game 2026",
      "font chữ",
    ],
    excerpt:
      "Kí Tự Hay (kitudacbiet.tv) là nền tảng tổng hợp hơn 45.000 ký tự đặc biệt, font chữ nghệ thuật và công cụ tạo tên game cực chất — miễn phí, tương thích mọi nền tảng.",
    content: `<p><strong>Kí Tự Hay</strong> là công cụ giúp bạn tạo tên game, bio mạng xã hội và nội dung chữ nghệ thuật nhanh chóng chỉ với vài cú click. Bài viết này tổng hợp toàn bộ tính năng, hướng dẫn sử dụng và định hướng phát triển của <a href="https://kitudacbiet.tv">kitudacbiet.tv</a> — cập nhật mới nhất cho năm 2026.</p>

<h2>Kí Tự Hay là gì?</h2>
<p><strong>kitudacbiet.tv</strong> là website chuyên cung cấp ký tự đặc biệt, ký hiệu đẹp và font chữ nghệ thuật dành cho người dùng tại Việt Nam. Nền tảng này tổng hợp dữ liệu từ các nguồn uy tín như <strong>Unicode</strong>, <strong>Wikipedia</strong> và <strong>W3C</strong>, giúp người dùng dễ dàng tạo tên độc đáo cho game và mạng xã hội.</p>
<p>Hiện tại, hệ thống cung cấp:</p>
<ul>
  <li>Hơn <strong>45.000 ký tự</strong> và kiểu chữ</li>
  <li>Hỗ trợ <strong>đa ngôn ngữ toàn cầu</strong></li>
  <li>Kho dữ liệu mở rộng lên tới <strong>hàng triệu tổ hợp ký tự</strong></li>
</ul>

<h2>Kí Tự Đặc Biệt Là Gì?</h2>
<p>Ký tự đặc biệt là những ký hiệu không thuộc:</p>
<ul>
  <li>Chữ cái (A–Z)</li>
  <li>Chữ số (0–9)</li>
  <li>Dấu câu thông thường</li>
</ul>
<p>Chúng thường bao gồm:</p>
<ul>
  <li>Biểu tượng cảm xúc 😊</li>
  <li>Ký hiệu toán học ∞</li>
  <li>Cung hoàng đạo ♈</li>
  <li>Vương miện 👑</li>
  <li>Hình trang trí ❀ ✿</li>
</ul>
<blockquote>👉 <strong>Mục đích chính:</strong> Trang trí tên game, tạo điểm nhấn khi nhắn tin và thể hiện cá tính cá nhân của bạn.</blockquote>

<h2>Tính Năng Nổi Bật Của Kí Tự Hay</h2>

<h3>1. Kho ký tự khổng lồ, đa dạng</h3>
<ul>
  <li>Hơn <strong>45.000 ký hiệu</strong> và font chữ</li>
  <li>Phân loại theo chủ đề:
    <ul>
      <li>Game 🎮</li>
      <li>Mạng xã hội 📱</li>
      <li>Biểu tượng 🎨</li>
      <li>Động vật 🐾</li>
    </ul>
  </li>
</ul>

<h3>2. Công cụ tạo tên ký tự đặc biệt</h3>
<p>Người dùng có thể:</p>
<ul>
  <li>Nhập tên mong muốn</li>
  <li>Tự động tạo hàng loạt kiểu tên đẹp</li>
  <li>Xem trước &amp; copy nhanh</li>
</ul>
<p>👉 Phù hợp cho: <strong>Free Fire</strong>, <strong>Liên Quân Mobile</strong>, <strong>PUBG</strong>, <strong>LMHT</strong>.</p>
<p>Dùng ngay <a href="/#generator">công cụ Generator</a> trên trang chủ.</p>

<h3>3. Hệ thống công cụ hỗ trợ mạnh mẽ</h3>
<p>Bao gồm:</p>
<ul>
  <li>✔️ Đếm ký tự</li>
  <li>✔️ Phân tích tên</li>
  <li>✔️ Ghép ký tự</li>
  <li>✔️ Tạo font chữ nghệ thuật</li>
</ul>

<h3>4. Cập nhật xu hướng liên tục</h3>
<ul>
  <li>Luôn thêm ký tự mới</li>
  <li>Bắt trend tên game hot</li>
  <li>Cập nhật font chữ độc lạ</li>
</ul>

<h3>5. Tương thích đa nền tảng</h3>
<p>Sử dụng được trên:</p>
<ul>
  <li>Facebook</li>
  <li>TikTok</li>
  <li>Instagram</li>
  <li>Zalo</li>
  <li>Game mobile &amp; PC</li>
</ul>

<h2>Hướng Dẫn Tạo Tên Ký Tự Đẹp</h2>
<p>Chỉ với vài bước đơn giản:</p>
<ol>
  <li>Truy cập <a href="https://kitudacbiet.tv">website</a></li>
  <li>Chọn "<strong>Tạo Tên Ký Tự</strong>"</li>
  <li>Nhập tên</li>
  <li>Chọn ký hiệu trang trí</li>
  <li>Copy và sử dụng</li>
</ol>
<p>👉 Có thể dùng thêm <em>bàn phím gợi ý</em> để tạo tên nhanh hơn.</p>

<h2>Ưu Điểm Khi Sử Dụng Kitudacbiet.tv</h2>
<ul>
  <li>✅ <strong>Miễn phí 100%</strong></li>
  <li>✅ Giao diện dễ dùng</li>
  <li>✅ Tạo tên cực nhanh</li>
  <li>✅ Kho ký tự cực lớn</li>
  <li>✅ Luôn cập nhật mới</li>
</ul>

<h2>Lưu Ý Khi Tạo Tên Ký Tự</h2>
<p>Để tránh lỗi khi sử dụng:</p>
<ul>
  <li>⚠️ Không đặt tên quá dài</li>
  <li>⚠️ Chọn ký tự phù hợp game</li>
  <li>⚠️ Tránh ký tự không hiển thị</li>
</ul>
<blockquote>👉 <strong>Mẹo:</strong> Nên test trước trong game hoặc nền tảng bạn dùng để chắc chắn ký tự hiển thị đúng.</blockquote>

<h2>Định Hướng Phát Triển</h2>
<p>Kitudacbiet.tv hướng đến:</p>
<ul>
  <li>Xây dựng <strong>kho ký tự lớn nhất Việt Nam</strong></li>
  <li>Tạo <strong>cộng đồng sáng tạo ký tự</strong></li>
  <li>Cập nhật <strong>xu hướng tên game</strong> liên tục</li>
</ul>

<h2>Kết Luận</h2>
<p>Kí Tự Hay là công cụ hữu ích giúp bạn:</p>
<ul>
  <li>Tạo <strong>tên game độc đáo</strong></li>
  <li>Trang trí nội dung mạng xã hội</li>
  <li>Thể hiện <strong>phong cách cá nhân</strong></li>
</ul>
<p>👉 Nếu bạn muốn một cái tên "<em>chất – độc – lạ</em>", đây là nền tảng đáng để sử dụng. <a href="/#generator">Bắt đầu tạo tên ngay</a> hoặc khám phá <a href="/characters">kho ký tự đặc biệt</a>.</p>`,
    thumbnail: "/assets/logo.png",
    seoTitle:
      "Kí Tự Hay Là Gì? Tính Năng & Cách Tạo Tên Ký Tự Đẹp 2026 | Kitudacbiet",
    seoDescription:
      "Kí Tự Hay (kitudacbiet.tv) — kho 45.000+ ký tự đặc biệt, font nghệ thuật và công cụ tạo tên game miễn phí. Hướng dẫn, tính năng nổi bật và mẹo 2026.",
    createdAt: daysAgo(-1),
  },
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
  }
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
