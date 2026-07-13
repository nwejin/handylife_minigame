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

/** [4] 퀴즈 진행 — 텍스트 문제 + 4지선다 (캐릭터/이미지 없음) */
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
        {/* 상단: 진행 + 게이지 */}
        <div className="mb-5">
          <p className="mb-2 text-xs font-bold tracking-widest text-sage-soft">
            MISSION {index + 1} / {TOTAL_QUESTIONS}
          </p>
          <HygieneGauge filled={gaugeFilled} />
        </div>

        {/* 문제 */}
        <h2 className="text-lg font-bold leading-8 text-foreground">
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
                    ? "border-sage bg-sage/15 text-foreground"
                    : "border-border bg-surface text-muted hover:border-sage/50"
                }`}
              >
                <span
                  className={`text-lg font-bold ${active ? "text-sage-soft" : "text-muted"}`}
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
