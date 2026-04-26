"use client";

import { useState } from "react";
import type { Example } from "@/lib/data";

function SpeakButton({ text, label }: { text: string; label: string }) {
  const speak = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-US";
    utter.rate = 0.95;
    window.speechSynthesis.speak(utter);
  };
  return (
    <button
      onClick={speak}
      aria-label={label}
      className="inline-flex items-center justify-center w-7 h-7 rounded-md text-ink-400 hover:text-ink-900 hover:bg-ink-100 transition-colors"
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
      </svg>
    </button>
  );
}

export default function ExampleConversation({
  example,
  index,
}: {
  example: Example;
  index: number;
}) {
  const [revealedKR, setRevealedKR] = useState(true);
  const [revealedResponse, setRevealedResponse] = useState(true);

  return (
    <article className="rounded-xl border border-ink-200 bg-white shadow-soft overflow-hidden animate-fadeIn">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-ink-200 bg-ink-50/50">
        <span className="font-mono text-[11px] tracking-tight text-ink-500">
          예문 {String(index + 1).padStart(2, "0")}
        </span>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setRevealedKR((v) => !v)}
            className="text-[11px] tracking-wide text-ink-500 hover:text-ink-900 px-2 py-1 rounded transition-colors"
          >
            {revealedKR ? "한글 가리기" : "한글 보기"}
          </button>
        </div>
      </div>

      {/* Speaker A */}
      <div className="px-5 py-4 flex gap-3">
        <div className="shrink-0 w-7 h-7 rounded-full bg-ink-900 text-ink-50 grid place-items-center text-[11px] font-medium">
          A
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start gap-2">
            <p className="text-[15px] text-ink-900 leading-relaxed flex-1">
              {example.english}
            </p>
            <SpeakButton text={example.english} label="발음 듣기" />
          </div>
          {revealedKR && (
            <p className="text-[13px] text-ink-500 mt-1.5 leading-snug animate-fadeIn">
              {example.korean}
            </p>
          )}
        </div>
      </div>

      {/* Speaker B (response) */}
      {example.response && (
        <>
          <div className="border-t border-dashed border-ink-200" />
          <div className="px-5 py-4 flex gap-3 bg-ink-50/30">
            <div className="shrink-0 w-7 h-7 rounded-full bg-indigo-600 text-white grid place-items-center text-[11px] font-medium">
              B
            </div>
            <div className="flex-1 min-w-0">
              {revealedResponse ? (
                <>
                  <div className="flex items-start gap-2">
                    <p className="text-[15px] text-ink-900 leading-relaxed flex-1">
                      {example.response.english}
                    </p>
                    <SpeakButton text={example.response.english} label="응답 발음 듣기" />
                  </div>
                  {revealedKR && (
                    <p className="text-[13px] text-ink-500 mt-1.5 leading-snug animate-fadeIn">
                      {example.response.korean}
                    </p>
                  )}
                </>
              ) : (
                <button
                  onClick={() => setRevealedResponse(true)}
                  className="text-[13px] text-ink-500 hover:text-ink-900 transition-colors"
                >
                  ⏵ 응답 보기
                </button>
              )}
              {revealedResponse && (
                <button
                  onClick={() => setRevealedResponse(false)}
                  className="text-[11px] text-ink-400 hover:text-ink-700 mt-2 transition-colors"
                >
                  응답 가리기
                </button>
              )}
            </div>
          </div>
        </>
      )}
    </article>
  );
}
