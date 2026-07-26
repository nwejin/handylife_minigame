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
      <div className="relative flex w-full max-w-md flex-col px-5 pb-3 pt-6">
        <div className="flex flex-1 flex-col">{children}</div>
        {footer && <div className="mt-5 flex flex-col gap-3">{footer}</div>}
      </div>
    </div>
  );
}
