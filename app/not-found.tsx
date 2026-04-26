import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-md px-6 py-24 text-center">
      <p className="font-mono text-xs text-ink-400 tracking-wider uppercase">404</p>
      <h1 className="font-display text-3xl font-semibold tracking-tighter text-ink-900 mt-3">
        페이지를 찾을 수 없어요
      </h1>
      <p className="text-sm text-ink-500 mt-2">
        요청하신 패턴이나 페이지가 존재하지 않아요.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 mt-6 rounded-lg bg-ink-900 px-4 py-2.5 text-sm font-medium text-ink-50 hover:bg-ink-800 transition-colors"
      >
        ← 홈으로 돌아가기
      </Link>
    </div>
  );
}
