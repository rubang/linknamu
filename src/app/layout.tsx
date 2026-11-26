import type { Metadata, Viewport } from "next";
import { profile } from "@/data/profile";
// Pretendard: 한글·영문을 함께 쓰는 둥근 산세리프. 페이지에 쓰인 글자 묶음만 내려받는 분할 버전이다.
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";

export const metadata: Metadata = {
  title: `${profile.name} | 링크나무`,
  description: profile.bio,
};

export const viewport: Viewport = {
  themeColor: "#fdf6ec",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
