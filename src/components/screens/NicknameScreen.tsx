"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import ScreenShell from "@/components/ui/ScreenShell";
import {
  EMPLOYEE_ID_MAX,
  EMPLOYEE_ID_MIN,
  NICKNAME_MAX,
  NICKNAME_MIN,
} from "@/lib/constants";
import { isEmployeeIdTaken, isNicknameTaken } from "@/lib/ranking";

interface Props {
  value: string;
  employeeId: string;
  onChange: (v: string) => void;
  onEmployeeIdChange: (v: string) => void;
  onNext: () => void;
  onBack?: () => void;
}

/** [2] 참가자 정보 입력 (닉네임 + 사번) */
export default function NicknameScreen({
  value,
  employeeId,
  onChange,
  onEmployeeIdChange,
  onNext,
  onBack,
}: Props) {
  const [checking, setChecking] = useState(false);
  const [taken, setTaken] = useState(false);
  const [empTaken, setEmpTaken] = useState(false);

  const trimmed = value.trim();
  const validLength =
    trimmed.length >= NICKNAME_MIN && trimmed.length <= NICKNAME_MAX;

  const empTrimmed = employeeId.trim();
  const validEmployeeId =
    empTrimmed.length >= EMPLOYEE_ID_MIN &&
    empTrimmed.length <= EMPLOYEE_ID_MAX;

  const canProceed = validLength && validEmployeeId && !checking;

  async function handleNext() {
    if (!canProceed) return;
    setChecking(true);
    const [nickDup, empDup] = await Promise.all([
      isNicknameTaken(trimmed),
      isEmployeeIdTaken(empTrimmed),
    ]);
    setChecking(false);
    if (empDup) {
      setEmpTaken(true);
      return;
    }
    if (nickDup) {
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
          닉네임과 사번을 입력해요
        </h2>
        <p className="mt-2 text-sm text-muted">
          닉네임은 랭킹에 표시돼요. 사번은 운영자만 확인해요.
        </p>

        <div className="glass mt-6 rounded-2xl p-4">
          {/* 닉네임 */}
          <label className="mb-1.5 block text-xs font-bold text-muted">
            닉네임 ({NICKNAME_MIN}~{NICKNAME_MAX}자)
          </label>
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
              닉네임은 {NICKNAME_MIN}~{NICKNAME_MAX}자로 입력해 주세요.
            </p>
          )}
          {taken && (
            <p className="mt-2 text-xs text-dirty">
              이미 사용 중인 닉네임이에요. 다른 이름을 입력해 주세요.
            </p>
          )}

          {/* 사번 */}
          <label className="mb-1.5 mt-4 block text-xs font-bold text-muted">
            사번
          </label>
          <input
            type="text"
            inputMode="numeric"
            value={employeeId}
            onChange={(e) => {
              onEmployeeIdChange(e.target.value.slice(0, EMPLOYEE_ID_MAX));
              if (empTaken) setEmpTaken(false);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleNext();
            }}
            placeholder="예) 20250725"
            maxLength={EMPLOYEE_ID_MAX}
            className="w-full rounded-xl border border-border bg-surface/80 px-4 py-4 text-lg text-foreground outline-none transition placeholder:text-muted/60 focus:border-neon focus:shadow-[0_0_18px_rgba(94,234,212,0.3)]"
          />
          {!validEmployeeId && empTrimmed.length > 0 && (
            <p className="mt-2 text-xs text-dirty">
              사번을 확인해 주세요.
            </p>
          )}
          {empTaken && (
            <p className="mt-2 text-xs text-dirty">
              이미 참여한 사번이에요. (1인 1회만 참여 가능)
            </p>
          )}
          <p className="mt-3 text-[11px] leading-5 text-muted/70">
            사번은 이벤트 당첨자 확인 용도로만 수집되며 랭킹에는 표시되지 않아요.
          </p>
        </div>
      </div>
    </ScreenShell>
  );
}
