import Image from "next/image";
import Button from "@/components/ui/Button";
import ScreenShell from "@/components/ui/ScreenShell";
import { IMG } from "@/lib/constants";

interface Props {
  onStart: () => void;
}

/** [1] 시작 화면 */
export default function StartScreen({ onStart }: Props) {
  return (
    <ScreenShell footer={<Button onClick={onStart}>MISSION START</Button>}>
      <div className="flex flex-1 flex-col items-center justify-center text-center animate-fade-up">
        <p className="text-sm font-medium tracking-widest text-sage-soft">
          B관 15병동 손위생팀
        </p>
        <h1 className="mt-2 text-4xl font-black tracking-tight text-foreground">
          HANDY LIFE
        </h1>
        <p className="mt-1 text-lg font-bold text-muted">손위생 미션 챌린지</p>

        <div className="relative my-7 aspect-[9/12] w-56 overflow-hidden rounded-3xl border border-border shadow-2xl">
          <Image
            src={IMG.dirty}
            alt="더러운 손의 간호사 핸디"
            fill
            sizes="224px"
            className="object-cover"
            priority
          />
        </div>

        <div className="rounded-2xl border border-dirty/40 bg-dirty/10 px-4 py-3 text-sm text-foreground">
          ⚠️ <span className="font-bold text-dirty">감염 예방 경고</span> — 핸디의
          손이 더럽습니다. 올바른 손위생으로 위생 게이지를 회복시켜 주세요!
        </div>

        <p className="mt-4 text-xs text-muted">
          10문항 · 약 5분 · 1인 1회 · &ldquo;깨끗한 손이 환자를 지킵니다&rdquo;
        </p>
      </div>
    </ScreenShell>
  );
}
