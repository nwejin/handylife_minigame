"use client";

import { useEffect, useState } from "react";
import { Check, Share2 } from "lucide-react";
import Button from "@/components/ui/Button";
import HeroShell from "@/components/ui/HeroShell";
import StarRating from "@/components/ui/StarRating";
import { GRADE_META } from "@/lib/constants";
import type { Attempt } from "@/lib/types";

interface Props {
  attempt: Attempt;
  onDetail: () => void;
}

/** [6] 결과 화면 (점수 / 별점 / 등급) — 등급 핸디를 배경으로 크게 */
export default function ResultScreen({ attempt, onDetail }: Props) {
  const meta = GRADE_META[attempt.grade];
  const [shared, setShared] = useState(false);

  // 점수 카운트업 (0 → 최종 점수)
  const [displayScore, setDisplayScore] = useState(0);
  useEffect(() => {
    const target = attempt.score;
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce || target === 0) {
      const id = setTimeout(() => setDisplayScore(target), 0);
      return () => clearTimeout(id);
    }
    const duration = 900;
    let startTs: number | undefined;
    let raf = 0;
    const tick = (ts: number) => {
      if (startTs === undefined) startTs = ts;
      const t = Math.min(1, (ts - startTs) / duration);
      const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
      setDisplayScore(Math.round(target * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [attempt.score]);

  async function handleShare() {
    const text = `저는 손위생 미션에서 ${meta.label}(${attempt.score}점)을 받았어요! 당신도 도전해보세요 👐`;
    try {
      if (navigator.share) {
        await navigator.share({ title: "HANDY LIFE 손위생 미션", text });
        return;
      }
      await navigator.clipboard.writeText(text);
      setShared(true);
      setTimeout(() => setShared(false), 2000);
    } catch {
      /* 사용자가 공유를 취소한 경우 등 무시 */
    }
  }

  return (
    <HeroShell
      image={meta.image}
      imageAlt={meta.label}
      accent={meta.accent}
      noBorder
      panelClassName="mb-10"
      topBar={
        <div className="text-center">
          <p className="text-sm font-bold tracking-[0.3em] text-neon">
            MISSION COMPLETE
          </p>
          <p
            className="animate-result-pop mt-3 text-5xl font-black"
            style={{
              color: meta.accent,
              textShadow: `0 0 12px ${meta.accent}8c, 0 0 30px ${meta.accent}40`,
            }}
          >
            {meta.label}
          </p>
        </div>
      }
      footer={
        <div className="flex gap-2">
          <Button onClick={onDetail} className="flex-1">
            결과 상세 보기
          </Button>
          <button
            onClick={handleShare}
            aria-label="결과 공유"
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-foreground backdrop-blur-sm transition hover:bg-white/10 active:scale-95"
          >
            {shared ? (
              <Check size={22} strokeWidth={2.4} className="text-sage-soft" />
            ) : (
              <Share2 size={20} strokeWidth={2.2} />
            )}
          </button>
        </div>
      }
    >
      <div className="text-center">
        <div className="mb-3">
          <StarRating filled={attempt.stars} size={42} />
        </div>
        <p className="font-mono text-6xl font-black tabular-nums text-foreground">
          {displayScore}
          <span className="text-2xl font-bold text-muted"> / 100</span>
        </p>

        <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-muted">
          {meta.comment}
        </p>
      </div>
    </HeroShell>
  );
}
