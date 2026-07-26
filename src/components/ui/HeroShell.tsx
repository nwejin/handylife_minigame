import Image from "next/image";
import type { ReactNode } from "react";

interface Props {
  /** 배경으로 크게 깔릴 9:16 핸디 이미지 경로 */
  image: string;
  imageAlt: string;
  /** 글로우/보더 강조색 (없으면 네온 시안) */
  accent?: string;
  /** 하단 글래스 패널의 테두리 제거 */
  noBorder?: boolean;
  /** 하단 여백을 좁힘 (버튼을 화면 아래에 더 붙임) */
  tightBottom?: boolean;
  /** 상단 HUD 여백을 좁힘 */
  tightTop?: boolean;
  /** 하단 글래스 패널에 덧붙일 클래스 (위치 조정 등) */
  panelClassName?: string;
  /** 상단 HUD 영역(게이지 등, 배경 위 고정) */
  topBar?: ReactNode;
  /** 하단 글래스 패널 내용 */
  children: ReactNode;
  /** 하단 고정 액션 영역(버튼 등) */
  footer?: ReactNode;
}

/**
 * 히어로 화면 프레임 — 9:16 핸디를 풀블리드 배경으로 크게 깔고,
 * 하단에 글래스 패널 + 스크림으로 텍스트 가독성을 확보한다.
 */
export default function HeroShell({
  image,
  imageAlt,
  accent,
  noBorder,
  tightBottom,
  tightTop,
  panelClassName = "",
  topBar,
  children,
  footer,
}: Props) {
  return (
    <div className="flex min-h-dvh w-full justify-center bg-background">
      <div className="relative flex w-full max-w-md flex-col overflow-hidden">
        {/* 배경 이미지 (9:16, 인물 상단 정렬) */}
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="448px"
          priority
          className="object-cover object-top"
        />

        {/* 상단 은은한 다크 + 하단 강한 스크림 */}
        <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/45 via-transparent to-transparent" />
        <div className="scrim-bottom pointer-events-none absolute inset-x-0 bottom-0 h-2/3" />

        {/* 상단 HUD */}
        {topBar && (
          <div className={`relative z-10 px-5 ${tightTop ? "pt-3" : "pt-6"}`}>
            {topBar}
          </div>
        )}

        {/* 컨텐츠 — 하단 앵커 */}
        <div
          className={`relative z-10 mt-auto flex flex-col px-5 pt-24 ${
            tightBottom ? "pb-3" : "pb-10"
          }`}
        >
          <div
            className={`glass animate-panel rounded-3xl p-3 ${panelClassName}`}
            style={{
              ...(accent
                ? {
                    borderColor: `${accent}55`,
                    boxShadow: `0 0 24px ${accent}30, 0 10px 40px rgba(0,0,0,0.45)`,
                  }
                : {}),
              ...(noBorder ? { borderColor: "transparent" } : {}),
            }}
          >
            {children}
          </div>

          {footer && <div className="mt-4 flex flex-col gap-3">{footer}</div>}
        </div>
      </div>
    </div>
  );
}
