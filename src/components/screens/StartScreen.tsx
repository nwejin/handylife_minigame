import Button from "@/components/ui/Button";
import HeroShell from "@/components/ui/HeroShell";
import { IMG } from "@/lib/constants";

interface Props {
  onStart: () => void;
}

/** [1] 시작 화면 — 더러운 손 핸디를 배경으로 크게 */
export default function StartScreen({ onStart }: Props) {
  return (
    <HeroShell
      image={IMG.dirty}
      imageAlt="더러운 손의 간호사 핸디"
      footer={<Button onClick={onStart}>MISSION START</Button>}
    >
      <div className="text-center">
        <p className="text-xs font-bold tracking-[0.3em] text-neon">
          B관 15병동 손위생팀
        </p>
        <h1 className="mt-1.5 text-4xl font-black tracking-tight text-foreground neon-text">
          HANDY LIFE
        </h1>
        <p className="mt-1 text-base font-bold text-muted">손위생 미션 챌린지</p>
      </div>

      {/* 게임 경고 알럿 (테두리 없이 주황 텍스트) */}
      <div className="mt-4 rounded-2xl bg-dirty/10 p-4 text-center">
        <p className="animate-glow inline-flex items-center gap-1.5 text-sm font-black tracking-[0.2em] text-dirty">
          <span>⚠</span> 감염 예방 경고 <span>⚠</span>
        </p>
        <p className="mt-2 text-[15px] font-bold leading-7 text-foreground">
          핸디의 손이 더럽습니다!
          <br />
          올바른 손위생으로 위생 게이지를 회복시켜 주세요
        </p>
      </div>

      {/* 하단 정보 */}
      <p className="mt-3 text-center text-[13px] font-bold text-foreground/85">
        10문항 · 약 5분 · 1인 1회
      </p>
      <p className="mt-1 text-center text-xs text-neon/80">
        &ldquo;깨끗한 손이 환자를 지킵니다&rdquo;
      </p>
    </HeroShell>
  );
}
