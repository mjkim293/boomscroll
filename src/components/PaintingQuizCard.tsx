import { PaintingQuizItem } from "@/data/art-literature";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { CheckCircle2, XCircle, Eye } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export function PaintingQuizCard({ item }: { item: PaintingQuizItem }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [showDescription, setShowDescription] = useState(true);
  const answered = selected !== null;
  const isCorrect = selected === item.answerIndex;
  const { t } = useLanguage();

  const quizTypeLabel: Record<string, string> = {
    title: t("제목 맞추기", "Guess the title"),
    painter: t("화가 맞추기", "Guess the artist"),
    era: t("시대 맞추기", "Guess the era"),
    detail: t("디테일 퀴즈", "Detail quiz"),
    story: t("숨겨진 이야기", "Hidden story"),
  };

  return (
    <article className="border-b border-border px-4 py-5">
      <div className="flex gap-3">
        <div className="text-3xl pt-1 select-none">{item.emoji}</div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-medium px-2 py-0.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-400">
              {t("명화 퀴즈", "Art Quiz")}
            </span>
            <span className="text-xs text-muted-foreground">{quizTypeLabel[item.quizType]}</span>
          </div>

          <button onClick={() => setShowDescription(!showDescription)} className="mt-2 w-full text-left">
            <div className={cn("rounded-lg p-3 border transition-all border-violet-500/20 bg-violet-500/5")}>
              <div className="flex items-start gap-2">
                <Eye className="w-3.5 h-3.5 text-violet-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-medium text-violet-400 mb-1">{t("🎨 이 그림을 상상해보세요", "🎨 Imagine this painting")}</p>
                  {showDescription && <p className="text-sm text-muted-foreground leading-relaxed italic">"{item.imageDescription}"</p>}
                </div>
              </div>
            </div>
          </button>

          <h2 className="font-display font-semibold text-base text-foreground mt-3 mb-3 leading-snug">{item.question}</h2>

          <div className="grid gap-2">
            {item.options.map((opt, i) => (
              <button key={i} onClick={() => !answered && setSelected(i)} disabled={answered}
                className={cn(
                  "text-left text-sm px-3 py-2.5 rounded-lg border transition-all",
                  answered && i === item.answerIndex ? "border-green-500/50 bg-green-500/10 text-green-400"
                    : answered && i === selected ? "border-red-500/50 bg-red-500/10 text-red-400"
                      : answered ? "border-border text-muted-foreground opacity-50"
                        : "border-border text-foreground active:border-primary/40 active:bg-primary/5"
                )}>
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
              <div className={cn("text-sm leading-relaxed p-3 rounded-lg", isCorrect ? "bg-green-500/5 text-green-300/90" : "bg-red-500/5 text-red-300/90")}>
                <span className="font-medium">{isCorrect ? t("정답! 🎉", "Correct! 🎉") : t("오답 😅", "Wrong 😅")}</span>{" "}
                <span className="text-violet-300 font-medium">《{item.title}》</span> — {item.painter}, {item.year}
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed bg-secondary/50 rounded-lg px-3 py-2.5">💡 {item.funFact}</p>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
