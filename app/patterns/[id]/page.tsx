import Link from "next/link";
import { notFound } from "next/navigation";
import { patterns, getPattern, categoryLabels } from "@/lib/data";
import ExampleConversation from "@/components/ExampleConversation";

export function generateStaticParams() {
  return patterns.map((p) => ({ id: String(p.id) }));
}

export default async function PatternDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const pattern = getPattern(Number(id));
  if (!pattern) notFound();

  const prev = patterns.find((p) => p.id === pattern.id - 1);
  const next = patterns.find((p) => p.id === pattern.id + 1);

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      {/* Breadcrumb */}
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-[13px] text-ink-500 hover:text-ink-900 transition-colors mb-8"
      >
        <span aria-hidden>←</span> 패턴 목록
      </Link>

      {/* Header */}
      <header className="mb-10 pb-10 border-b border-ink-200">
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-[12px] tracking-tight text-ink-400">
            #{String(pattern.id).padStart(2, "0")}
          </span>
          <span className="text-ink-300">·</span>
          <span className="text-[12px] tracking-wide text-ink-500">
            {categoryLabels[pattern.category]}
          </span>
        </div>
        <h1 className="font-display text-4xl md:text-5xl font-semibold tracking-tighter text-ink-900 leading-[1.05]">
          {pattern.pattern}
        </h1>
        <p className="text-xl text-ink-600 mt-3 leading-snug">
          {pattern.meaning}
        </p>
        <p className="text-[15px] text-ink-500 mt-5 leading-relaxed max-w-prose">
          {pattern.description}
        </p>
      </header>

      {/* Examples */}
      <section className="space-y-4">
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-display text-lg font-semibold tracking-tight text-ink-900">
            예문 & 응답
          </h2>
          <span className="text-xs text-ink-500 font-mono">
            {pattern.examples.length} examples
          </span>
        </div>
        {pattern.examples.map((ex, i) => (
          <ExampleConversation key={i} example={ex} index={i} />
        ))}
      </section>

      {/* Practice CTA */}
      <section className="mt-12 rounded-xl border border-ink-200 bg-gradient-to-br from-white to-ink-50 p-6 shadow-soft">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="font-display text-lg font-semibold tracking-tight text-ink-900">
              직접 입에 붙여보기
            </h3>
            <p className="text-sm text-ink-500 mt-1">
              한국어를 보고 영어로 말해보는 연습 모드를 시작하세요.
            </p>
          </div>
          <Link
            href={`/practice?pattern=${pattern.id}`}
            className="inline-flex items-center gap-2 rounded-lg bg-ink-900 px-4 py-2.5 text-sm font-medium text-ink-50 hover:bg-ink-800 transition-colors shadow-lift shrink-0"
          >
            이 패턴 연습하기 →
          </Link>
        </div>
      </section>

      {/* Pagination */}
      <nav className="mt-12 pt-8 border-t border-ink-200 flex items-center justify-between gap-4">
        {prev ? (
          <Link
            href={`/patterns/${prev.id}`}
            className="group flex flex-col gap-1 text-left flex-1 max-w-[48%] rounded-lg border border-ink-200 hover:border-ink-300 p-4 transition-colors bg-white"
          >
            <span className="text-[11px] uppercase tracking-wider text-ink-400">← 이전</span>
            <span className="text-[14px] font-medium text-ink-900 truncate">
              {prev.pattern}
            </span>
          </Link>
        ) : (
          <div className="flex-1" />
        )}
        {next ? (
          <Link
            href={`/patterns/${next.id}`}
            className="group flex flex-col gap-1 text-right flex-1 max-w-[48%] rounded-lg border border-ink-200 hover:border-ink-300 p-4 transition-colors bg-white"
          >
            <span className="text-[11px] uppercase tracking-wider text-ink-400">다음 →</span>
            <span className="text-[14px] font-medium text-ink-900 truncate">
              {next.pattern}
            </span>
          </Link>
        ) : (
          <div className="flex-1" />
        )}
      </nav>
    </div>
  );
}
