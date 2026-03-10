import { HieroglyphQuizItem } from "@/data/hieroglyphs";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { CheckCircle2, XCircle, Eye } from "lucide-react";

export function HieroglyphQuizCard({ item }: { item: HieroglyphQuizItem }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [showBreakdown, setShowBreakdown] = useState(false);
  const answered = selected !== null;
  const isCorrect = selected === item.answerIndex;

  return (
    <article className="border-b border-border px-4 py-5">
      <div className="flex gap-3">
        <div className="text-3xl pt-1 select-none">{item.emoji}</div>
        <div className="flex-1 min-w-0">
          <span className="text-xs font-medium px-2 py-0.5 rounded-full border border-yellow-600/30 bg-yellow-600/10 text-yellow-500">
            상형문자 해독
          </span>

          {/* Hieroglyph display */}
          <div className="mt-3 rounded-lg border border-yellow-600/20 bg-yellow-600/5 p-4 text-center">
            <p className="text-4xl tracking-[0.3em] select-text leading-relaxed">
              {item.hieroglyphs}
            </p>
            <p className="text-xs text-muted-foreground mt-2 italic">{item.hint}</p>
          </div>

          <h2 className="font-display font-semibold text-base text-foreground mt-3 mb-3 leading-snug">
            {item.question}
          </h2>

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
            <div className="mt-3 space-y-2">
              <div className={cn(
                "text-sm leading-relaxed p-3 rounded-lg",
                isCorrect ? "bg-green-500/5 text-green-300/90" : "bg-red-500/5 text-red-300/90"
              )}>
                <span className="font-medium">{isCorrect ? "정답! 🎉" : "오답 😅"}</span>{" "}
                {item.explanation}
              </div>

              <button
                onClick={() => setShowBreakdown(!showBreakdown)}
                className="text-xs flex items-center gap-1 text-primary/70 active:text-primary"
              >
                <Eye className="w-3 h-3" />
                {showBreakdown ? "분석 숨기기" : "🔍 글자별 분석 보기"}
              </button>

              {showBreakdown && (
                <div className="bg-secondary/50 rounded-lg px-3 py-2.5 space-y-1.5">
                  {item.breakdown.map((b, i) => (
                    <div key={i} className="flex items-center gap-3 text-xs">
                      <span className="text-2xl select-text">{b.symbol}</span>
                      <span className="text-muted-foreground">→ {b.value}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
