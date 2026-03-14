import { useState, useRef, useCallback } from "react";
import { cn } from "@/lib/utils";
import { Zap, RotateCcw, Users } from "lucide-react";
import { getFakeRanking, formatRanking, setFakeRankingLang, type RankTier } from "@/lib/fakeRanking";
import { useLanguage } from "@/contexts/LanguageContext";

const STORAGE_KEY = "brainfeed-reaction-best";
function getBest(): number | null { try { const v = localStorage.getItem(STORAGE_KEY); return v ? parseInt(v, 10) : null; } catch { return null; } }
function saveBest(ms: number) { try { const prev = getBest(); if (!prev || ms < prev) localStorage.setItem(STORAGE_KEY, String(ms)); } catch {} }

export function ReactionSpeedGame() {
  const { language, t } = useLanguage();
  setFakeRankingLang(language);

  const [phase, setPhase] = useState<"idle" | "waiting" | "ready" | "result" | "early">("idle");
  const [reactionMs, setReactionMs] = useState(0);
  const [best, setBest] = useState<number | null>(getBest);
  const readyTime = useRef(0);
  const timeoutRef = useRef<number>(0);

  const start = useCallback(() => {
    setPhase("waiting");
    const delay = 1500 + Math.random() * 4000;
    timeoutRef.current = window.setTimeout(() => { readyTime.current = Date.now(); setPhase("ready"); }, delay);
  }, []);

  const handleTap = () => {
    if (phase === "waiting") { clearTimeout(timeoutRef.current); setPhase("early"); }
    else if (phase === "ready") { const ms = Date.now() - readyTime.current; setReactionMs(ms); saveBest(ms); setBest(getBest()); setPhase("result"); }
  };

  const reset = () => setPhase("idle");

  const getRating = (ms: number) => {
    if (ms < 200) return { text: t("초인적 반응! ⚡", "Superhuman! ⚡"), color: "text-primary" };
    if (ms < 250) return { text: t("매우 빠름 🔥", "Very fast 🔥"), color: "text-green-400" };
    if (ms < 350) return { text: t("평균 수준 👍", "Average 👍"), color: "text-foreground" };
    return { text: t("조금 느림 🐌", "A bit slow 🐌"), color: "text-muted-foreground" };
  };

  return (
    <article className="border-b border-border px-4 py-5">
      <div className="flex gap-3">
        <div className="text-3xl pt-1 select-none">🎯</div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-medium px-2 py-0.5 rounded-full border border-accent/30 bg-accent/10 text-accent">{t("감각 게임", "Sensory Game")}</span>
            {best && <span className="text-xs text-muted-foreground">{t(`최고 ${best}ms`, `Best ${best}ms`)}</span>}
          </div>
          <h2 className="font-display font-semibold text-base text-foreground mb-1">{t("반응속도 테스트", "Reaction Speed Test")}</h2>
          <p className="text-xs text-muted-foreground mb-3">{t("초록색으로 바뀌면 최대한 빨리 탭!", "Tap as fast as you can when it turns green!")}</p>

          {phase === "idle" && (
            <button onClick={start} className="flex items-center gap-2 text-sm px-4 py-2.5 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors">
              <Zap className="w-4 h-4" /> {t("시작하기", "Start")}
            </button>
          )}

          {(phase === "waiting" || phase === "ready") && (
            <button onClick={handleTap} className={cn(
              "w-full py-10 rounded-xl text-lg font-bold transition-all duration-150 select-none",
              phase === "waiting" ? "bg-destructive/20 text-destructive border border-destructive/30" : "bg-green-500/20 text-green-400 border border-green-500/30 animate-pulse"
            )}>
              {phase === "waiting" ? t("기다리세요...", "Wait...") : t("지금! 탭!", "NOW! TAP!")}
            </button>
          )}

          {phase === "early" && (
            <div className="space-y-3">
              <p className="text-sm text-destructive font-medium">{t("너무 빨랐어요! 🫣", "Too early! 🫣")}</p>
              <button onClick={reset} className="flex items-center gap-2 text-xs px-3 py-1.5 rounded-lg border border-border text-muted-foreground hover:text-foreground transition-colors">
                <RotateCcw className="w-3 h-3" /> {t("다시", "Retry")}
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
                  <p className={cn("text-sm mt-1", getRating(reactionMs).color)}>{getRating(reactionMs).text}</p>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-primary/5 border border-primary/20">
                  <Users className="w-3.5 h-3.5 text-primary" />
                  <span className="text-xs text-foreground font-medium">{formatRanking(ranking)}</span>
                </div>
                <p className="text-xs text-muted-foreground italic">"{ranking.taunt}"</p>
                <button onClick={reset} className="flex items-center gap-2 text-xs px-3 py-1.5 rounded-lg border border-border text-muted-foreground hover:text-foreground transition-colors">
                  <RotateCcw className="w-3 h-3" /> {t("다시 도전", "Try again")}
                </button>
              </div>
            );
          })()}
        </div>
      </div>
    </article>
  );
}
