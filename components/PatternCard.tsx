import Link from "next/link";
import type { Pattern } from "@/lib/data";
import { categoryLabels } from "@/lib/data";

const categoryDot: Record<Pattern["category"], string> = {
  intent: "bg-indigo-500",
  request: "bg-emerald-500",
  opinion: "bg-amber-500",
  feeling: "bg-rose-500",
  explanation: "bg-sky-500",
};

export default function PatternCard({ pattern }: { pattern: Pattern }) {
  const sample = pattern.examples[0];
  return (
    <Link
      href={`/patterns/${pattern.id}`}
      className="group relative flex flex-col gap-4 rounded-xl border border-ink-200 bg-white p-5 shadow-soft hover:shadow-lift hover:border-ink-300 hover:-translate-y-0.5 transition-all duration-200"
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] tracking-tight text-ink-400">
          #{String(pattern.id).padStart(2, "0")}
        </span>
        <div className="flex items-center gap-1.5">
          <span className={`w-1.5 h-1.5 rounded-full ${categoryDot[pattern.category]}`} />
          <span className="text-[11px] text-ink-500 tracking-wide">
            {categoryLabels[pattern.category]}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <h3 className="font-display text-[19px] font-semibold tracking-tight text-ink-900 leading-tight">
          {pattern.pattern}
        </h3>
        <p className="text-[14px] text-ink-600 leading-snug">
          {pattern.meaning}
        </p>
      </div>

      <div className="mt-auto pt-3 border-t border-dashed border-ink-200">
        <p className="text-[13px] text-ink-700 italic line-clamp-1">
          “{sample.english}”
        </p>
      </div>

      <span className="absolute top-5 right-5 opacity-0 group-hover:opacity-100 text-ink-400 transition-opacity">
        →
      </span>
    </Link>
  );
}
