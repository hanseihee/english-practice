import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Daily English — 30 패턴으로 배우는 회화",
  description:
    "원어민이 자주 쓰는 영어 표현 30가지를 예문과 응답 대화로 깔끔하게 연습하세요.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="min-h-screen flex flex-col">
        <header className="sticky top-0 z-30 border-b border-ink-200/70 bg-ink-50/80 backdrop-blur-md">
          <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-lg bg-ink-900 text-ink-50 grid place-items-center font-display text-sm font-semibold tracking-tighter">
                EN
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display text-[15px] font-semibold tracking-tight text-ink-900">
                  Daily English
                </span>
                <span className="text-[11px] text-ink-500 mt-0.5 tracking-wide uppercase">
                  30 patterns · KR ↔ EN
                </span>
              </div>
            </Link>
            <nav className="flex items-center gap-1">
              <Link
                href="/"
                className="px-3.5 py-2 text-sm text-ink-700 hover:text-ink-900 rounded-md transition-colors"
              >
                패턴 목록
              </Link>
              <Link
                href="/practice"
                className="px-3.5 py-2 text-sm text-ink-50 bg-ink-900 hover:bg-ink-800 rounded-md transition-colors font-medium"
              >
                연습 시작
              </Link>
            </nav>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="border-t border-ink-200/70 mt-24">
          <div className="mx-auto max-w-6xl px-6 py-10 flex items-center justify-between text-xs text-ink-500">
            <span>© Daily English — 매일 한 패턴씩 익히기</span>
            <span className="font-mono tracking-tight">v0.1</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
