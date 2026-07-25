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
      topBar={
        <div className="text-center">
          <p className="text-xs font-bold tracking-[0.3em] text-neon">B관 15병동 손위생팀</p>
          <h1 className="mt-1.5 text-4xl font-black tracking-tight text-foreground neon-text">HANDY LIFE</h1>
          <p className="mt-1 text-base font-bold text-muted">손위생 미션 챌린지</p>
        </div>
      }
      footer={
        <>
          <Button onClick={onStart}>MISSION START</Button>
          <Button onClick={onRanking} variant="ghost">
            랭킹 보기
          </Button>
        </>
      }>
      {/* 메인 내러티브 */}
      <div className="rounded-2xl text-center">
        <p className="text-[15px] font-bold leading-7 text-foreground">
          오늘 하루, 당신은 <span className="font-black text-sage-soft">B관 15병동 간호사 핸디</span>
          입니다.
        </p>
        <p className="mt-2 text-[15px] leading-7 text-muted">
          분주하게 환자를 보며 찾아오는 여러 상황 속에서 <br />
          올바른 손위생을 수행하며
          <br />
          위생 게이지를 모두 채워보세요.
        </p>
        <p className="mt-2 text-[15px] font-bold leading-7 text-foreground">작은 선택 하나가 환자의 안전을 지킵니다.</p>
      </div>

      {/* 하단 정보 */}
      <p className="mt-3 text-center text-[13px] font-bold text-foreground/85">10문항 · 약 5분 · 1인 1회</p>
      <p className="mt-1 text-center text-xs text-neon/80">&ldquo;깨끗한 손이 환자를 지킵니다&rdquo;</p>
    </HeroShell>
  );
}
