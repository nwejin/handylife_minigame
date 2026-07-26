import { supabase, isSupabaseReady } from "@/lib/supabase";
import type { Attempt, AdminRecord, RankRecord } from "@/lib/types";

/**
 * 랭킹 저장소 — Supabase(공용) 기반.
 * 테이블: public.rankings (id, nickname, employee_id, score, stars, grade, created_at)
 * 정렬 규칙: score DESC, created_at ASC (동점 시 먼저 푼 사람 우선).
 */

/** DB row → RankRecord 매핑 */
interface RankingRow {
  id: string;
  nickname: string;
  employee_id?: string | null;
  score: number;
  stars: number;
  grade: RankRecord["grade"];
  created_at: string;
}

function toRecord(r: RankingRow): RankRecord {
  return {
    id: r.id,
    nickname: r.nickname,
    score: r.score,
    stars: r.stars,
    grade: r.grade,
    createdAt: r.created_at,
  };
}

/** 상위 랭킹 로드 (최대 100명) */
export async function loadRanking(): Promise<RankRecord[]> {
  if (!isSupabaseReady) return [];
  const { data, error } = await supabase
    .from("rankings")
    .select("id, nickname, score, stars, grade, created_at")
    .order("score", { ascending: false })
    .order("created_at", { ascending: true })
    .limit(100);
  if (error || !data) return [];
  return (data as RankingRow[]).map(toRecord);
}

/** 시도 저장 후 (갱신된 랭킹, 내 레코드 id) 반환 */
export async function addAttempt(
  attempt: Attempt,
): Promise<{ ranking: RankRecord[]; myId: string | null }> {
  if (!isSupabaseReady) return { ranking: [], myId: null };
  const { data, error } = await supabase
    .from("rankings")
    .insert({
      nickname: attempt.nickname,
      employee_id: attempt.employeeId,
      score: attempt.score,
      stars: attempt.stars,
      grade: attempt.grade,
    })
    .select("id")
    .single();

  const myId = error || !data ? null : (data as { id: string }).id;
  const ranking = await loadRanking();
  return { ranking, myId };
}

/** 닉네임이 이미 사용 중인지 확인 (유니크 강제용) */
export async function isNicknameTaken(nickname: string): Promise<boolean> {
  if (!isSupabaseReady) return false;
  const name = nickname.trim();
  if (!name) return false;
  const { data, error } = await supabase
    .from("rankings")
    .select("id")
    .eq("nickname", name)
    .limit(1);
  // 확인 실패 시 진행을 막지 않음 — 최종 INSERT의 unique 제약이 최후 방어선
  if (error) return false;
  return (data?.length ?? 0) > 0;
}

/** 어드민 전용 — 사번 포함 전체 목록 로드 (점수 내림차순) */
export async function loadAdminRecords(): Promise<AdminRecord[]> {
  if (!isSupabaseReady) return [];
  const { data, error } = await supabase
    .from("rankings")
    .select("id, nickname, employee_id, score, stars, grade, created_at")
    .order("score", { ascending: false })
    .order("created_at", { ascending: true });
  if (error || !data) return [];
  return (data as RankingRow[]).map((r) => ({
    ...toRecord(r),
    employeeId: r.employee_id ?? "",
  }));
}

/** 사번이 이미 참여했는지 확인 (1인 1회 강제용) */
export async function isEmployeeIdTaken(employeeId: string): Promise<boolean> {
  if (!isSupabaseReady) return false;
  const emp = employeeId.trim();
  if (!emp) return false;
  const { data, error } = await supabase
    .from("rankings")
    .select("id")
    .eq("employee_id", emp)
    .limit(1);
  // 확인 실패 시 진행을 막지 않음 (best-effort)
  if (error) return false;
  return (data?.length ?? 0) > 0;
}

/** 어드민 전용 — 모든 기록 삭제(초기화). 성공 여부 반환 */
export async function resetAllRecords(): Promise<boolean> {
  if (!isSupabaseReady) return false;
  // Supabase는 필터 없는 delete를 막으므로 전체 매칭 조건을 명시
  const { error } = await supabase
    .from("rankings")
    .delete()
    .not("id", "is", null);
  return !error;
}

/** 특정 레코드의 순위(1-based). 없으면 -1 */
export function rankOf(list: RankRecord[], id: string): number {
  const idx = list.findIndex((r) => r.id === id);
  return idx === -1 ? -1 : idx + 1;
}
