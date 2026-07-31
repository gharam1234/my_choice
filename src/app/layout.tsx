import type { Metadata } from "next";
import { Inter, Noto_Sans_KR } from "next/font/google";
import "../index.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoSansKR = Noto_Sans_KR({
  subsets: ["latin"],
  variable: "--font-noto-kr",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "My Choice - 자율성과 생각 전환",
  description:
    "내 삶의 주도권을 되찾는 피동 문장 인지적 재구의(Cognitive Reframing) 앱",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${inter.variable} ${notoSansKR.variable}`}>
      <body className="antialiased font-sans">{children}</body>
    </html>
  );
}
