interface Props {
  /** 채워진 별 개수 (0~5) */
  filled: number;
  size?: number;
}

/** 별점 표시 (★ 5개 중 filled개). 색 외 텍스트도 함께 제공(접근성). */
export default function StarRating({ filled, size = 28 }: Props) {
  return (
    <div
      className="flex items-center justify-center gap-1"
      role="img"
      aria-label={`별점 5개 중 ${filled}개`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          style={{ fontSize: size }}
          className={i < filled ? "text-gold" : "text-border"}
        >
          ★
        </span>
      ))}
    </div>
  );
}
