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
      topBar={
        <div className="glass rounded-2xl px-4 py-3">
          <HygieneGauge filled={gaugeFilled} />
        </div>
      }
      footer={
        <Button onClick={onNext} variant={isCorrect ? "primary" : "ghost"}>
          {isLast ? "결과 보기" : "다음 문제"}
        </Button>
      }
    >
      <h2 className="text-2xl font-black" style={{ color: headingColor }}>
        {isCorrect ? "정답입니다! 🎉" : "아쉬워요 😢"}
      </h2>

      <div className="mt-4 space-y-2.5 border-t border-white/10 pt-4">
        {!isCorrect && (
          <div className="text-[15px] leading-6">
            <span className="text-muted">내 선택 · </span>
            <span className="font-bold text-dirty">
              {CIRCLED[chosen]} {question.options[chosen]}
            </span>
          </div>
        )}
        <div className="text-[15px] leading-6">
          <span className="text-muted">정답 · </span>
          <span className="font-bold text-sage-soft">
            {CIRCLED[question.answerIndex]}{" "}
            {question.options[question.answerIndex]}
          </span>
        </div>
        <div className="whitespace-pre-line rounded-xl bg-white/5 p-3.5 text-[15px] leading-7 text-foreground/90">
          💡 {question.explanation}
        </div>
      </div>
    </HeroShell>
  );
}
