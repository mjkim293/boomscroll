import { useState, useCallback, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Zap, RotateCcw, Trophy, Users } from "lucide-react";
import { getFakeRanking, formatRanking, setFakeRankingLang } from "@/lib/fakeRanking";
import { useLanguage } from "@/contexts/LanguageContext";

const STORAGE_KEY = "brainfeed-stroop-level";
function getLevel(): number { try { return parseInt(localStorage.getItem(STORAGE_KEY) || "1", 10); } catch { return 1; } }
function setLevel(l: number) { try { localStorage.setItem(STORAGE_KEY, String(l)); } catch {} }

const COLOR_MAP_KO = [
  { name: "빨강", css: "text-red-400", value: "red" },
  { name: "파랑", css: "text-blue-400", value: "blue" },
  { name: "초록", css: "text-green-400", value: "green" },
  { name: "노랑", css: "text-yellow-400", value: "yellow" },
  { name: "보라", css: "text-purple-400", value: "purple" },
];
const COLOR_MAP_EN = [
  { name: "Red", css: "text-red-400", value: "red" },
  { name: "Blue", css: "text-blue-400", value: "blue" },
  { name: "Green", css: "text-green-400", value: "green" },
  { name: "Yellow", css: "text-yellow-400", value: "yellow" },
  { name: "Purple", css: "text-purple-400", value: "purple" },
];

function getRoundCount(level: number) { return Math.min(5 + level * 2, 20); }
function getTimePerRound(level: number) { return Math.max(3000 - (level - 1) * 200, 1200); }

function generateRound(colorMap: typeof COLOR_MAP_KO): { word: string; wordColorIndex: number; displayColorIndex: number } {
  const wordIdx = Math.floor(Math.random() * colorMap.length);
  let displayIdx = Math.floor(Math.random() * colorMap.length);
  if (Math.random() > 0.3) { while (displayIdx === wordIdx) displayIdx = Math.floor(Math.random() * colorMap.length); }
  return { word: colorMap[wordIdx].name, wordColorIndex: wordIdx, displayColorIndex: displayIdx };
}

export function StroopGame() {
  const { language, t } = useLanguage();
  const COLOR_MAP = language === "en" ? COLOR_MAP_EN : COLOR_MAP_KO;
  setFakeRankingLang(language);

  const [level, setLevelState] = useState(getLevel);
  const [phase, setPhase] = useState<"idle" | "playing" | "success" | "fail">("idle");
  const [round, setRound] = useState(() => generateRound(COLOR_MAP));
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [totalRounds, setTotalRounds] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const startTimeRef = useRef(0);
  const timerRef = useRef<number>(0);

  const roundCount = getRoundCount(level);
  const timePerRound = getTimePerRound(level);

  const nextRound = useCallback(() => { setRound(generateRound(COLOR_MAP)); startTimeRef.current = Date.now(); setTimeLeft(timePerRound); }, [timePerRound, COLOR_MAP]);

  const startGame = useCallback(() => {
    setCurrentIdx(0); setScore(0); setTotalRounds(getRoundCount(level)); setPhase("playing");
    setRound(generateRound(COLOR_MAP)); startTimeRef.current = Date.now(); setTimeLeft(getTimePerRound(level));
  }, [level, COLOR_MAP]);

  useEffect(() => {
    if (phase !== "playing") return;
    const id = window.setInterval(() => {
      const remaining = timePerRound - (Date.now() - startTimeRef.current);
      setTimeLeft(Math.max(0, remaining));
      if (remaining <= 0) handleAnswer(-1);
    }, 50);
    timerRef.current = id;
    return () => window.clearInterval(id);
  }, [phase, currentIdx, timePerRound]);

  const handleAnswer = (colorIndex: number) => {
    if (phase !== "playing") return;
    const correct = colorIndex === round.displayColorIndex;
    const newScore = correct ? score + 1 : score;
    const newIdx = currentIdx + 1;
    if (newIdx >= roundCount) {
      window.clearInterval(timerRef.current);
      if (newScore >= roundCount * 0.8) { setPhase("success"); const nl = level + 1; setLevelState(nl); setLevel(nl); }
      else setPhase("fail");
      setScore(newScore);
    } else { setScore(newScore); setCurrentIdx(newIdx); nextRound(); }
  };

  const reset = () => setPhase("idle");

  return (
    <article className="border-b border-border px-4 py-5">
      <div className="flex gap-3">
        <div className="text-3xl pt-1 select-none">🌈</div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-medium px-2 py-0.5 rounded-full border border-accent/30 bg-accent/10 text-accent">{t("감각 게임", "Sensory Game")}</span>
            <span className="text-xs text-muted-foreground">Lv.{level}</span>
          </div>
          <h2 className="font-display font-semibold text-base text-foreground mb-1">{t("스트룹 테스트", "Stroop Test")}</h2>
          <p className="text-xs text-muted-foreground mb-3">
            {t(`글씨의 색깔을 고르세요, 내용을 무시하세요! (${roundCount}문제, 80%이상 통과)`,
              `Pick the COLOR of the text, ignore the word! (${roundCount} rounds, 80%+ to pass)`)}
          </p>

          {phase === "idle" && (
            <button onClick={startGame} className="flex items-center gap-2 text-sm px-4 py-2.5 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors">
              <Zap className="w-4 h-4" /> {t("시작하기", "Start")}
            </button>
          )}

          {phase === "playing" && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-muted-foreground">{currentIdx + 1}/{roundCount}</span>
                <span className={cn("text-xs font-mono font-bold", timeLeft < 1000 ? "text-destructive" : "text-primary")}>{(timeLeft / 1000).toFixed(1)}s</span>
              </div>
              <div className="text-center py-6 mb-3 rounded-lg bg-secondary/30 border border-border">
                <p className={cn("text-4xl font-black", COLOR_MAP[round.displayColorIndex].css)}>{round.word}</p>
                <p className="text-[10px] text-muted-foreground/50 mt-2">{t("↑ 이 글씨의 색깔은?", "↑ What color is this text?")}</p>
              </div>
              <div className="grid grid-cols-5 gap-1.5">
                {COLOR_MAP.map((color, i) => (
                  <button key={i} onClick={() => handleAnswer(i)} className={cn("py-2 rounded-lg text-xs font-medium border border-border transition-all hover:scale-95", color.css, "bg-secondary/50 hover:bg-secondary")}>
                    {color.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {phase === "success" && (() => {
            const accuracy = score / roundCount;
            const ranking = getFakeRanking(accuracy >= 0.95 ? "good" : "mid");
            return (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-green-400">
                  <Trophy className="w-4 h-4" />
                  <span className="font-medium">{t(`통과! ${score}/${roundCount} 정답 🎉`, `Passed! ${score}/${roundCount} correct 🎉`)}</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-primary/5 border border-primary/20">
                  <Users className="w-3.5 h-3.5 text-primary" />
                  <span className="text-xs text-foreground font-medium">{formatRanking(ranking)}</span>
                </div>
                <p className="text-xs text-muted-foreground italic">"{ranking.taunt}"</p>
                <p className="text-xs text-muted-foreground">
                  {t(`다음 레벨: ${getRoundCount(level)}문제, ${(getTimePerRound(level) / 1000).toFixed(1)}초 제한`,
                    `Next level: ${getRoundCount(level)} rounds, ${(getTimePerRound(level) / 1000).toFixed(1)}s limit`)}
                </p>
                <button onClick={reset} className="flex items-center gap-2 text-xs px-3 py-1.5 rounded-lg border border-border text-muted-foreground hover:text-foreground transition-colors">
                  <RotateCcw className="w-3 h-3" /> {t("다음 도전", "Next challenge")}
                </button>
              </div>
            );
          })()}

          {phase === "fail" && (() => {
            const ranking = getFakeRanking("bad");
            return (
              <div className="space-y-3">
                <p className="text-sm text-destructive font-medium">
                  {t(`${score}/${roundCount} — 80% 이상 맞춰야 통과!`, `${score}/${roundCount} — Need 80%+ to pass!`)}
                </p>
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-destructive/5 border border-destructive/20">
                  <Users className="w-3.5 h-3.5 text-destructive" />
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
