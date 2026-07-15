import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
  /** 하단 고정 액션 영역(버튼 등) */
  footer?: ReactNode;
}

/** 모바일 세로 화면 프레임 — 중앙 정렬, 최대폭 제한, 하단 고정 액션. */
export default function ScreenShell({ children, footer }: Props) {
  return (
    <div className="relative flex min-h-dvh w-full justify-center bg-background">
      {/* 은은한 네온 비네트 배경 */}
      <div className="hud-vignette pointer-events-none absolute inset-0" />
      <div className="relative flex w-full max-w-md flex-col px-5 pt-6">
        <div className="flex flex-1 flex-col">{children}</div>
        {footer && <div className="mt-5 flex flex-col gap-3">{footer}</div>}
        {/* 하단 여백 — 스크롤 끝에서도 버튼 아래 공간 확보(컨테이너 padding 대신 실제 박스) */}
        <div aria-hidden className="h-10 shrink-0" />
      </div>
    </div>
  );
}
