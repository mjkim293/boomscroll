import { NovelQuizItem } from "@/data/art-literature";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { CheckCircle2, XCircle } from "lucide-react";

export function NovelQuizCard({ item }: { item: NovelQuizItem }) {
  const [selected, setSelected] = useState<number | null>(null);
  const answered = selected !== null;
  const isCorrect = selected === item.answerIndex;

  const quizTypeLabel: Record<string, string> = {
    firstLine: "첫 문장 맞추기",
    character: "캐릭터 퀴즈",
    plot: "줄거리 퀴즈",
    author: "작가 퀴즈",
    trivia: "문학 트리비아",
  };

  return (
    <article className="border-b border-border px-4 py-5">
      <div className="flex gap-3">
        <div className="text-3xl pt-1 select-none">{item.emoji}</div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-medium px-2 py-0.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-400">
              문학 퀴즈
            </span>
            <span className="text-xs text-muted-foreground">
              {quizTypeLabel[item.quizType]}
            </span>
          </div>

          <h2 className="font-display font-semibold text-base text-foreground mt-2 mb-2 leading-snug">
            {item.question}
          </h2>

          {item.hint && (
            <p className="text-xs text-muted-foreground mb-3 italic">
              힌트: {item.hint}
            </p>
          )}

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
