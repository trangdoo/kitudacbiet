import "./globals.css";
import type { Metadata } from "next";
import { Toaster } from "@/components/ui/Toaster";
import { StarfieldBackground } from "@/components/fx/StarfieldBackground";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXTAUTH_URL ?? "http://localhost:3000"),
  title: {
    default: "Kitudacbiet — Ký tự đặc biệt, tên game, font chữ",
    template: "%s | Kitudacbiet",
  },
  description:
    "Tạo tên game, nickname đẹp với ký tự đặc biệt và font chữ Unicode. Thư viện ký tự, công cụ generator miễn phí.",
  keywords: ["ký tự đặc biệt", "tên game", "font chữ", "nickname", "unicode"],
  openGraph: {
    type: "website",
    siteName: "Kitudacbiet",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body className="min-h-screen flex flex-col">
        <StarfieldBackground />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
