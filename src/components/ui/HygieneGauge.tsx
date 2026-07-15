import { TOTAL_QUESTIONS } from "@/lib/constants";

interface Props {
  /** 채워진 칸 수 (맞힌 개수, 0~10) */
  filled: number;
  /** 상단 라벨 표시 여부 */
  showLabel?: boolean;
}

/** 위생 게이지 — 총 10칸, 정답 1개당 1칸 회복 (기획서 §2). */
export default function HygieneGauge({ filled, showLabel = true }: Props) {
  return (
    <div className="w-full">
      {showLabel && (
        <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-muted">
          <span>🧼 위생 게이지</span>
          <span>
            <span className="text-sage-soft font-bold">{filled}</span> /{" "}
            {TOTAL_QUESTIONS}
          </span>
        </div>
      )}
      <div className="flex gap-1">
        {Array.from({ length: TOTAL_QUESTIONS }).map((_, i) => (
          <div
            key={i}
            className={`h-2.5 flex-1 rounded-full transition-all duration-500 ${
              i < filled
                ? "bg-sage shadow-[0_0_10px_rgba(79,192,141,0.7)]"
                : "bg-border"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
