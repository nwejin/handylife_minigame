import Button from "@/components/ui/Button";
import HeroShell from "@/components/ui/HeroShell";
import HygieneGauge from "@/components/ui/HygieneGauge";
import { IMG } from "@/lib/constants";
import type { Question } from "@/lib/types";

interface Props {
  question: Question;
  chosen: number;
  isCorrect: boolean;
  gaugeFilled: number;
  isLast: boolean;
  onNext: () => void;
}

const CIRCLED = ["①", "②", "③", "④"];

/** [5] 정답 / 오답 피드백 — 판정 핸디를 배경으로 크게 */
export default function FeedbackScreen({
  question,
  chosen,
  isCorrect,
  gaugeFilled,
  isLast,
  onNext,
}: Props) {
  const headingColor = isCorrect ? "#4fc08d" : "#e07a63";

  return (
    <HeroShell
      image={isCorrect ? IMG.correct : IMG.dirty}
      imageAlt={isCorrect ? "정답 - 깨끗한 손" : "오답 - 더러운 손"}
      noBorder
      tightTop
      tightBottom
      topBar={
        <div className="glass rounded-2xl px-4 py-3">
          <HygieneGauge filled={gaugeFilled} />
        </div>
      }
      footer={
        <Button onClick={onNext}>
          {isLast ? "결과 보기" : "다음 문제"}
        </Button>
      }
    >
      <h2
        className="text-center text-2xl font-black"
        style={{ color: headingColor }}
      >
        {isCorrect ? "정답입니다! 🎉" : "아쉬워요 😢"}
      </h2>

      {/* 내 선택 / 정답 — 라벨 위, 값 아래 (가운데) */}
      <div className="mt-4 space-y-3 border-t border-white/10 pt-4 text-center">
        {!isCorrect && (
          <div>
            <p className="text-xs font-bold text-muted">내 선택</p>
            <p className="mt-1 text-[15px] font-bold text-dirty">
              {CIRCLED[chosen]} {question.options[chosen]}
            </p>
          </div>
        )}
        <div>
          <p className="text-xs font-bold text-muted">정답</p>
          <p className="mt-1 text-[15px] font-bold text-sage-soft">
            {CIRCLED[question.answerIndex]}{" "}
            {question.options[question.answerIndex]}
          </p>
        </div>
      </div>

      {/* 설명 — 박스 없이 */}
      <div className="mt-4 border-t border-white/10 pt-4">
        <p className="whitespace-pre-line text-[15px] leading-7 text-foreground/90">
          💡 {question.explanation}
        </p>
      </div>
    </HeroShell>
  );
}
