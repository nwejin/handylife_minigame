'use client';

import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import Button from '@/components/ui/Button';
import HeroShell from '@/components/ui/HeroShell';
import HygieneGauge from '@/components/ui/HygieneGauge';
import Typewriter, { type TypeSegment } from '@/components/ui/Typewriter';
import { IMG } from '@/lib/constants';

const STORY_SEGMENTS: TypeSegment[] = [
  { text: '당신은 ', className: 'font-bold text-foreground' },
  { text: 'B관 15병동 간호사 핸디', className: 'font-black text-sage-soft' },
  { text: '입니다.\n\n', className: 'font-bold text-foreground' },
  {
    text: '오늘도 바쁜 근무가\n당신을 기다리고 있습니다.\n환자를 만나고 병실을 오가며\n수많은 선택의 순간을 마주하게 됩니다.\n올바른 손위생을 선택할 때마다\n위생 게이지가 회복됩니다.\n환자의 안전과 미션 성공을 위해\n손위생 게이지를 모두 채워보세요.',
    className: 'text-muted',
  },
];

interface Props {
  onStart: () => void;
  onBack?: () => void;
}

/** [3] 스토리 소개 (핸디 & 미션 안내) — 중립 핸디 배경 */
export default function StoryScreen({ onStart, onBack }: Props) {
  const [typingDone, setTypingDone] = useState(false);
  const [skip, setSkip] = useState(false);

  return (
    <div onClick={() => !typingDone && setSkip(true)}>
      <HeroShell
        image={IMG.neutral}
        imageAlt="간호사 핸디"
        tightBottom
        tightTop
        topBar={
          /* 위생 게이지 — 페이지 맨 위, 타이핑 완료 후 페이드로 등장 */
          <div
            className={`glass rounded-2xl p-4 transition-all duration-700 ease-out ${
              typingDone ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-2 opacity-0'
            }`}>
            <HygieneGauge filled={0} />
            <p className="mt-2 text-center text-xs text-muted">현재 위생 게이지 0 / 10</p>
          </div>
        }
        footer={
          <>
            <div className="flex gap-2">
              {onBack && (
                <button
                  onClick={onBack}
                  aria-label="뒤로"
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-foreground backdrop-blur-sm transition hover:bg-white/20 active:scale-95">
                  <ArrowLeft size={20} strokeWidth={2.4} />
                </button>
              )}
              <Button onClick={onStart} className="flex-1">
                미션 시작
              </Button>
            </div>
          </>
        }>
        {/* 오늘 하루 문구 박스 — 타이핑 효과 */}
        <Typewriter
          segments={STORY_SEGMENTS}
          speed={45}
          skip={skip}
          onDone={() => setTypingDone(true)}
          className="text-center text-[15px] leading-7"
        />
      </HeroShell>
    </div>
  );
}
