import { TextTool } from "@/components/tao-ky-tu/TextTool";

export const metadata = {
  title: "Chữ viết tay đẹp — Tạo kí tự",
  description:
    "Biến văn bản thành chữ viết tay, chữ script uyển chuyển — dùng cho bio, thiệp, game, MXH.",
};

const FONT_KEYS = [
  "script",
  "bold-script",
  "italic",
  "sans-italic",
  "bold-italic",
  "sans-bold-italic",
  "fraktur",
  "bold-fraktur",
];

export default function ChuVietTayPage() {
  return (
    <TextTool
      title="Chữ viết tay"
      description="Biến văn bản của bạn thành chữ viết tay uyển chuyển — Script, Bold Script, Italic, Fraktur. Hợp cho bio TikTok, Instagram, thiệp mừng."
      fontKeys={FONT_KEYS}
    />
  );
}
