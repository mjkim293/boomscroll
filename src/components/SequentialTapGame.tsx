import { useState, useEffect, useRef, useCallback } from "react";
import { cn } from "@/lib/utils";
import { Zap, RotateCcw, Trophy, Users } from "lucide-react";
import { getFakeRanking, formatRanking, setFakeRankingLang } from "@/lib/fakeRanking";
import { useLanguage } from "@/contexts/LanguageContext";

const STORAGE_KEY = "brainfeed-sequential-level";
function getLevel(): number { try { return parseInt(localStorage.getItem(STORAGE_KEY) || "1", 10); } catch { return 1; } }
function setLevel(l: number) { try { localStorage.setItem(STORAGE_KEY, String(l)); } catch {} }
function getButtonCount(level: number) { return Math.min(4 + level, 12); }
function getTimeLimit(level: number) { return Math.max(8000 - (level - 1) * 500, 3000); }

export function SequentialTapGame() {
  const { language, t } = useLanguage();
  setFakeRankingLang(language);

  const [level, setLevelState] = useState(getLevel);
  const [positions, setPositions] = useState<{ x: number; y: number }[]>([]);
  const [nextIndex, setNextIndex] = useState(0);
  const [phase, setPhase] = useState<"idle" | "playing" | "success" | "fail">("idle");
  const [startTime, setStartTime] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number>(0);

  const buttonCount = getButtonCount(level);
  const timeLimit = getTimeLimit(level);

  const startGame = useCallback(() => {
    const count = getButtonCount(level);
    const pos: { x: number; y: number }[] = [];
    for (let i = 0; i < count; i++) pos.push({ x: 10 + Math.random() * 75, y: 10 + Math.random() * 70 });
    setPositions(pos); setNextIndex(0); setPhase("playing"); setStartTime(Date.now()); setTimeLeft(getTimeLimit(level));
  }, [level]);

  useEffect(() => {
    if (phase !== "playing") return;
    const id = window.setInterval(() => {
      const remaining = timeLimit - (Date.now() - startTime);
      setTimeLeft(Math.max(0, remaining));
      if (remaining <= 0) { setPhase("fail"); window.clearInterval(id); }
    }, 50);
    timerRef.current = id;
    return () => window.clearInterval(id);
  }, [phase, startTime, timeLimit]);

  const handleTap = (index: number) => {
    if (phase !== "playing") return;
    if (index === nextIndex) {
      if (index === positions.length - 1) {
        setElapsed(Date.now() - startTime); setPhase("success");
        const nl = level + 1; setLevelState(nl); setLevel(nl); window.clearInterval(timerRef.current);
      } else setNextIndex(index + 1);
    } else { setPhase("fail"); window.clearInterval(timerRef.current); }
  };

  const reset = () => setPhase("idle");

  return (
    <article className="border-b border-border px-4 py-5">
      <div className="flex gap-3">
        <div className="text-3xl pt-1 select-none">⚡</div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-medium px-2 py-0.5 rounded-full border border-primary/30 bg-primary/10 text-primary">{t("감각 게임", "Sensory Game")}</span>
            <span className="text-xs text-muted-foreground">Lv.{level}</span>
          </div>
          <h2 className="font-display font-semibold text-base text-foreground mb-1">{t("순서대로 빠르게 누르기", "Tap in Order")}</h2>
          <p className="text-xs text-muted-foreground mb-3">
            {t(`1→${buttonCount} 순서대로 최대한 빨리! 제한시간 ${(timeLimit / 1000).toFixed(1)}초`,
              `Tap 1→${buttonCount} as fast as you can! Time limit: ${(timeLimit / 1000).toFixed(1)}s`)}
          </p>

          {phase === "idle" && (
            <button onClick={startGame} className="flex items-center gap-2 text-sm px-4 py-2.5 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors">
              <Zap className="w-4 h-4" /> {t("시작하기", "Start")}
            </button>
          )}

          {phase === "playing" && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-muted-foreground">{nextIndex}/{positions.length}</span>
                <span className={cn("text-xs font-mono font-bold", timeLeft < 2000 ? "text-destructive" : "text-primary")}>{(timeLeft / 1000).toFixed(1)}s</span>
              </div>
              <div ref={containerRef} className="relative w-full rounded-lg border border-border bg-secondary/30 select-none" style={{ height: 200 }}>
                {positions.map((pos, i) => (
                  <button key={i} onClick={() => handleTap(i)}
                    className={cn("absolute w-9 h-9 rounded-full text-xs font-bold transition-all duration-100",
                      i < nextIndex ? "bg-primary/20 text-primary/40 scale-75"
                        : i === nextIndex ? "bg-primary text-primary-foreground ring-2 ring-primary/50 scale-110"
                          : "bg-secondary text-foreground border border-border hover:border-primary/40"
                    )} style={{ left: `${pos.x}%`, top: `${pos.y}%` }}>
                    {i + 1}
                  </button>
                ))}
              </div>
            </div>
          )}

          {phase === "success" && (() => {
            const tier = elapsed < 3000 ? "good" as const : elapsed < 5000 ? "mid" as const : "bad" as const;
            const ranking = getFakeRanking(tier);
            return (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-green-400"><Trophy className="w-4 h-4" /><span className="font-medium">{t(`통과! ${(elapsed / 1000).toFixed(2)}초`, `Passed! ${(elapsed / 1000).toFixed(2)}s`)}</span></div>
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-primary/5 border border-primary/20"><Users className="w-3.5 h-3.5 text-primary" /><span className="text-xs text-foreground font-medium">{formatRanking(ranking)}</span></div>
                <p className="text-xs text-muted-foreground italic">"{ranking.taunt}"</p>
                <p className="text-xs text-muted-foreground">
                  {t(`다음 레벨: 버튼 ${getButtonCount(level)}개, 제한시간 ${(getTimeLimit(level) / 1000).toFixed(1)}초`,
                    `Next: ${getButtonCount(level)} buttons, ${(getTimeLimit(level) / 1000).toFixed(1)}s limit`)}
                </p>
                <button onClick={reset} className="flex items-center gap-2 text-xs px-3 py-1.5 rounded-lg border border-border text-muted-foreground hover:text-foreground transition-colors"><RotateCcw className="w-3 h-3" /> {t("다음 도전", "Next challenge")}</button>
              </div>
            );
          })()}

          {phase === "fail" && (() => {
            const ranking = getFakeRanking("bad");
            return (
              <div className="space-y-3">
                <p className="text-sm text-destructive font-medium">{t("실패! 😤", "Failed! 😤")}</p>
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-destructive/5 border border-destructive/20"><Users className="w-3.5 h-3.5 text-destructive" /><span className="text-xs text-foreground font-medium">{formatRanking(ranking)}</span></div>
                <p className="text-xs text-muted-foreground italic">"{ranking.taunt}"</p>
                <button onClick={reset} className="flex items-center gap-2 text-xs px-3 py-1.5 rounded-lg border border-border text-muted-foreground hover:text-foreground transition-colors"><RotateCcw className="w-3 h-3" /> {t("다시 도전", "Try again")}</button>
              </div>
            );
          })()}
        </div>
      </div>
    </article>
  );
}
