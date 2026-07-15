import Button from "@/components/ui/Button";
import ScreenShell from "@/components/ui/ScreenShell";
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
    <ScreenShell
      footer={
        <>
          {onHome && <Button onClick={onHome}>홈</Button>}
          {onBack && (
            <Button onClick={onBack} variant="ghost">
              뒤로
            </Button>
          )}
        </>
      }
    >
      <div className="animate-fade-up">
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

        <div className="mt-5 flex flex-col gap-2">
          {top10.map((r, i) => {
            const isMe = r.id === myId;
            const meta = GRADE_META[r.grade];
            return (
              <div
                key={r.id}
                className={`flex items-center gap-3 rounded-2xl border px-4 py-3 ${
                  isMe
                    ? "neon-border border-gold/60 bg-gold/10"
                    : "glass"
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
                    {isMe && <span className="ml-1 text-xs text-gold">(나)</span>}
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
        </div>

        {/* 내 순위가 10위 밖이면 별도 표시 */}
        {myRank > 10 && (
          <div className="neon-border mt-3 flex items-center gap-3 rounded-2xl border border-gold/60 bg-gold/10 px-4 py-3">
            <span className="w-6 text-center font-mono text-lg font-black text-gold">
              {myRank}
            </span>
            <p className="flex-1 font-bold text-foreground">나의 순위</p>
          </div>
        )}

        <p className="mt-6 text-center text-xs text-muted">
          점수 동점 시 먼저 푼 참가자가 상위 · 재플레이 불가
        </p>
      </div>
    </ScreenShell>
  );
}
