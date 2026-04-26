import Link from "next/link";
import { patterns, getPattern } from "@/lib/data";
import PracticeRunner from "@/components/PracticeRunner";

export default async function PracticePage({
  searchParams,
}: {
  searchParams: Promise<{ pattern?: string }>;
}) {
  const { pattern: patternId } = await searchParams;
  const single = patternId ? getPattern(Number(patternId)) : undefined;

  const scope = single ? [single] : patterns;
  const scopeLabel = single
    ? `#${String(single.id).padStart(2, "0")} ${single.pattern}`
    : `전체 ${patterns.length}개 패턴`;

  return (
    <div className="mx-auto max-w-2xl px-6 py-12">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-[13px] text-ink-500 hover:text-ink-900 transition-colors mb-6"
      >
        <span aria-hidden>←</span> 패턴 목록
      </Link>

      <header className="mb-8">
        <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tighter text-ink-900">
          연습 모드
        </h1>
        <p className="text-ink-600 mt-2">
          한국어를 보고 영어로 말하거나, 영어 문장에 자연스러운 응답을 만들어보세요.
        </p>
      </header>

      <PracticeRunner patterns={scope} scopeLabel={scopeLabel} />
    </div>
  );
}
