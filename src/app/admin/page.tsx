"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import ScreenShell from "@/components/ui/ScreenShell";
import { ADMIN_PASSWORD } from "@/lib/constants";
import { loadAdminRecords } from "@/lib/ranking";
import type { AdminRecord } from "@/lib/types";

/** 어드민 — 비밀번호 게이트 후 사번 포함 참가자 목록 열람 (내부 이벤트용) */
export default function AdminPage() {
  const [pw, setPw] = useState("");
  const [authed, setAuthed] = useState(false);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [records, setRecords] = useState<AdminRecord[]>([]);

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

          <div className="glass mt-6 rounded-2xl p-4">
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
            {error && (
              <p className="mt-2 text-xs text-dirty">
                비밀번호가 올바르지 않아요.
              </p>
            )}
          </div>
        </div>
      </ScreenShell>
    );
  }

  return (
    <ScreenShell
      footer={
        <Button onClick={refresh} variant="ghost" disabled={loading}>
          {loading ? "불러오는 중…" : "새로고침"}
        </Button>
      }
    >
      <div className="animate-fade-up">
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

        <div className="mt-5 flex flex-col gap-2">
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
    </ScreenShell>
  );
}
