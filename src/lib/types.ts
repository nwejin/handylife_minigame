// 게임 전반에서 사용하는 타입 정의 (기획서 §8 기준)

/** 퀴즈 문항 정의 (정적 데이터) */
export interface Question {
  id: number; // 1~10
  topic: string; // 주제 (정답 요약표용)
  question: string; // 문제 설명
  options: string[]; // 4지선다 (길이 4)
  answerIndex: number; // 정답 인덱스 (0~3)
  explanation: string; // 해설
}

/** 최종 등급 */
export type Grade = "GOLD" | "GOOD" | "DIRTY";

/** 참가자 1회 플레이 결과 */
export interface Attempt {
  nickname: string;
  employeeId: string; // 사번 (어드민에서만 열람)
  answers: number[]; // 문항별 선택 인덱스
  correct: boolean[]; // 문항별 정오
  score: number; // 0~100
  stars: number; // 0~5
  grade: Grade;
  playedAt: string; // ISO
}

/** 랭킹 표시용 레코드 (사번 미포함 — 공개 노출 금지) */
export interface RankRecord {
  id: string;
  nickname: string;
  score: number;
  stars: number;
  grade: Grade;
  createdAt: string; // ISO
}

/** 어드민 전용 레코드 (사번 포함) */
export interface AdminRecord extends RankRecord {
  employeeId: string;
}

/** 화면 단계 (기획서 §3 흐름) */
export type Phase =
  | "start" // [1] 시작
  | "nickname" // [2] 닉네임 입력
  | "story" // [3] 스토리 소개
  | "quiz" // [4] 퀴즈 진행
  | "feedback" // [5] 정/오답 피드백
  | "result" // [6] 결과
  | "detail" // [7] 상세 결과
  | "ranking"; // [8] 실시간 랭킹
