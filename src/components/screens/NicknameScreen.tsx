"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import ScreenShell from "@/components/ui/ScreenShell";
import { NICKNAME_MAX, NICKNAME_MIN } from "@/lib/constants";
import { isNicknameTaken } from "@/lib/ranking";

interface Props {
  value: string;
  onChange: (v: string) => void;
  onNext: () => void;
  onBack?: () => void;
}

/** [2] 참가자 정보 입력 (닉네임) */
export default function NicknameScreen({
  value,
  onChange,
  onNext,
  onBack,
}: Props) {
  const [agreed, setAgreed] = useState(false);
  const [checking, setChecking] = useState(false);
  const [taken, setTaken] = useState(false);
  const trimmed = value.trim();
  const validLength =
    trimmed.length >= NICKNAME_MIN && trimmed.length <= NICKNAME_MAX;
  const canProceed = validLength && agreed && !checking;

  async function handleNext() {
    if (!canProceed) return;
    setChecking(true);
    const dup = await isNicknameTaken(trimmed);
    setChecking(false);
    if (dup) {
      setTaken(true);
      return;
    }
    onNext();
  }

  return (
    <ScreenShell
      footer={
        <>
          <Button onClick={handleNext} disabled={!canProceed}>
            {checking ? "확인 중…" : "다음"}
          </Button>
          {onBack && (
            <Button onClick={onBack} variant="ghost">
              뒤로
            </Button>
          )}
        </>
      }
    >
      <div className="flex flex-1 flex-col justify-center animate-fade-up">
        <p className="text-xs font-bold tracking-[0.3em] text-neon">
          PLAYER SETUP
        </p>
        <h2 className="mt-1.5 text-2xl font-black text-foreground">
          닉네임을 입력해요
        </h2>
        <p className="mt-2 text-sm text-muted">
          랭킹에 표시될 이름이에요. ({NICKNAME_MIN}~{NICKNAME_MAX}자)
        </p>

        <div className="glass mt-6 rounded-2xl p-4">
          <input
            type="text"
            value={value}
            onChange={(e) => {
              onChange(e.target.value.slice(0, NICKNAME_MAX));
              if (taken) setTaken(false);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleNext();
            }}
            placeholder="예) 깨끗한핸디"
            maxLength={NICKNAME_MAX}
            autoFocus
            className="w-full rounded-xl border border-border bg-surface/80 px-4 py-4 text-lg text-foreground outline-none transition placeholder:text-muted/60 focus:border-neon focus:shadow-[0_0_18px_rgba(94,234,212,0.3)]"
          />
          {!validLength && trimmed.length > 0 && (
            <p className="mt-2 text-xs text-dirty">
              {NICKNAME_MIN}~{NICKNAME_MAX}자로 입력해 주세요.
            </p>
          )}
          {taken && (
            <p className="mt-2 text-xs text-dirty">
              이미 사용 중인 닉네임이에요. 다른 이름을 입력해 주세요.
            </p>
          )}

          <label className="mt-4 flex cursor-pointer items-start gap-3 text-sm text-muted">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-0.5 h-5 w-5 shrink-0 accent-sage"
            />
            <span>
              이벤트 운영·시상 목적의 개인정보(닉네임·점수) 수집에 동의합니다.
            </span>
          </label>
        </div>
      </div>
    </ScreenShell>
  );
}
