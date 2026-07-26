import { ArrowLeft } from "lucide-react";
import Button from "@/components/ui/Button";
import { QUESTIONS } from "@/data/questions";
import { TOTAL_QUESTIONS } from "@/lib/constants";
import type { Attempt } from "@/lib/types";

interface Props {
  attempt: Attempt;
  onRanking: () => void;
  onBack?: () => void;
}

const CIRCLED = ["①", "②", "③", "④"];

/** [7] 상세 결과 — 문항별 O/X, 정답률, 틀린 문제 해설 */
export default function DetailScreen({ attempt, onRanking, onBack }: Props) {
  const correctCount = attempt.correct.filter(Boolean).length;
  const wrong = QUESTIONS.filter((_, i) => !attempt.correct[i]);

  return (
    <div className="relative mx-auto flex h-dvh w-full max-w-md flex-col bg-background">
      <div className="hud-vignette pointer-events-none absolute inset-0" />

      {/* 상단 고정 — 헤더 + 문항별 O/X */}
      <div className="relative z-10 shrink-0 px-5 pt-6">
        <p className="text-xs font-bold tracking-[0.3em] text-neon">
          MISSION REPORT
        </p>
        <h2 className="mt-1.5 text-2xl font-black text-foreground">상세 결과</h2>
        <p className="mt-1 text-sm text-muted">
          정답률{" "}
          <span className="font-mono font-bold text-sage-soft">
            {correctCount} / {TOTAL_QUESTIONS}
          </span>
        </p>

        {/* 문항별 O/X */}
        <div className="mt-4 grid grid-cols-5 gap-2">
          {attempt.correct.map((ok, i) => (
            <div
              key={i}
              className={`flex flex-col items-center rounded-xl border py-2 ${
                ok
                  ? "border-sage/50 bg-sage/10 shadow-[0_0_12px_rgba(59,166,118,0.25)]"
                  : "border-dirty/40 bg-dirty/10"
              }`}
            >
              <span className="text-xs text-muted">{i + 1}</span>
              <span
                className={`text-lg font-black ${ok ? "text-sage-soft" : "text-dirty"}`}
              >
                {ok ? "O" : "X"}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 중앙 스크롤 — 틀린 문제 다시 보기 */}
      <div className="relative z-10 min-h-0 flex-1 overflow-y-auto px-5">
        <div className="pb-4 pt-6">
          {wrong.length > 0 ? (
            <>
              <h3 className="text-sm font-bold text-foreground">
                틀린 문제 다시 보기
              </h3>
              <div className="mt-3 flex flex-col gap-3">
                {wrong.map((q) => (
                  <div key={q.id} className="glass rounded-2xl p-4">
                    <p className="text-xs font-bold text-dirty">
                      Q{q.id}. {q.topic}
                    </p>
                    <p className="mt-2 text-sm">
                      <span className="text-muted">정답: </span>
                      <span className="font-bold text-sage-soft">
                        {CIRCLED[q.answerIndex]} {q.options[q.answerIndex]}
                      </span>
                    </p>
                    <p className="mt-2 whitespace-pre-line text-[13px] leading-6 text-muted">
                      💡 {q.explanation}
                    </p>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="glass rounded-2xl p-4 text-center text-sm text-sage-soft">
              🏆 전 문항 정답! 완벽한 손위생 지식이에요.
            </div>
          )}
        </div>
      </div>

      {/* 하단 고정 — 뒤로 + 랭킹 확인 */}
      <div className="relative z-10 flex shrink-0 gap-2 px-5 pb-3 pt-3">
        {onBack && (
          <button
            onClick={onBack}
            aria-label="뒤로"
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-foreground backdrop-blur-sm transition hover:bg-white/10 active:scale-95"
          >
            <ArrowLeft size={20} strokeWidth={2.4} />
          </button>
        )}
        <Button onClick={onRanking} className="flex-1">
          랭킹 확인
        </Button>
      </div>
    </div>
  );
}
