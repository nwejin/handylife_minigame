import type { Metadata } from "next";
import { Geist_Mono, Noto_Sans_KR } from "next/font/google";
import "./globals.css";

/** 본문·헤딩용 한글 폰트 (Noto Sans KR). CJK라 preload는 끄고 swap으로 로드. */
const notoSansKr = Noto_Sans_KR({
  variable: "--font-gothic",
  weight: ["400", "700", "900"],
  display: "swap",
  preload: false,
});

/** 점수·미션 카운터 등 숫자 HUD용 모노 (게임 콘솔 느낌). */
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HANDY LIFE — 손위생 미션 챌린지",
  description: "간호사 핸디의 위생 게이지를 회복시키는 손위생 퀴즈 게임",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#0a1210",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${notoSansKr.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
