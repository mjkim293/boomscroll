import { QuizItem } from "@/data/mixed-content";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { CheckCircle2, XCircle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export function QuizCard({ item }: { item: QuizItem }) {
  const [selected, setSelected] = useState<number | null>(null);
  const isCorrect = selected === item.answerIndex;
  const answered = selected !== null;
  const { t } = useLanguage();

  return (
    <article className="border-b border-border px-4 py-5">
      <div className="flex gap-3">
        <div className="text-3xl pt-1 select-none">{item.emoji}</div>
        <div className="flex-1 min-w-0">
          <span className="text-xs font-medium px-2 py-0.5 rounded-full border border-primary/30 bg-primary/10 text-primary">
            {t("퀴즈", "Quiz")}
          </span>

          <h2 className="font-display font-semibold text-base sm:text-lg text-foreground mt-2 mb-3 leading-snug">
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
                        : "border-border text-foreground hover:border-primary/40 hover:bg-primary/5 cursor-pointer"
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
              <span className="font-medium">{isCorrect ? t("정답! 🎉", "Correct! 🎉") : t("오답 😅", "Wrong 😅")}</span>{" "}
              {item.explanation}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
