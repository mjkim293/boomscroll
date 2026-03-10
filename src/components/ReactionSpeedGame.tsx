import { useState, useRef, useCallback } from "react";
import { cn } from "@/lib/utils";
import { Zap, RotateCcw, Users } from "lucide-react";
import { getFakeRanking, formatRanking, type RankTier } from "@/lib/fakeRanking";

const STORAGE_KEY = "brainfeed-reaction-best";

function getBest(): number | null {
  try { const v = localStorage.getItem(STORAGE_KEY); return v ? parseInt(v, 10) : null; } catch { return null; }
}
function saveBest(ms: number) {
  try {
    const prev = getBest();
    if (!prev || ms < prev) localStorage.setItem(STORAGE_KEY, String(ms));
  } catch {}
}

export function ReactionSpeedGame() {
  const [phase, setPhase] = useState<"idle" | "waiting" | "ready" | "result" | "early">("idle");
  const [reactionMs, setReactionMs] = useState(0);
  const [best, setBest] = useState<number | null>(getBest);
  const readyTime = useRef(0);
  const timeoutRef = useRef<number>(0);

  const start = useCallback(() => {
    setPhase("waiting");
    const delay = 1500 + Math.random() * 4000;
    timeoutRef.current = window.setTimeout(() => {
      readyTime.current = Date.now();
      setPhase("ready");
    }, delay);
  }, []);

  const handleTap = () => {
    if (phase === "waiting") {
      clearTimeout(timeoutRef.current);
      setPhase("early");
    } else if (phase === "ready") {
      const ms = Date.now() - readyTime.current;
      setReactionMs(ms);
      saveBest(ms);
      setBest(getBest());
      setPhase("result");
    }
  };

  const reset = () => setPhase("idle");

  const getRating = (ms: number) => {
    if (ms < 200) return { text: "초인적 반응! ⚡", color: "text-primary" };
    if (ms < 250) return { text: "매우 빠름 🔥", color: "text-green-400" };
    if (ms < 350) return { text: "평균 수준 👍", color: "text-foreground" };
    return { text: "조금 느림 🐌", color: "text-muted-foreground" };
  };

  return (
    <article className="border-b border-border px-4 py-5">
      <div className="flex gap-3">
        <div className="text-3xl pt-1 select-none">🎯</div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-medium px-2 py-0.5 rounded-full border border-accent/30 bg-accent/10 text-accent">
              감각 게임
            </span>
            {best && <span className="text-xs text-muted-foreground">최고 {best}ms</span>}
          </div>

          <h2 className="font-display font-semibold text-base text-foreground mb-1">
            반응속도 테스트
          </h2>
          <p className="text-xs text-muted-foreground mb-3">
            초록색으로 바뀌면 최대한 빨리 탭!
          </p>

          {phase === "idle" && (
            <button
              onClick={start}
              className="flex items-center gap-2 text-sm px-4 py-2.5 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
            >
              <Zap className="w-4 h-4" /> 시작하기
            </button>
          )}

          {(phase === "waiting" || phase === "ready") && (
            <button
              onClick={handleTap}
              className={cn(
                "w-full py-10 rounded-xl text-lg font-bold transition-all duration-150 select-none",
                phase === "waiting"
                  ? "bg-destructive/20 text-destructive border border-destructive/30"
                  : "bg-green-500/20 text-green-400 border border-green-500/30 animate-pulse"
              )}
            >
              {phase === "waiting" ? "기다리세요..." : "지금! 탭!"}
            </button>
          )}

          {phase === "early" && (
            <div className="space-y-3">
              <p className="text-sm text-destructive font-medium">너무 빨랐어요! 🫣</p>
              <button onClick={reset} className="flex items-center gap-2 text-xs px-3 py-1.5 rounded-lg border border-border text-muted-foreground hover:text-foreground transition-colors">
                <RotateCcw className="w-3 h-3" /> 다시
              </button>
            </div>
          )}

          {phase === "result" && (() => {
            const tier: RankTier = reactionMs < 250 ? "good" : reactionMs < 350 ? "mid" : "bad";
            const ranking = getFakeRanking(tier);
            return (
              <div className="space-y-3">
                <div className="text-center py-4 rounded-lg bg-secondary/50 border border-border">
                  <p className="text-3xl font-mono font-bold text-primary">{reactionMs}ms</p>
                  <p className={cn("text-sm mt-1", getRating(reactionMs).color)}>
                    {getRating(reactionMs).text}
                  </p>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-primary/5 border border-primary/20">
                  <Users className="w-3.5 h-3.5 text-primary" />
                  <span className="text-xs text-foreground font-medium">{formatRanking(ranking)}</span>
                </div>
                <p className="text-xs text-muted-foreground italic">"{ranking.taunt}"</p>
                <button onClick={reset} className="flex items-center gap-2 text-xs px-3 py-1.5 rounded-lg border border-border text-muted-foreground hover:text-foreground transition-colors">
                  <RotateCcw className="w-3 h-3" /> 다시 도전
                </button>
              </div>
            );
          })()}
        </div>
      </div>
    </article>
  );
}
