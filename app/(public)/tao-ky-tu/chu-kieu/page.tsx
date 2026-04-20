import { TextTool } from "@/components/tao-ky-tu/TextTool";

export const metadata = {
  title: "Chữ kiểu đẹp — Tạo kí tự",
  description:
    "Tạo chữ kiểu đẹp với Bold, Italic, Fraktur, Double-struck, Small Caps và nhiều font Unicode khác.",
};

const FONT_KEYS = [
  "serif-bold",
  "sans-bold",
  "italic",
  "sans-italic",
  "bold-italic",
  "sans-bold-italic",
  "fraktur",
  "bold-fraktur",
  "double-struck",
  "monospace",
  "small-caps",
  "sans-regular",
  "circled",
  "circled-black",
  "squared",
  "squared-black",
  "parenthesized",
  "fullwidth",
  "superscript",
  "subscript",
];

export default function ChuKieuPage() {
  return (
    <TextTool
      title="Chữ kiểu"
      description="Gõ văn bản của bạn và xem ngay hàng loạt biến thể font Unicode — Bold, Italic, Fraktur, Double-struck, Circled… Bấm Copy để dán vào game, bio, Facebook, Zalo."
      fontKeys={FONT_KEYS}
    />
  );
}
