import { TextTool } from "@/components/tao-ky-tu/TextTool";

export const metadata = {
  title: "Chữ ngược / chữ soi gương — Tạo kí tự",
  description:
    "Tạo chữ lật ngược, chữ soi gương bằng Unicode — copy dán vào game, Facebook, Zalo.",
};

const FONT_KEYS = [
  "upside-down",
  "mirror",
  "l33t",
  "fullwidth",
  "strikethrough",
  "underline",
];

export default function ChuNguocPage() {
  return (
    <TextTool
      title="Chữ ngược"
      description="Lật ngược chữ (uǝllǝH), soi gương (ɘʜT), hoặc dùng L33t, Strikethrough. Hợp nickname game, username khác lạ."
      fontKeys={FONT_KEYS}
    />
  );
}
