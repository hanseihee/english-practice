import Link from "next/link";
import { patterns, categoryLabels } from "@/lib/data";
import PatternCard from "@/components/PatternCard";

export default function HomePage() {
  const categories = Array.from(new Set(patterns.map((p) => p.category)));

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-ink-200/70">
        <div className="absolute inset-0 subtle-grid opacity-60 fade-mask-b pointer-events-none" />
        <div className="relative mx-auto max-w-6xl px-6 pt-20 pb-24">
          <div className="flex flex-col gap-6 max-w-2xl">
            <div className="inline-flex items-center gap-2 self-start rounded-full bg-white border border-ink-200 px-3 py-1 text-[11px] tracking-wide text-ink-600 shadow-soft">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              매일 한 패턴씩, 자연스럽게
            </div>
            <h1 className="font-display text-5xl md:text-6xl font-semibold tracking-tighter text-ink-900 leading-[1.05]">
              원어민이 매일 쓰는
              <br />
              <span className="text-ink-500">영어 표현 30가지</span>
            </h1>
            <p className="text-lg text-ink-600 leading-relaxed max-w-xl">
              한국어 의미 → 영어 문장 → 자연스러운 응답까지.
              <br />
              실제 대화의 흐름으로 패턴을 익혀보세요.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/practice"
                className="inline-flex items-center gap-2 rounded-lg bg-ink-900 px-5 py-3 text-sm font-medium text-ink-50 hover:bg-ink-800 transition-colors shadow-lift"
              >
                연습 모드 시작
                <span aria-hidden>→</span>
              </Link>
              <Link
                href="#patterns"
                className="inline-flex items-center gap-2 rounded-lg bg-white border border-ink-200 px-5 py-3 text-sm font-medium text-ink-700 hover:border-ink-300 transition-colors"
              >
                패턴 둘러보기
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-6 max-w-md mt-6 pt-6 border-t border-ink-200">
              <div>
                <div className="font-display text-2xl font-semibold tracking-tight text-ink-900">30</div>
                <div className="text-xs text-ink-500 mt-1">핵심 패턴</div>
              </div>
              <div>
                <div className="font-display text-2xl font-semibold tracking-tight text-ink-900">120+</div>
                <div className="text-xs text-ink-500 mt-1">실전 예문</div>
              </div>
              <div>
                <div className="font-display text-2xl font-semibold tracking-tight text-ink-900">120+</div>
                <div className="text-xs text-ink-500 mt-1">자연스러운 응답</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category bar */}
      <section className="border-b border-ink-200/70 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-5 flex items-center gap-3 overflow-x-auto">
          <span className="text-[11px] uppercase tracking-wider text-ink-500 shrink-0">
            카테고리
          </span>
          {categories.map((cat) => {
            const count = patterns.filter((p) => p.category === cat).length;
            return (
              <span
                key={cat}
                className="inline-flex items-center gap-1.5 shrink-0 rounded-full bg-ink-50 border border-ink-200 px-3 py-1 text-xs text-ink-700"
              >
                {categoryLabels[cat]}
                <span className="text-ink-400 font-mono">{count}</span>
              </span>
            );
          })}
        </div>
      </section>

      {/* Pattern grid */}
      <section id="patterns" className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-ink-900">
              모든 패턴
            </h2>
            <p className="text-sm text-ink-500 mt-1">
              카드를 클릭해 예문과 응답을 살펴보세요.
            </p>
          </div>
          <span className="text-xs text-ink-500 font-mono">
            {patterns.length} patterns
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {patterns.map((pattern) => (
            <PatternCard key={pattern.id} pattern={pattern} />
          ))}
        </div>
      </section>
    </div>
  );
}
