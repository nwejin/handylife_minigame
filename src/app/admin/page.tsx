"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import ScreenShell from "@/components/ui/ScreenShell";
import { ADMIN_PASSWORD } from "@/lib/constants";
import { loadAdminRecords, resetAllRecords } from "@/lib/ranking";
import type { AdminRecord } from "@/lib/types";

/** 어드민 — 비밀번호 게이트 후 사번 포함 참가자 목록 열람 (내부 이벤트용) */
export default function AdminPage() {
  const [pw, setPw] = useState("");
  const [authed, setAuthed] = useState(false);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [records, setRecords] = useState<AdminRecord[]>([]);

  // 기록 초기화 UI 상태
  const [resetOpen, setResetOpen] = useState(false);
  const [resetPw, setResetPw] = useState("");
  const [resetError, setResetError] = useState(false);
  const [resetting, setResetting] = useState(false);

  async function handleLogin() {
    if (pw !== ADMIN_PASSWORD) {
      setError(true);
      return;
    }
    setError(false);
    setAuthed(true);
    setLoading(true);
    setRecords(await loadAdminRecords());
    setLoading(false);
  }

  async function refresh() {
    setLoading(true);
    setRecords(await loadAdminRecords());
    setLoading(false);
  }

  async function handleReset() {
    if (resetPw !== ADMIN_PASSWORD) {
      setResetError(true);
      return;
    }
    setResetError(false);
    setResetting(true);
    const ok = await resetAllRecords();
    setResetting(false);
    if (!ok) {
      setResetError(true);
      return;
    }
    // 초기화 성공 → 목록 새로고침 + 입력 초기화
    setResetPw("");
    setResetOpen(false);
    await refresh();
  }

  if (!authed) {
    return (
      <ScreenShell
        footer={
          <Button onClick={handleLogin} disabled={pw.length === 0}>
            열람하기
          </Button>
        }
      >
        <div className="flex flex-1 flex-col justify-center animate-fade-up">
          <p className="text-xs font-bold tracking-[0.3em] text-neon">
            ADMIN ONLY
          </p>
          <h2 className="mt-1.5 text-2xl font-black text-foreground">
            운영자 확인
          </h2>
          <p className="mt-2 text-sm text-muted">
            사번 열람을 위해 비밀번호를 입력해 주세요.
          </p>

          <div className="mt-6">
            <input
              type="password"
              value={pw}
              onChange={(e) => {
                setPw(e.target.value);
                if (error) setError(false);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleLogin();
              }}
              placeholder="비밀번호"
              autoFocus
              className="w-full rounded-xl border border-border bg-surface/80 px-4 py-4 text-lg text-foreground outline-none transition placeholder:text-muted/60 focus:border-neon focus:shadow-[0_0_18px_rgba(94,234,212,0.3)]"
            />
            <p className="mt-2 min-h-4.5 text-xs text-dirty">
              {error ? "비밀번호가 올바르지 않아요." : ""}
            </p>
          </div>
        </div>
      </ScreenShell>
    );
  }

  return (
    <>
      <div className="relative mx-auto flex h-dvh w-full max-w-md flex-col bg-background">
        <div className="hud-vignette pointer-events-none absolute inset-0" />

        {/* 헤더 (고정) */}
        <div className="relative z-10 shrink-0 px-5 pb-3 pt-6">
          <p className="text-xs font-bold tracking-[0.3em] text-neon">
            ADMIN · 참가자 명단
          </p>
          <h2 className="mt-1.5 text-2xl font-black text-foreground">
            사번 열람
          </h2>
          <p className="mt-1 text-sm text-muted">
            전체{" "}
            <span className="font-mono font-bold text-sage-soft">
              {records.length}
            </span>
            명 · 점수순
          </p>
        </div>

        {/* 리스트 (안쪽 스크롤) */}
        <div className="relative z-10 min-h-0 flex-1 overflow-y-auto px-5">
          <div className="flex flex-col gap-2 pb-4 pt-1">
            {records.map((r, i) => (
              <div
                key={r.id}
                className="glass flex items-center gap-3 rounded-2xl px-4 py-3"
              >
                <span className="w-6 text-center font-mono text-lg font-black text-muted">
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-bold text-foreground">
                    {r.nickname}
                  </p>
                  <p className="font-mono text-xs text-neon">
                    사번 {r.employeeId || "—"}
                  </p>
                </div>
                <span className="font-mono text-lg font-black text-foreground">
                  {r.score}
                  <span className="text-xs font-medium text-muted">점</span>
                </span>
              </div>
            ))}

            {!loading && records.length === 0 && (
              <p className="py-10 text-center text-sm text-muted">
                참가자가 없어요.
              </p>
            )}
          </div>
        </div>

        {/* 하단 고정 버튼 */}
        <div className="relative z-10 flex shrink-0 gap-2 px-5 pb-6 pt-3">
          <Button
            onClick={refresh}
            variant="ghost"
            disabled={loading}
            className="flex-1"
          >
            {loading ? "불러오는 중…" : "새로고침"}
          </Button>
          <Button
            onClick={() => setResetOpen(true)}
            variant="ghost"
            className="flex-1 border-dirty/60! bg-dirty/10! text-dirty!"
          >
            기록 초기화
          </Button>
        </div>
      </div>

      {/* 초기화 확인 모달 */}
      {resetOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-5">
          <div className="w-full max-w-sm rounded-2xl border border-dirty/40 bg-surface p-5 shadow-2xl">
            <p className="text-xs font-black tracking-[0.2em] text-dirty">
              DANGER ZONE
            </p>
            <h3 className="mt-1 text-lg font-black text-foreground">
              기록 초기화
            </h3>
            <p className="mt-1 text-sm text-muted">
              모든 참가 기록을 삭제해요. 되돌릴 수 없어요.
            </p>

            <input
              type="password"
              value={resetPw}
              onChange={(e) => {
                setResetPw(e.target.value);
                if (resetError) setResetError(false);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleReset();
              }}
              placeholder="비밀번호 다시 입력"
              autoFocus
              className="mt-3 w-full rounded-xl border border-border bg-surface/80 px-4 py-3 text-foreground outline-none transition placeholder:text-muted/60 focus:border-dirty"
            />
            {resetError && (
              <p className="mt-2 text-xs text-dirty">
                비밀번호가 올바르지 않거나 초기화에 실패했어요.
              </p>
            )}
            <div className="mt-4 flex gap-2">
              <button
                onClick={() => {
                  setResetOpen(false);
                  setResetPw("");
                  setResetError(false);
                }}
                disabled={resetting}
                className="flex-1 rounded-xl border border-border bg-white/5 px-4 py-3 text-sm font-bold text-foreground transition active:scale-[0.98]"
              >
                취소
              </button>
              <button
                onClick={handleReset}
                disabled={resetting || resetPw.length === 0}
                className="flex-1 rounded-xl bg-dirty px-4 py-3 text-sm font-bold text-white transition active:scale-[0.98] disabled:opacity-40"
              >
                {resetting ? "초기화 중…" : "정말 초기화"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
