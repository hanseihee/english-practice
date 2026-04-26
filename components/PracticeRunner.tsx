"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Example, Pattern } from "@/lib/data";

type Mode = "speak" | "respond";

interface Card {
  pattern: Pattern;
  example: Example;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function speak(text: string, lang = "en-US") {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = lang;
  utter.rate = 0.95;
  window.speechSynthesis.speak(utter);
}

export default function PracticeRunner({
  patterns,
  scopeLabel,
}: {
  patterns: Pattern[];
  scopeLabel: string;
}) {
  const [deck, setDeck] = useState<Card[]>(() =>
    shuffle(
      patterns.flatMap((p) =>
        p.examples.map((ex) => ({ pattern: p, example: ex }))
      )
    )
  );
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [mode, setMode] = useState<Mode>("speak");
  const [completed, setCompleted] = useState(0);

  const card = deck[index];
  const total = deck.length;
  const progress = Math.round(((index) / total) * 100);

  useEffect(() => {
    setRevealed(false);
  }, [index, mode]);

  if (!card) return null;

  const next = () => {
    if (index < total - 1) {
      setIndex(index + 1);
      setCompleted(completed + 1);
    } else {
      setCompleted(total);
    }
  };

  const prev = () => {
    if (index > 0) setIndex(index - 1);
  };

  const restart = () => {
    setDeck(shuffle(deck));
    setIndex(0);
    setRevealed(false);
    setCompleted(0);
  };

  const finished = completed >= total;

  if (finished) {
    return (
      <div className="rounded-2xl border border-ink-200 bg-white p-10 text-center shadow-soft animate-fadeIn">
        <div className="w-14 h-14 mx-auto rounded-full bg-emerald-50 grid place-items-center mb-4">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h2 className="font-display text-2xl font-semibold tracking-tight text-ink-900">
          완료했어요! 🎉
        </h2>
        <p className="text-sm text-ink-500 mt-2">
          {total}개의 카드를 모두 연습했어요. 다시 한번 도전해볼까요?
        </p>
        <div className="flex items-center justify-center gap-3 mt-6">
          <button
            onClick={restart}
            className="rounded-lg bg-ink-900 px-5 py-2.5 text-sm font-medium text-ink-50 hover:bg-ink-800 transition-colors"
          >
            다시 섞어서 연습
          </button>
          <Link
            href="/"
            className="rounded-lg bg-white border border-ink-200 px-5 py-2.5 text-sm font-medium text-ink-700 hover:border-ink-300 transition-colors"
          >
            패턴 목록으로
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top bar: scope + mode + progress */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2">
          <span className="text-[11px] uppercase tracking-wider text-ink-500">범위</span>
          <span className="rounded-full bg-white border border-ink-200 px-2.5 py-0.5 text-xs text-ink-700">
            {scopeLabel}
          </span>
        </div>
        <div className="flex items-center gap-1 rounded-lg border border-ink-200 bg-white p-1">
          {(["speak", "respond"] as Mode[]).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`px-3 py-1.5 text-xs rounded-md transition-colors ${
                mode === m
                  ? "bg-ink-900 text-ink-50"
                  : "text-ink-600 hover:text-ink-900"
              }`}
            >
              {m === "speak" ? "영작 연습" : "응답 연습"}
            </button>
          ))}
        </div>
      </div>

      {/* Progress bar */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[11px] font-mono text-ink-500">
          <span>
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          <span>{progress}%</span>
        </div>
        <div className="h-1 bg-ink-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-ink-900 transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Card */}
      <div className="rounded-2xl border border-ink-200 bg-white shadow-lift overflow-hidden">
        {/* Card header */}
        <div className="px-6 py-4 border-b border-ink-200 bg-ink-50/40 flex items-center justify-between">
          <Link
            href={`/patterns/${card.pattern.id}`}
            className="text-[12px] text-ink-500 hover:text-ink-900 transition-colors"
          >
            #{String(card.pattern.id).padStart(2, "0")} · {card.pattern.pattern}
          </Link>
          <span className="text-[11px] text-ink-400 tracking-wide">
            {mode === "speak" ? "한국어를 영어로" : "이 말에 응답해보세요"}
          </span>
        </div>

        {/* Body */}
        <div className="p-8 md:p-10 min-h-[260px] flex flex-col justify-center animate-fadeIn" key={`${index}-${mode}`}>
          {mode === "speak" ? (
            <>
              <p className="text-[13px] text-ink-500 uppercase tracking-wider mb-4">
                Korean
              </p>
              <p className="font-display text-2xl md:text-3xl font-medium tracking-tight text-ink-900 leading-snug">
                {card.example.korean}
              </p>

              {revealed && (
                <div className="mt-8 pt-6 border-t border-dashed border-ink-200 animate-fadeIn">
                  <div className="flex items-start gap-3">
                    <div className="flex-1">
                      <p className="text-[13px] text-ink-500 uppercase tracking-wider mb-2">
                        English
                      </p>
                      <p className="text-xl text-ink-900 leading-snug">
                        {card.example.english}
                      </p>
                    </div>
                    <button
                      onClick={() => speak(card.example.english)}
                      className="shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-md text-ink-400 hover:text-ink-900 hover:bg-ink-100 transition-colors"
                      aria-label="발음 듣기"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                        <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
                      </svg>
                    </button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              <div className="flex items-start gap-3 mb-2">
                <div className="shrink-0 w-7 h-7 rounded-full bg-ink-900 text-ink-50 grid place-items-center text-[11px] font-medium">
                  A
                </div>
                <div className="flex-1">
                  <p className="text-xl text-ink-900 leading-snug">
                    {card.example.english}
                  </p>
                  <p className="text-[13px] text-ink-500 mt-1">{card.example.korean}</p>
                </div>
                <button
                  onClick={() => speak(card.example.english)}
                  className="shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-md text-ink-400 hover:text-ink-900 hover:bg-ink-100 transition-colors"
                  aria-label="발음 듣기"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                    <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
                  </svg>
                </button>
              </div>

              {card.example.response ? (
                revealed ? (
                  <div className="mt-6 pt-6 border-t border-dashed border-ink-200 animate-fadeIn flex items-start gap-3">
                    <div className="shrink-0 w-7 h-7 rounded-full bg-indigo-600 text-white grid place-items-center text-[11px] font-medium">
                      B
                    </div>
                    <div className="flex-1">
                      <p className="text-xl text-ink-900 leading-snug">
                        {card.example.response.english}
                      </p>
                      <p className="text-[13px] text-ink-500 mt-1">
                        {card.example.response.korean}
                      </p>
                    </div>
                    <button
                      onClick={() => speak(card.example.response!.english)}
                      className="shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-md text-ink-400 hover:text-ink-900 hover:bg-ink-100 transition-colors"
                      aria-label="응답 발음 듣기"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                        <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
                      </svg>
                    </button>
                  </div>
                ) : (
                  <p className="mt-6 pt-6 border-t border-dashed border-ink-200 text-sm text-ink-500 italic">
                    어떤 응답이 어울릴까요? 머릿속으로 말해본 뒤 정답을 확인해보세요.
                  </p>
                )
              ) : (
                <p className="mt-4 text-sm text-ink-500">이 예문은 응답 데이터가 없어요.</p>
              )}
            </>
          )}
        </div>

        {/* Card footer */}
        <div className="px-6 py-4 border-t border-ink-200 flex items-center justify-between gap-3 bg-ink-50/40">
          <button
            onClick={prev}
            disabled={index === 0}
            className="text-sm text-ink-600 hover:text-ink-900 disabled:opacity-30 disabled:cursor-not-allowed transition-colors px-3 py-1.5"
          >
            ← 이전
          </button>

          <button
            onClick={() => setRevealed(!revealed)}
            className="rounded-lg bg-white border border-ink-200 px-4 py-2 text-sm font-medium text-ink-800 hover:border-ink-400 transition-colors"
          >
            {revealed ? "다시 가리기" : "정답 보기"}
          </button>

          <button
            onClick={next}
            className="rounded-lg bg-ink-900 px-4 py-2 text-sm font-medium text-ink-50 hover:bg-ink-800 transition-colors"
          >
            {index === total - 1 ? "끝내기 →" : "다음 →"}
          </button>
        </div>
      </div>

      {/* Tip */}
      <p className="text-center text-xs text-ink-500">
        💡 카드를 보고 입으로 먼저 말해본 뒤, 정답을 확인하면 효과가 더 좋아요.
      </p>
    </div>
  );
}
