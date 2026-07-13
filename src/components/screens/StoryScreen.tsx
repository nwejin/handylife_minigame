import Image from "next/image";
import Button from "@/components/ui/Button";
import ScreenShell from "@/components/ui/ScreenShell";
import HygieneGauge from "@/components/ui/HygieneGauge";
import { IMG } from "@/lib/constants";

interface Props {
  onStart: () => void;
}

/** [3] 스토리 소개 (핸디 & 미션 안내) */
export default function StoryScreen({ onStart }: Props) {
  return (
    <ScreenShell footer={<Button onClick={onStart}>미션 시작</Button>}>
      <div className="flex flex-1 flex-col items-center justify-center text-center animate-fade-up">
        <div className="relative mb-6 aspect-[9/12] w-48 overflow-hidden rounded-3xl border border-border shadow-2xl">
          <Image
            src={IMG.neutral}
            alt="간호사 핸디"
            fill
            sizes="192px"
            className="object-cover"
            priority
          />
        </div>

        <h2 className="text-xl font-black text-foreground">핸디의 하루</h2>
        <p className="mt-3 text-[15px] leading-7 text-muted">
          핸디는 B관 15병동 간호사예요. 오늘도 여러 환자를 돌보고 있어요.
          <br />
          올바른 손위생으로 핸디의{" "}
          <span className="font-bold text-sage-soft">위생 게이지</span>를
          회복시켜 주세요!
        </p>

        <div className="mt-8 w-full rounded-2xl border border-border bg-surface p-4">
          <HygieneGauge filled={0} />
          <p className="mt-2 text-xs text-muted">현재 위생 게이지 0 / 10</p>
        </div>
      </div>
    </ScreenShell>
  );
}
