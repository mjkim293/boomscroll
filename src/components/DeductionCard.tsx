import { DeductionItem } from "@/data/minor-knowledge";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { CheckCircle2, XCircle, Eye, ChevronDown } from "lucide-react";

export function DeductionCard({ item }: { item: DeductionItem }) {
  const [showClues, setShowClues] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const answered = selected !== null;
  const isCorrect = selected === item.answerIndex;

  return (
    <article className="border-b border-border px-4 py-5">
      <div className="flex gap-3">
        <div className="text-3xl pt-1 select-none">{item.emoji}</div>
        <div className="flex-1 min-w-0">
          <span className="text-xs font-medium px-2 py-0.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400">
            추리 퀴즈
          </span>

          <p className="font-display font-semibold text-base text-foreground mt-2 mb-2 leading-snug">
            {item.scenario}
          </p>

          {!answered && (
            <button
              onClick={() => setShowClues(!showClues)}
              className="mb-3 text-xs flex items-center gap-1 text-primary/70 active:text-primary transition-colors"
            >
              <Eye className="w-3 h-3" />
              {showClues ? "단서 숨기기" : "🔍 단서 보기"}
            </button>
          )}

          {showClues && !answered && (
            <div className="mb-3 space-y-1">
              {item.clues.map((clue, i) => (
                <p key={i} className="text-xs text-muted-foreground pl-3 border-l-2 border-primary/20">
                  💡 {clue}
                </p>
              ))}
            </div>
          )}

          <p className="text-sm text-foreground font-medium mb-3">{item.question}</p>

          <div className="grid gap-2">
            {item.options.map((opt, i) => (
              <button
                key={i}
                onClick={() => !answered && setSelected(i)}
                disabled={answered}
                className={cn(
                  "text-left text-sm px-3 py-2.5 rounded-lg border transition-all",
                  answered && i === item.answerIndex
                    ? "border-green-500/50 bg-green-500/10 text-green-400"
                    : answered && i === selected
                      ? "border-red-500/50 bg-red-500/10 text-red-400"
                      : answered
                        ? "border-border text-muted-foreground opacity-50"
                        : "border-border text-foreground active:border-primary/40 active:bg-primary/5"
                )}
              >
                <span className="flex items-center gap-2">
                  {answered && i === item.answerIndex && <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" />}
                  {answered && i === selected && i !== item.answerIndex && <XCircle className="w-4 h-4 text-red-400 shrink-0" />}
                  {opt}
                </span>
              </button>
            ))}
          </div>

          {answered && (
            <div className={cn(
              "mt-3 text-sm leading-relaxed p-3 rounded-lg",
              isCorrect ? "bg-green-500/5 text-green-300/90" : "bg-red-500/5 text-red-300/90"
            )}>
              <span className="font-medium">{isCorrect ? "정답! 🎉" : "오답 😅"}</span>{" "}
              {item.explanation}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
