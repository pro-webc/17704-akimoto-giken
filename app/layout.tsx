import type { Metadata } from "next";
import { Outfit, Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const notoSansJP = Noto_Sans_JP({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-noto-sans-jp",
  display: "swap",
});

export const metadata: Metadata = {
  title: "有限会社 秋元技建 | 防球ネット施工・外構工事・植栽工事",
  description:
    "穴掘り・支柱建柱・ネット張りまで一式施工で全国対応。学校・スポーツ施設・公共施設の防球ネット施工なら秋元技建にお任せください。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ja"
      className={`scroll-smooth ${outfit.variable} ${notoSansJP.variable}`}
    >
      <body className="font-sans">
        <Script
          src="/scripts/ga4-cta-tracking.js"
          strategy="afterInteractive"
        />{children}</body>
    </html>
  );
}
