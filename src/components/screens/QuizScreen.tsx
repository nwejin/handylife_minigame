"use client";

import Button from "@/components/ui/Button";
import ScreenShell from "@/components/ui/ScreenShell";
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
    <ScreenShell
      footer={
        <Button onClick={onSubmit} disabled={selected === null}>
          제출하기
        </Button>
      }
    >
      <div className="animate-fade-up">
        {/* 상단 HUD 바 */}
        <div className="glass mb-5 rounded-2xl px-4 py-3">
          <div className="mb-2 flex items-center justify-between">
            <p className="font-mono text-xs font-bold tracking-widest text-neon">
              MISSION {String(index + 1).padStart(2, "0")} / {TOTAL_QUESTIONS}
            </p>
          </div>
          <HygieneGauge filled={gaugeFilled} showLabel={false} />
        </div>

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
    </ScreenShell>
  );
}
