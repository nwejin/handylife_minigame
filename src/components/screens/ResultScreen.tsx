"use client";

import { useState } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import ScreenShell from "@/components/ui/ScreenShell";
import StarRating from "@/components/ui/StarRating";
import { GRADE_META } from "@/lib/constants";
import type { Attempt } from "@/lib/types";

interface Props {
  attempt: Attempt;
  onDetail: () => void;
}

/** [6] 결과 화면 (점수 / 별점 / 등급) */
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
    <ScreenShell
      footer={
        <>
          <Button onClick={handleShare} variant="ghost">
            {shared ? "복사됐어요! 📋" : "결과 공유"}
          </Button>
          <Button onClick={onDetail}>확인</Button>
        </>
      }
    >
      <div className="flex flex-1 flex-col items-center justify-center text-center animate-fade-up">
        <p className="text-sm font-bold tracking-widest text-sage-soft">
          MISSION COMPLETE!
        </p>

        <div
          className="relative my-5 aspect-[9/12] w-52 overflow-hidden rounded-3xl border-2 shadow-2xl animate-pop"
          style={{ borderColor: meta.accent }}
        >
          <Image
            src={meta.image}
            alt={meta.label}
            fill
            sizes="208px"
            className="object-cover"
            priority
          />
        </div>

        <StarRating filled={attempt.stars} />

        <p
          className="mt-4 text-3xl font-black"
          style={{ color: meta.accent }}
        >
          {meta.label}
        </p>
        <p className="mt-1 text-5xl font-black text-foreground">
          {attempt.score}
          <span className="text-xl font-bold text-muted"> / 100</span>
        </p>

        <p className="mt-4 max-w-xs text-sm leading-6 text-muted">
          {meta.comment}
        </p>
      </div>
    </ScreenShell>
  );
}
