import type { Grade } from "@/lib/types";

export const TOTAL_QUESTIONS = 10;
export const NICKNAME_MIN = 2;
export const NICKNAME_MAX = 10;

/** 핸디 이미지 경로 (public/image, 기획서 §13) */
export const IMG = {
  dirty: "/image/handy_dirty.png",
  neutral: "/image/handy_neutral.png",
  smile: "/image/handy_smile.png",
  thumbsup: "/image/handy_thumbsup.png",
  correct: "/image/handy_correct.png",
  handsMid: "/image/handy_hands_mid.png",
  handsClean: "/image/handy_hands_clean.png",
} as const;

/** 위생 게이지 단계별 핸디 이미지 (§13 매핑) */
export const GAUGE_IMAGE: Record<"dirty" | "mid" | "clean", string> = {
  dirty: IMG.dirty,
  mid: IMG.handsMid,
  clean: IMG.handsClean,
};

/** 등급별 메타 (결과 화면 §6, §13) */
export const GRADE_META: Record<
  Grade,
  { label: string; comment: string; image: string; accent: string }
> = {
  GOLD: {
    label: "GOLD HAND",
    comment: "손위생 전문가! 핸디의 손이 반짝반짝 ✨",
    image: IMG.handsClean,
    accent: "#f5b301",
  },
  GOOD: {
    label: "GOOD HAND",
    comment: "잘했어요! 핸디의 손이 깨끗해졌어요",
    image: IMG.handsMid,
    accent: "#3ba676",
  },
  DIRTY: {
    label: "DIRTY HAND",
    comment: "핸디의 손이 아직 더러워요 — 다시 도전해 보세요!",
    image: IMG.dirty,
    accent: "#b45c4a",
  },
};
