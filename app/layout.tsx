import type { Metadata, Viewport } from "next";
import { Alegreya, Water_Brush } from "next/font/google";
import localFont from "next/font/local";
import { DauTrang } from "@/components/dau-trang";
import { ChanTrang } from "@/components/chan-trang";
import { NutLui } from "@/components/nut-lui";
import "./globals.css";

const thuPhap = Water_Brush({ weight: "400", subsets: ["vietnamese", "latin"], variable: "--font-thu-phap" });
const chuSach = Alegreya({ subsets: ["vietnamese", "latin"], style: ["normal", "italic"], variable: "--font-chu-sach" });
const chuHan = localFont({ src: "./fonts/yuji-boku-han.woff2", variable: "--font-chu-han", preload: false, adjustFontFallback: false });
const buHan1 = localFont({ src: "./fonts/bu-han-1.woff2", variable: "--font-bu-han-1", preload: false, adjustFontFallback: false });
const buHan2 = localFont({ src: "./fonts/bu-han-2.woff2", variable: "--font-bu-han-2", preload: false, adjustFontFallback: false });

export const metadata: Metadata = {
  title: { default: "Tu Tiên Đồ Thuyết", template: "%s | Tu Tiên Đồ Thuyết" },
  description:
    "Sách tranh về đường tu tiên: chín cảnh giới, công pháp có hình vẽ hướng dẫn, đan phương luyện đan, luyện khí cụ, khôi lỗi, chế phù và bày trận.",
  openGraph: { locale: "vi_VN", type: "website", siteName: "Tu Tiên Đồ Thuyết" },
};

export const viewport: Viewport = { themeColor: "#1b1c1b", viewportFit: "cover" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" className={`${thuPhap.variable} ${chuSach.variable} ${chuHan.variable} ${buHan1.variable} ${buHan2.variable}`}>
      <body>
        <a className="bo-qua" href="#noi-dung">
          Tới nội dung
        </a>
        <DauTrang />
        <main id="noi-dung">{children}</main>
        <ChanTrang />
        <NutLui />
      </body>
    </html>
  );
}
