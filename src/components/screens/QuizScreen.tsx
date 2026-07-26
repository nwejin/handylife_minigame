"use client";

import Button from "@/components/ui/Button";
import HygieneGauge from "@/components/ui/HygieneGauge";
import { TOTAL_QUESTIONS } from "@/lib/constants";
import type { Question } from "@/lib/types";

interface Props {
  question: Question;
  index: number; // 0-based
  selected: number | null;
  gaugeFilled: number;
  onSelect: (i: number) => void;
  onSubmit: () => void;
}

const CIRCLED = ["①", "②", "③", "④"];

/** [4] 퀴즈 진행 — 텍스트 문제 + 4지선다 (HUD 스타일) */
export default function QuizScreen({
  question,
  index,
  selected,
  gaugeFilled,
  onSelect,
  onSubmit,
}: Props) {
  return (
    <div className="relative mx-auto flex h-dvh w-full max-w-md flex-col bg-background">
      <div className="hud-vignette pointer-events-none absolute inset-0" />

      {/* 상단 고정 — MISSION 텍스트(중앙) + 위생게이지 박스 */}
      <div className="relative z-10 shrink-0 px-5 pt-3">
        <p className="text-center font-mono text-sm font-bold tracking-widest text-neon">
          MISSION {String(index + 1).padStart(2, "0")} / {TOTAL_QUESTIONS}
        </p>
        <div className="glass mt-3 rounded-2xl px-4 py-3">
          <HygieneGauge filled={gaugeFilled} />
        </div>
      </div>

      {/* 중앙 스크롤 — 문제 + 보기 */}
      <div className="relative z-10 min-h-0 flex-1 overflow-y-auto px-5">
        <div key={index} className="animate-fade-up pt-5 pb-4">
          {/* 문제 */}
          <h2 className="whitespace-pre-line px-1 text-lg font-bold leading-8 text-foreground">
            {question.question}
          </h2>

          {/* 보기 */}
          <div className="mt-5 flex flex-col gap-3">
            {question.options.map((opt, i) => {
              const active = selected === i;
              return (
                <button
                  key={i}
                  onClick={() => onSelect(i)}
                  className={`flex items-start gap-3 rounded-2xl border px-4 py-3.5 text-left text-[15px] leading-6 transition ${
                    active
                      ? "neon-border border-neon/60 bg-sage/15 text-foreground"
                      : "border-border bg-surface/70 text-muted hover:border-sage/50"
                  }`}
                >
                  <span
                    className={`text-lg font-bold ${active ? "text-neon" : "text-muted"}`}
                  >
                    {CIRCLED[i]}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 하단 고정 — 제출 */}
      <div className="relative z-10 shrink-0 px-5 pb-3 pt-3">
        <Button onClick={onSubmit} disabled={selected === null}>
          제출하기
        </Button>
      </div>
    </div>
  );
}
