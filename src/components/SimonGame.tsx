import { useState, useRef, useCallback, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Brain, RotateCcw, Trophy, Users } from "lucide-react";
import { getFakeRanking, formatRanking, setFakeRankingLang } from "@/lib/fakeRanking";
import { useLanguage } from "@/contexts/LanguageContext";

const STORAGE_KEY = "brainfeed-simon-level";
const COLORS = [
  { name: "red", bg: "bg-red-500/20", active: "bg-red-500/60", border: "border-red-500/30", ring: "ring-red-500/50" },
  { name: "blue", bg: "bg-blue-500/20", active: "bg-blue-500/60", border: "border-blue-500/30", ring: "ring-blue-500/50" },
  { name: "green", bg: "bg-green-500/20", active: "bg-green-500/60", border: "border-green-500/30", ring: "ring-green-500/50" },
  { name: "yellow", bg: "bg-yellow-500/20", active: "bg-yellow-500/60", border: "border-yellow-500/30", ring: "ring-yellow-500/50" },
];

function getLevel(): number { try { return parseInt(localStorage.getItem(STORAGE_KEY) || "1", 10); } catch { return 1; } }
function setLevel(l: number) { try { localStorage.setItem(STORAGE_KEY, String(l)); } catch {} }
function getPatternLength(level: number) { return Math.min(3 + level, 15); }

export function SimonGame() {
  const { language, t } = useLanguage();
  setFakeRankingLang(language);

  const [level, setLevelState] = useState(getLevel);
  const [phase, setPhase] = useState<"idle" | "showing" | "input" | "success" | "fail">("idle");
  const [pattern, setPattern] = useState<number[]>([]);
  const [playerIndex, setPlayerIndex] = useState(0);
  const [activeColor, setActiveColor] = useState<number | null>(null);
  const showingRef = useRef(false);
  const patternLength = getPatternLength(level);

  const startGame = useCallback(() => {
    const len = getPatternLength(level);
    const newPattern = Array.from({ length: len }, () => Math.floor(Math.random() * 4));
    setPattern(newPattern); setPlayerIndex(0); setPhase("showing"); showingRef.current = true;
    let i = 0;
    const showNext = () => {
      if (!showingRef.current) return;
      if (i < newPattern.length) {
        setActiveColor(newPattern[i]);
        setTimeout(() => { setActiveColor(null); i++; setTimeout(showNext, 200); }, 500);
      } else setPhase("input");
    };
    setTimeout(showNext, 500);
  }, [level]);

  useEffect(() => { return () => { showingRef.current = false; }; }, []);

  const handleColorTap = (colorIndex: number) => {
    if (phase !== "input") return;
    setActiveColor(colorIndex); setTimeout(() => setActiveColor(null), 150);
    if (colorIndex === pattern[playerIndex]) {
      if (playerIndex === pattern.length - 1) { setPhase("success"); const nl = level + 1; setLevelState(nl); setLevel(nl); }
      else setPlayerIndex(playerIndex + 1);
    } else setPhase("fail");
  };

  const reset = () => { showingRef.current = false; setPhase("idle"); };

  return (
    <article className="border-b border-border px-4 py-5">
      <div className="flex gap-3">
        <div className="text-3xl pt-1 select-none">🧠</div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-medium px-2 py-0.5 rounded-full border border-primary/30 bg-primary/10 text-primary">{t("감각 게임", "Sensory Game")}</span>
            <span className="text-xs text-muted-foreground">Lv.{level}</span>
          </div>
          <h2 className="font-display font-semibold text-base text-foreground mb-1">{t("패턴 기억하기", "Remember the Pattern")}</h2>
          <p className="text-xs text-muted-foreground mb-3">
            {t(`깜빡이는 순서를 기억하고 따라하세요! (${patternLength}칸)`, `Remember the flashing sequence and repeat! (${patternLength} tiles)`)}
          </p>

          {phase === "idle" && (
            <button onClick={startGame} className="flex items-center gap-2 text-sm px-4 py-2.5 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors">
              <Brain className="w-4 h-4" /> {t("시작하기", "Start")}
            </button>
          )}

          {(phase === "showing" || phase === "input") && (
            <div>
              {phase === "showing" && <p className="text-xs text-primary animate-pulse mb-2">{t("👀 순서를 기억하세요...", "👀 Remember the sequence...")}</p>}
              {phase === "input" && <p className="text-xs text-foreground mb-2">{t(`👆 따라하세요! (${playerIndex}/${pattern.length})`, `👆 Your turn! (${playerIndex}/${pattern.length})`)}</p>}
              <div className="grid grid-cols-2 gap-2">
                {COLORS.map((color, i) => (
                  <button key={i} onClick={() => handleColorTap(i)} disabled={phase === "showing"}
                    className={cn("h-16 rounded-lg border-2 transition-all duration-150", color.border,
                      activeColor === i ? cn(color.active, "ring-2", color.ring, "scale-95") : color.bg,
                      phase === "input" && "cursor-pointer hover:scale-[0.98]", phase === "showing" && "cursor-not-allowed"
                    )} />
                ))}
              </div>
            </div>
          )}

          {phase === "success" && (() => {
            const ranking = getFakeRanking(level >= 5 ? "good" : "mid");
            return (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-green-400"><Trophy className="w-4 h-4" /><span className="font-medium">{t("통과! 🎉", "Passed! 🎉")}</span></div>
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-primary/5 border border-primary/20"><Users className="w-3.5 h-3.5 text-primary" /><span className="text-xs text-foreground font-medium">{formatRanking(ranking)}</span></div>
                <p className="text-xs text-muted-foreground italic">"{ranking.taunt}"</p>
                <p className="text-xs text-muted-foreground">{t(`다음 레벨: ${getPatternLength(level)}칸 패턴`, `Next level: ${getPatternLength(level)}-tile pattern`)}</p>
                <button onClick={reset} className="flex items-center gap-2 text-xs px-3 py-1.5 rounded-lg border border-border text-muted-foreground hover:text-foreground transition-colors"><RotateCcw className="w-3 h-3" /> {t("다음 도전", "Next challenge")}</button>
              </div>
            );
          })()}

          {phase === "fail" && (() => {
            const ranking = getFakeRanking("bad");
            return (
              <div className="space-y-3">
                <p className="text-sm text-destructive font-medium">{t("틀렸어요! 😤", "Wrong! 😤")}</p>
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
