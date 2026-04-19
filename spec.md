🧠 I. TỔNG QUAN HỆ THỐNG
🎯 Product

Nền tảng:

Tạo ký tự đặc biệt
Tạo nickname game / mạng xã hội
Thư viện Unicode
Blog SEO
Hệ thống quảng cáo (admin control)
🧩 Core modules
Generator (tạo tên)
Character Library (Unicode)
Tools (text utilities)
Blog (SEO traffic)
Ad System (quảng cáo)
Admin Panel
🏗️ II. KIẾN TRÚC TỔNG THỂ
Stack
Frontend + Backend: Next.js
UI: Tailwind CSS
ORM: Prisma
DB: PostgreSQL
State: Zustand
Auth: NextAuth.js
Architecture pattern
Monolith (Next.js fullstack)
API route-based backend
Optional: Edge functions (Vercel)
🧱 III. DATABASE DESIGN (FULL)
1. Character
Character {
  id: string
  char: string
  name: string
  category: string
  tags: string[]
  unicode: string
  popularity: number
  createdAt: Date
}
2. FontMap
FontMap {
  id: string
  name: string
  mapping: JSON
}
3. Post (Blog)
Post {
  id: string
  title: string
  slug: string
  content: string
  excerpt: string
  thumbnail: string
  category: string
  tags: string[]
  seoTitle: string
  seoDescription: string
  createdAt: Date
}
4. AdSlot
AdSlot {
  id: string
  name: string
  description: string
}
5. Ad
Ad {
  id: string
  title: string
  type: string        // image | script | html
  imageUrl: string
  link: string
  script: string
  isActive: boolean
  startDate: Date
  endDate: Date
  priority: number
}
6. AdPlacement
AdPlacement {
  id: string
  adId: string
  slotId: string
}
7. User (admin)
User {
  id: string
  email: string
  role: string // admin
}
8. AdStats (optional nhưng nên có)
AdStats {
  id: string
  adId: string
  views: number
  clicks: number
}
⚙️ IV. BACKEND (API DESIGN)
Generator
POST /api/generate
Characters
GET /api/characters
GET /api/search?q=
Blog
GET /api/posts
GET /api/posts/[slug]
Ads
GET /api/ads?slot=SIDEBAR
POST /api/admin/ads
Admin
POST /api/admin/login
CRUD /api/admin/*
🧠 V. BUSINESS LOGIC
1. Generator Engine
Input: string
Process:
font transform
template combine
Output: list tên
2. Font Engine
mapping JSON
replace từng ký tự
3. Ad Engine
Flow:
lấy ads theo slot
filter:
active
trong thời gian
sort:
priority
chọn:
random hoặc top
4. Blog Engine
SSG
internal linking
embed tool
💻 VI. FRONTEND ARCHITECTURE
📂 Folder
/app
  /page.tsx
  /generate
  /characters
  /blog
  /admin
/components
/lib
/services
/store
🧩 Core components
Generator
<Generator />
Character list
<CharacterGrid />
Ad slot
<AdSlot name="HEADER" />
⚡ VII. RENDERING STRATEGY
Feature	Mode
Blog	SSG
Character list	SSG + ISR
Search	SSR
Generator	Client
🛠️ VIII. ADMIN PANEL
Routes
/admin
/admin/ads
/admin/posts
/admin/characters
Features
Ads
CRUD
upload ảnh
chọn slot
set thời gian
Blog
tạo bài
SEO config
Character
thêm/sửa
🔐 IX. SECURITY
Auth middleware
sanitize input
limit script ads
rate limit API
⚡ X. PERFORMANCE
cache (Redis optional)
CDN (Vercel)
lazy load
virtual list
📈 XI. SEO SYSTEM
Core
dynamic meta
sitemap.xml
robots.txt
Content strategy
keyword game
keyword ký tự
keyword font







🧠 I. ACTORS (TÁC NHÂN)

Guest 
Admin

🧩 II. USE CASE TỔNG QUAN
🎯 Nhóm chính
Generator (tạo tên)
Character Library
Tools
Blog
Ads (hiển thị)
Admin (quản lý)
📌 III. USE CASE CHI TIẾT
🔹 1. GENERATOR SYSTEM
UC-01: Tạo tên ký tự đặc biệt
Actor: Guest
Mô tả: Người dùng nhập tên và nhận danh sách tên đẹp
Flow:
User nhập text
Click “Generate”
System:
transform font
apply template
Trả về danh sách
Output:
danh sách tên có thể copy
UC-02: Copy tên
Actor: Guest
Flow:
Click vào tên
System copy vào clipboard
Hiển thị toast “Copied”
UC-03: Random tên
Actor: Guest
Flow:
Click “Random”
System generate tên ngẫu nhiên
🔹 2. CHARACTER LIBRARY
UC-04: Xem danh sách ký tự
Actor: Guest
Flow:
User vào trang /characters
System load danh sách
Hiển thị grid
UC-05: Tìm kiếm ký tự
Actor: Guest
Flow:
Nhập keyword
System query DB
Hiển thị kết quả
UC-06: Copy ký tự
Actor: Guest
Flow:
Click ký tự
Copy clipboard
🔹 3. TOOLS SYSTEM
UC-07: Đếm ký tự
Input text
Output số ký tự
UC-08: Phân tích text
Đếm:
chữ
số
ký tự đặc biệt
UC-09: Cắt chuỗi
Input: text + limit
Output: truncated text
🔹 4. BLOG SYSTEM
UC-10: Xem danh sách bài viết
Actor: Guest
UC-11: Xem chi tiết bài viết
Actor: Guest
Flow:
User click bài
Load nội dung (SSG)
Hiển thị:
content
related posts
ads
UC-12: Click internal link
Điều hướng:
generator
ký tự
🔹 5. AD SYSTEM (USER SIDE)
UC-13: Hiển thị quảng cáo theo slot
Actor: Guest
Flow:
Page load
Component <AdSlot>
gọi API /api/ads?slot=...
render ad
UC-14: Click quảng cáo
Actor: Guest
Flow:
Click banner
Redirect link
Track click
🔹 6. ADMIN SYSTEM
🔐 UC-15: Đăng nhập admin
Actor: Admin
Flow:
nhập email/password
authenticate (NextAuth.js)
redirect dashboard
📝 UC-16: CRUD Ads
tạo quảng cáo
sửa
xoá
🎯 UC-17: Gán ads vào slot
chọn slot
assign ad
🧾 UC-18: Quản lý bài viết
tạo bài blog
edit content
SEO config
📊 UC-20: Xem thống kê ads
views
clicks
🧠 IV. USE CASE NÂNG CAO
UC-21: Trending names
track tên được copy nhiều
UC-22: AI generate tên
input style:
ngầu
cute
output: tên phù hợp
UC-23: User submit tên
user gửi tên
admin duyệt