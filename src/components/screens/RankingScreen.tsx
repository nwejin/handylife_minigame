import { ArrowLeft } from "lucide-react";
import Button from "@/components/ui/Button";
import { GRADE_META } from "@/lib/constants";
import type { RankRecord } from "@/lib/types";

interface Props {
  ranking: RankRecord[];
  myRank: number; // 1-based, 없으면 -1
  myId: string | null;
  onBack?: () => void;
  onHome?: () => void;
}

/** [8] 실시간 랭킹 — 상위 10명 + 내 순위 */
export default function RankingScreen({
  ranking,
  myRank,
  myId,
  onBack,
  onHome,
}: Props) {
  const top10 = ranking.slice(0, 10);

  return (
    <div className="relative mx-auto flex h-dvh w-full max-w-md flex-col bg-background">
      <div className="hud-vignette pointer-events-none absolute inset-0" />

      {/* 상단 고정 — 제목 */}
      <div className="relative z-10 shrink-0 px-5 pt-6">
        <p className="text-xs font-bold tracking-[0.3em] text-neon">
          LEADERBOARD
        </p>
        <h2 className="mt-1.5 text-2xl font-black text-foreground">
          실시간 랭킹
        </h2>
        <p className="mt-1 text-sm text-muted">
          전체 참가자{" "}
          <span className="font-mono font-bold text-sage-soft">
            {ranking.length}
          </span>
          명
          {myRank > 0 && (
            <>
              {" · "}내 순위{" "}
              <span className="font-mono font-bold text-gold">{myRank}위</span>
            </>
          )}
        </p>
      </div>

      {/* 중앙 스크롤 — 참가자 목록 */}
      <div className="relative z-10 min-h-0 flex-1 overflow-y-auto px-5">
        <div className="flex flex-col gap-2 pb-4 pt-4">
          {top10.map((r, i) => {
            const isMe = r.id === myId;
            const meta = GRADE_META[r.grade];
            return (
              <div
                key={r.id}
                className={`flex items-center gap-3 rounded-2xl border px-4 py-3 ${
                  isMe ? "neon-border border-gold/60 bg-gold/10" : "glass"
                }`}
              >
                <span
                  className={`w-6 text-center font-mono text-lg font-black ${
                    i < 3 ? "text-gold" : "text-muted"
                  }`}
                  style={
                    i < 3
                      ? { textShadow: "0 0 12px rgba(245,179,1,0.5)" }
                      : undefined
                  }
                >
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-bold text-foreground">
                    {r.nickname}
                    {isMe && (
                      <span className="ml-1 text-xs text-gold">(나)</span>
                    )}
                  </p>
                  <p className="text-xs" style={{ color: meta.accent }}>
                    {meta.label}
                  </p>
                </div>
                <span className="font-mono text-lg font-black text-foreground">
                  {r.score}
                  <span className="text-xs font-medium text-muted">점</span>
                </span>
              </div>
            );
          })}

          {top10.length === 0 && (
            <p className="py-10 text-center text-sm text-muted">
              아직 참가자가 없어요.
            </p>
          )}

          {/* 내 순위가 10위 밖이면 별도 표시 */}
          {myRank > 10 && (
            <div className="neon-border mt-1 flex items-center gap-3 rounded-2xl border border-gold/60 bg-gold/10 px-4 py-3">
              <span className="w-6 text-center font-mono text-lg font-black text-gold">
                {myRank}
              </span>
              <p className="flex-1 font-bold text-foreground">나의 순위</p>
            </div>
          )}
        </div>
      </div>

      {/* 하단 고정 — 안내 문구 + 뒤로 + 홈 */}
      <div className="relative z-10 shrink-0 px-5 pb-3 pt-3">
        <p className="mb-3 text-center text-xs text-muted">
          점수 동점 시 먼저 푼 참가자가 상위 · 재플레이 불가
        </p>
        <div className="flex gap-2">
          {onBack && (
            <button
              onClick={onBack}
              aria-label="뒤로"
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-foreground backdrop-blur-sm transition hover:bg-white/10 active:scale-95"
            >
              <ArrowLeft size={20} strokeWidth={2.4} />
            </button>
          )}
          {onHome && (
            <Button onClick={onHome} className="flex-1">
              홈
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
