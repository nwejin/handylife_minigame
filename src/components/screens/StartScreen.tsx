import { TriangleAlert, Trophy } from 'lucide-react';
import Button from '@/components/ui/Button';
import HeroShell from '@/components/ui/HeroShell';
import { IMG } from '@/lib/constants';

interface Props {
  onStart: () => void;
  onRanking: () => void;
}

/** [1] 시작 화면 — 더러운 손 핸디를 배경으로 크게 */
export default function StartScreen({ onStart, onRanking }: Props) {
  return (
    <HeroShell
      image={IMG.dirty}
      imageAlt="더러운 손의 간호사 핸디"
      noBorder
      tightBottom
      topBar={
        <div>
          <div className="text-center">
            <p className="text-xs font-bold tracking-[0.3em] text-neon">B관 15병동 손위생팀</p>
            <h1 className="mt-1.5 text-4xl font-black tracking-tight text-foreground neon-text">HANDY LIFE</h1>
            <p className="mt-1 text-base font-bold text-muted">손위생 미션 챌린지</p>
          </div>

          {/* 랭킹 보기 — 타이틀 아래 우측 원형 버튼 */}
          <div className="mt-3 flex justify-end">
            <button onClick={onRanking} aria-label="랭킹 보기" className="flex flex-col items-center gap-1">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e07b1a] text-gray-200 transition hover:brightness-105 active:translate-y-[2px] shadow-[0_-4px_2px_#00000040_inset,0_4px_2px_#ffffff40_inset,0_2px_2px_#00000040] active:shadow-[0_-2px_1px_#00000040_inset,0_2px_1px_#ffffff40_inset,0_1px_1px_#00000040]">
                <Trophy size={20} strokeWidth={2.4} />
              </span>
              <span className="text-[10px] font-bold tracking-[0.15em] text-[#e07b1a]">랭킹</span>
            </button>
          </div>
        </div>
      }
      footer={
        <>
          <Button onClick={onStart}>미션 시작</Button>
          <p className="text-center text-[13px] font-bold text-foreground/85">10문항 · 약 5분 · 1인 1회</p>
        </>
      }>
      {/* 감염 예방 경고 — 박스 없이 빨간 텍스트 */}
      <div className="text-center">
        <p className="animate-glow inline-flex items-center gap-1.5 text-sm font-black tracking-[0.2em] text-dirty">
          <TriangleAlert size={16} strokeWidth={2.4} /> 감염 예방 경고 <TriangleAlert size={16} strokeWidth={2.4} />
        </p>
        <p className="mt-2 text-[15px] font-bold leading-7 text-foreground">
          핸디의 손이 더럽습니다!
          <br />
          올바른 손위생으로 위생 게이지를 회복시켜 주세요
        </p>
      </div>
    </HeroShell>
  );
}
