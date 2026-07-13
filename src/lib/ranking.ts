import type { Attempt, RankRecord } from "@/lib/types";

/**
 * 랭킹 저장소 — 현재는 localStorage 기반 임시 구현.
 * TODO: 기획서 §9대로 백엔드(Supabase 등)로 교체.
 * 정렬 규칙: score DESC, createdAt ASC (동점 시 먼저 푼 사람 우선).
 */
const KEY = "handy_ranking";

export function loadRanking(): RankRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    const list: RankRecord[] = raw ? JSON.parse(raw) : [];
    return sortRanking(list);
  } catch {
    return [];
  }
}

export function addAttempt(attempt: Attempt): RankRecord[] {
  const record: RankRecord = {
    id:
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `${attempt.playedAt}-${attempt.nickname}`,
    nickname: attempt.nickname,
    score: attempt.score,
    stars: attempt.stars,
    grade: attempt.grade,
    createdAt: attempt.playedAt,
  };
  const next = sortRanking([...loadRanking(), record]);
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* 저장 실패는 무시 (랭킹은 부가 기능) */
  }
  return next;
}

function sortRanking(list: RankRecord[]): RankRecord[] {
  return [...list].sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.createdAt.localeCompare(b.createdAt);
  });
}

/** 특정 레코드의 순위(1-based). 없으면 -1 */
export function rankOf(list: RankRecord[], id: string): number {
  const idx = list.findIndex((r) => r.id === id);
  return idx === -1 ? -1 : idx + 1;
}
