"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import ScreenShell from "@/components/ui/ScreenShell";
import { NICKNAME_MAX, NICKNAME_MIN } from "@/lib/constants";

interface Props {
  value: string;
  onChange: (v: string) => void;
  onNext: () => void;
}

/** [2] 참가자 정보 입력 (닉네임) */
export default function NicknameScreen({ value, onChange, onNext }: Props) {
  const [agreed, setAgreed] = useState(false);
  const trimmed = value.trim();
  const validLength =
    trimmed.length >= NICKNAME_MIN && trimmed.length <= NICKNAME_MAX;
  const canProceed = validLength && agreed;

  return (
    <ScreenShell
      footer={
        <Button onClick={onNext} disabled={!canProceed}>
          다음
        </Button>
      }
    >
      <div className="flex flex-1 flex-col justify-center animate-fade-up">
        <h2 className="text-2xl font-black text-foreground">닉네임을 입력해요</h2>
        <p className="mt-2 text-sm text-muted">
          랭킹에 표시될 이름이에요. ({NICKNAME_MIN}~{NICKNAME_MAX}자)
        </p>

        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value.slice(0, NICKNAME_MAX))}
          onKeyDown={(e) => {
            if (e.key === "Enter" && canProceed) onNext();
          }}
          placeholder="예) 깨끗한핸디"
          maxLength={NICKNAME_MAX}
          autoFocus
          className="mt-6 w-full rounded-2xl border border-border bg-surface px-4 py-4 text-lg text-foreground outline-none placeholder:text-muted/60 focus:border-sage"
        />
        {!validLength && trimmed.length > 0 && (
          <p className="mt-2 text-xs text-dirty">
            {NICKNAME_MIN}~{NICKNAME_MAX}자로 입력해 주세요.
          </p>
        )}

        <label className="mt-6 flex cursor-pointer items-start gap-3 text-sm text-muted">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--sage)]"
          />
          <span>
            이벤트 운영·시상 목적의 개인정보(닉네임·점수) 수집에 동의합니다.
          </span>
        </label>
      </div>
    </ScreenShell>
  );
}
