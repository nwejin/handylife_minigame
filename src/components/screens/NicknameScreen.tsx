'use client';

import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import Button from '@/components/ui/Button';
import ScreenShell from '@/components/ui/ScreenShell';
import { EMPLOYEE_ID_LENGTH, NICKNAME_MAX, NICKNAME_MIN } from '@/lib/constants';
import { isEmployeeIdTaken, isNicknameTaken } from '@/lib/ranking';

interface Props {
  value: string;
  employeeId: string;
  onChange: (v: string) => void;
  onEmployeeIdChange: (v: string) => void;
  onNext: () => void;
  onBack?: () => void;
}

/** [2] 참가자 정보 입력 (닉네임 + 사번) */
export default function NicknameScreen({ value, employeeId, onChange, onEmployeeIdChange, onNext, onBack }: Props) {
  const [checking, setChecking] = useState(false);
  const [taken, setTaken] = useState(false);
  const [empTaken, setEmpTaken] = useState(false);

  const trimmed = value.trim();
  const validLength = trimmed.length >= NICKNAME_MIN && trimmed.length <= NICKNAME_MAX;

  const empTrimmed = employeeId.trim();
  const validEmployeeId = new RegExp(`^\\d{${EMPLOYEE_ID_LENGTH}}$`).test(empTrimmed);

  const canProceed = validLength && validEmployeeId && !checking;

  // 버튼 위에 한 줄로 모아 보여줄 에러 메시지
  const errorMsg =
    !validLength && trimmed.length > 0
      ? `닉네임은 ${NICKNAME_MIN}~${NICKNAME_MAX}자로 입력해 주세요.`
      : taken
        ? "이미 사용 중인 닉네임이에요."
        : !validEmployeeId && empTrimmed.length > 0
          ? `사번은 숫자 ${EMPLOYEE_ID_LENGTH}자리로 입력해 주세요.`
          : empTaken
            ? "이미 참여한 사번이에요. (1인 1회)"
            : "";

  async function handleNext() {
    if (!canProceed) return;
    setChecking(true);
    const [nickDup, empDup] = await Promise.all([isNicknameTaken(trimmed), isEmployeeIdTaken(empTrimmed)]);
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
          {/* 에러 문구 — 버튼 위 고정 */}
          <p className="min-h-4.5 text-center text-xs text-dirty">{errorMsg}</p>
          <div className="flex gap-2">
            {onBack && (
              <button
                onClick={onBack}
                aria-label="뒤로"
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-foreground backdrop-blur-sm transition hover:bg-white/10 active:scale-95"
              >
                <ArrowLeft size={20} strokeWidth={2.4} />
              </button>
            )}
            <Button
              onClick={handleNext}
              disabled={!canProceed}
              className="flex-1"
            >
              {checking ? "확인 중…" : "다음"}
            </Button>
          </div>
        </>
      }
    >
      <div className="flex flex-1 flex-col justify-center animate-fade-up">
        <p className="text-xs font-bold tracking-[0.3em] text-neon">PLAYER SETUP</p>
        <h2 className="mt-1.5 text-2xl font-black text-foreground">닉네임과 사번을 입력해요</h2>
        <p className="mt-2 text-sm text-muted">닉네임은 랭킹에 표시돼요. 사번은 운영자만 확인해요.</p>

        <div className="mt-8 space-y-6">
          {/* 닉네임 */}
          <div>
            <label className="mb-2 block text-center text-sm font-bold text-muted">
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
                if (e.key === 'Enter') handleNext();
              }}
              placeholder="예) 깨끗한핸디"
              maxLength={NICKNAME_MAX}
              autoFocus
              className="w-full rounded-xl border border-border bg-surface/80 px-4 py-4 text-center text-lg text-foreground outline-none transition placeholder:text-muted/60 focus:border-neon focus:shadow-[0_0_18px_rgba(94,234,212,0.3)]"
            />
          </div>

          {/* 사번 */}
          <div>
            <label className="mb-2 block text-center text-sm font-bold text-muted">
              사번 ({EMPLOYEE_ID_LENGTH}자리 숫자)
            </label>
            <input
              type="text"
              inputMode="numeric"
              value={employeeId}
              onChange={(e) => {
                const digits = e.target.value.replace(/\D/g, '').slice(0, EMPLOYEE_ID_LENGTH);
                onEmployeeIdChange(digits);
                if (empTaken) setEmpTaken(false);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleNext();
              }}
              placeholder={'0'.repeat(EMPLOYEE_ID_LENGTH)}
              maxLength={EMPLOYEE_ID_LENGTH}
              className="w-full rounded-xl border border-border bg-surface/80 px-4 py-4 text-center text-lg tracking-[0.3em] text-foreground outline-none transition placeholder:text-muted/60 focus:border-neon focus:shadow-[0_0_18px_rgba(94,234,212,0.3)]"
            />
          </div>

          <p className="text-center text-[11px] leading-5 text-muted/70">
            사번은 이벤트 당첨자 확인 용도로만 수집되며 랭킹에는 표시되지 않아요.
          </p>
        </div>
      </div>
    </ScreenShell>
  );
}
