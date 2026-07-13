import type { Grade } from "@/lib/types";

/**
 * 채점·별점·등급 로직 (기획서 §6).
 * 입력: 맞힌 개수 correct (0~10)
 */

/** 점수 = 맞힌 개수 ÷ 10 × 100 (문항당 10점) */
export function calcScore(correct: number): number {
  return correct * 10;
}

/** 별점 (0~5) — §6 표 기준 */
export function calcStars(correct: number): number {
  if (correct >= 9) return 5;
  if (correct >= 7) return 4;
  if (correct >= 5) return 3;
  if (correct >= 3) return 2;
  if (correct >= 1) return 1;
  return 0;
}

/** 등급 — §6 표 기준 */
export function calcGrade(correct: number): Grade {
  if (correct >= 9) return "GOLD";
  if (correct >= 5) return "GOOD";
  return "DIRTY";
}

/** 위생 게이지 = 맞힌 개수 / 10칸 (진행 중에는 현재까지 맞힌 수) */
export function gaugeStage(filled: number): "dirty" | "mid" | "clean" {
  if (filled >= 8) return "clean";
  if (filled >= 4) return "mid";
  return "dirty";
}
