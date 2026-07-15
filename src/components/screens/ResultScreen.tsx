"use client";

import { useState } from "react";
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
      footer={
        <>
          <Button onClick={onDetail}>결과 상세 보기</Button>
          <Button onClick={handleShare} variant="ghost">
            {shared ? "복사됐어요! 📋" : "결과 공유"}
          </Button>
        </>
      }
    >
      <div className="text-center">
        <p className="text-xs font-bold tracking-[0.3em] text-neon">
          MISSION COMPLETE
        </p>

        <div className="mt-3">
          <StarRating filled={attempt.stars} />
        </div>

        <p
          className="mt-3 text-3xl font-black neon-text"
          style={{ color: meta.accent }}
        >
          {meta.label}
        </p>
        <p className="mt-1 font-mono text-5xl font-black text-foreground">
          {attempt.score}
          <span className="text-xl font-bold text-muted"> / 100</span>
        </p>

        <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-muted">
          {meta.comment}
        </p>
      </div>
    </HeroShell>
  );
}
