import Image from "next/image";
import Button from "@/components/ui/Button";
import ScreenShell from "@/components/ui/ScreenShell";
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

/** [5] 정답 / 오답 피드백 */
export default function FeedbackScreen({
  question,
  chosen,
  isCorrect,
  gaugeFilled,
  isLast,
  onNext,
}: Props) {
  return (
    <ScreenShell
      footer={
        <Button onClick={onNext} variant={isCorrect ? "primary" : "ghost"}>
          {isLast ? "결과 보기" : "다음 문제"}
        </Button>
      }
    >
      <div className="flex flex-1 flex-col animate-fade-up">
        {/* 핸디 이미지 + 판정 */}
        <div className="flex flex-col items-center text-center">
          <div className="relative aspect-[9/12] w-40 overflow-hidden rounded-3xl border border-border shadow-xl animate-pop">
            <Image
              src={isCorrect ? IMG.correct : IMG.dirty}
              alt={isCorrect ? "정답 - 깨끗한 손" : "오답 - 더러운 손"}
              fill
              sizes="160px"
              className="object-cover"
            />
          </div>
          <h2
            className={`mt-4 text-2xl font-black ${isCorrect ? "text-sage-soft" : "text-dirty"}`}
          >
            {isCorrect ? "정답입니다! 🎉" : "아쉬워요 😢"}
          </h2>
        </div>

        {/* 게이지 */}
        <div className="mt-5">
          <HygieneGauge filled={gaugeFilled} />
        </div>

        {/* 정답 표시 (오답 시 강조) */}
        <div className="mt-5 rounded-2xl border border-border bg-surface p-4">
          {!isCorrect && (
            <p className="mb-2 text-sm">
              <span className="text-muted">내 선택: </span>
              <span className="text-dirty">
                {CIRCLED[chosen]} {question.options[chosen]}
              </span>
            </p>
          )}
          <p className="text-sm">
            <span className="text-muted">정답: </span>
            <span className="font-bold text-sage-soft">
              {CIRCLED[question.answerIndex]}{" "}
              {question.options[question.answerIndex]}
            </span>
          </p>
          <p className="mt-3 border-t border-border pt-3 text-[13px] leading-6 text-muted">
            💡 {question.explanation}
          </p>
        </div>
      </div>
    </ScreenShell>
  );
}
