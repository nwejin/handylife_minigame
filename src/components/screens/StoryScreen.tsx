import Button from "@/components/ui/Button";
import HeroShell from "@/components/ui/HeroShell";
import HygieneGauge from "@/components/ui/HygieneGauge";
import { IMG } from "@/lib/constants";

interface Props {
  onStart: () => void;
  onBack?: () => void;
}

/** [3] 스토리 소개 (핸디 & 미션 안내) — 중립 핸디 배경 */
export default function StoryScreen({ onStart, onBack }: Props) {
  return (
    <HeroShell
      image={IMG.neutral}
      imageAlt="간호사 핸디"
      footer={
        <>
          <Button onClick={onStart}>미션 시작</Button>
          {onBack && (
            <Button onClick={onBack} variant="ghost">
              뒤로
            </Button>
          )}
        </>
      }
    >
      <h2 className="text-xl font-black text-foreground">핸디의 하루</h2>
      <p className="mt-2 text-[15px] leading-7 text-muted">
        핸디는 B관 15병동 간호사예요. 오늘도 여러 환자를 돌보고 있어요. 올바른
        손위생으로 핸디의{" "}
        <span className="font-bold text-sage-soft">위생 게이지</span>를 회복시켜
        주세요!
      </p>

      <div className="mt-4 rounded-2xl border border-border bg-surface/50 p-4">
        <HygieneGauge filled={0} />
        <p className="mt-2 text-xs text-muted">현재 위생 게이지 0 / 10</p>
      </div>
    </HeroShell>
  );
}
