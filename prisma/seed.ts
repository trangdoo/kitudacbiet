import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const CHARACTERS: Array<{ char: string; name: string; category: string; tags: string[] }> = [
  { char: "★", name: "Black Star", category: "symbols", tags: ["star", "sao"] },
  { char: "☆", name: "White Star", category: "symbols", tags: ["star", "sao"] },
  { char: "✿", name: "Flower", category: "nature", tags: ["flower", "hoa"] },
  { char: "❀", name: "White Florette", category: "nature", tags: ["flower", "hoa"] },
  { char: "♛", name: "Queen Crown", category: "royal", tags: ["crown", "vuong mien"] },
  { char: "♚", name: "King Crown", category: "royal", tags: ["crown", "king"] },
  { char: "♡", name: "Heart", category: "love", tags: ["heart", "tim"] },
  { char: "❤", name: "Red Heart", category: "love", tags: ["heart", "tim"] },
  { char: "☾", name: "Moon", category: "nature", tags: ["moon", "trang"] },
  { char: "☀", name: "Sun", category: "nature", tags: ["sun", "mat troi"] },
  { char: "⚡", name: "Lightning", category: "weather", tags: ["lightning", "sam"] },
  { char: "✦", name: "Four Pointed Star", category: "symbols", tags: ["star"] },
  { char: "✧", name: "Four Pointed Star Outline", category: "symbols", tags: ["star"] },
  { char: "꧁", name: "Left Decorator", category: "decorator", tags: ["deco"] },
  { char: "꧂", name: "Right Decorator", category: "decorator", tags: ["deco"] },
  { char: "༺", name: "Left Tibetan", category: "decorator", tags: ["deco"] },
  { char: "༻", name: "Right Tibetan", category: "decorator", tags: ["deco"] },
  { char: "彡", name: "Mountain Swirl", category: "japanese", tags: ["jp"] },
  { char: "゚", name: "Dot Mark", category: "japanese", tags: ["jp"] },
  { char: "ッ", name: "Small Tsu", category: "japanese", tags: ["jp"] },
  { char: "ツ", name: "Tsu Smile", category: "japanese", tags: ["jp", "smile"] },
  { char: "☁", name: "Cloud", category: "weather", tags: ["cloud", "may"] },
  { char: "♪", name: "Music Note", category: "music", tags: ["music", "nhac"] },
  { char: "♫", name: "Music Notes", category: "music", tags: ["music"] },
  { char: "❄", name: "Snowflake", category: "weather", tags: ["snow"] },
  { char: "✈", name: "Airplane", category: "travel", tags: ["plane"] },
  { char: "⚽", name: "Soccer Ball", category: "sport", tags: ["sport"] },
  { char: "☘", name: "Shamrock", category: "nature", tags: ["clover"] },
  { char: "✨", name: "Sparkles", category: "symbols", tags: ["sparkle"] },
  { char: "◆", name: "Black Diamond", category: "shapes", tags: ["diamond"] },
];

const POSTS = [
  {
    title: "Top 50 ký tự đặc biệt đẹp nhất cho tên game 2026",
    slug: "top-50-ky-tu-dac-biet-dep-nhat-cho-ten-game",
    category: "guides",
    tags: ["game", "nickname", "ký tự đặc biệt"],
    excerpt:
      "Tổng hợp 50+ ký tự đặc biệt, biểu tượng đẹp được game thủ yêu thích nhất năm 2026. Copy & paste vào nickname của bạn.",
    content: `<p>Ký tự đặc biệt đang được game thủ sử dụng để tạo nên những nickname ấn tượng. Bài viết này tổng hợp các ký tự hot nhất 2026.</p>
<h2>1. Nhóm ngôi sao ★ ☆ ✦ ✧</h2>
<p>Ký tự ngôi sao luôn là lựa chọn hàng đầu để tô điểm cho nickname.</p>
<h2>2. Nhóm hoa lá ✿ ❀ ☘</h2>
<p>Phù hợp cho nickname nữ tính, dịu dàng.</p>
<h2>3. Nhóm biểu tượng hoàng gia ♛ ♚ ♔</h2>
<p>Dành cho các game thủ muốn thể hiện đẳng cấp.</p>`,
    seoTitle: "Top 50 ký tự đặc biệt đẹp nhất 2026 | Kitudacbiet",
    seoDescription:
      "Tổng hợp 50+ ký tự đặc biệt, biểu tượng hot nhất 2026 để tạo nickname game ấn tượng.",
  },
  {
    title: "Cách tạo tên game đẹp với font chữ đặc biệt",
    slug: "cach-tao-ten-game-dep-voi-font-chu-dac-biet",
    category: "tutorials",
    tags: ["font", "generator", "ký tự"],
    excerpt:
      "Hướng dẫn từng bước để tạo tên game đẹp với font chữ đặc biệt sử dụng công cụ Generator.",
    content: `<p>Bạn muốn có một nickname game thật độc đáo? Hãy thử công cụ Generator của chúng tôi.</p>
<h2>Bước 1: Nhập tên của bạn</h2>
<p>Truy cập <a href="/generate">trang Generator</a> và nhập tên.</p>
<h2>Bước 2: Chọn font yêu thích</h2>
<p>Có hơn 10 font chữ để lựa chọn.</p>
<h2>Bước 3: Copy và sử dụng</h2>
<p>Click để copy và paste vào game của bạn.</p>`,
    seoTitle: "Cách tạo tên game đẹp với font chữ đặc biệt | Kitudacbiet",
    seoDescription:
      "Hướng dẫn tạo nickname game đẹp với hơn 10 font chữ đặc biệt. Miễn phí và dễ dùng.",
  },
  {
    title: "Thư viện Unicode — Tất cả ký tự đặc biệt tại một nơi",
    slug: "thu-vien-unicode-tat-ca-ky-tu-dac-biet",
    category: "guides",
    tags: ["unicode", "library"],
    excerpt:
      "Khám phá thư viện Unicode đầy đủ nhất với hàng nghìn ký tự đặc biệt được phân loại rõ ràng.",
    content: `<p>Thư viện ký tự Unicode của chúng tôi được phân loại theo chủ đề: ngôi sao, hoa lá, trái tim, biểu tượng,...</p>
<p>Truy cập <a href="/characters">trang Characters</a> để xem đầy đủ.</p>`,
    seoTitle: "Thư viện Unicode — Ký tự đặc biệt đầy đủ | Kitudacbiet",
    seoDescription:
      "Thư viện Unicode đầy đủ, phân loại theo chủ đề. Tìm và copy ký tự đặc biệt dễ dàng.",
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
  console.log(`  ✔ Admin ready: ${adminEmail} / ${adminPass}`);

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
  for (const p of POSTS) {
    await prisma.post.upsert({
      where: { slug: p.slug },
      update: {},
      create: { ...p, thumbnail: null },
    });
  }

  console.log("✅ Done.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
