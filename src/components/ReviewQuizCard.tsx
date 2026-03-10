import { useState, useEffect } from "react";
import { ReviewQuiz } from "@/hooks/useReviewSystem";
import { cn } from "@/lib/utils";
import { RotateCcw, Sparkles, X } from "lucide-react";

interface ReviewQuizCardProps {
  quiz: ReviewQuiz;
  onCorrect: (quiz: ReviewQuiz) => void;
  onWrong: (quiz: ReviewQuiz) => void;
  honorificTitle: string;
}

export function ReviewQuizCard({ quiz, onCorrect, onWrong, honorificTitle }: ReviewQuizCardProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [animateIn, setAnimateIn] = useState(false);
  const isCorrect = selected === quiz.correctAnswer;

  useEffect(() => {
    const t = setTimeout(() => setAnimateIn(true), 50);
    return () => clearTimeout(t);
  }, []);

  const handleSelect = (answer: string) => {
    if (showResult) return;
    setSelected(answer);
    setShowResult(true);

    setTimeout(() => {
      if (answer === quiz.correctAnswer) {
        onCorrect(quiz);
      } else {
        onWrong(quiz);
      }
    }, 2500);
  };

  return (
    <article
      className={cn(
        "border-b border-primary/20 px-4 py-5 bg-gradient-to-br from-primary/[0.03] to-accent/[0.03] transition-all duration-500",
        animateIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      )}
    >
      <div className="flex gap-3">
        <div className="text-3xl pt-1 select-none">
          <RotateCcw className="w-7 h-7 text-primary/60" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-medium px-2 py-0.5 rounded-full border border-primary/30 bg-primary/10 text-primary">
              🧠 잠깐, 이거 기억나?
            </span>
            <span className="text-[10px] text-muted-foreground">아까 스쳐간 그 내용</span>
          </div>

          <h3 className="font-display font-semibold text-sm text-foreground mb-3 leading-snug">
            {quiz.question}
          </h3>

          <div className="space-y-2">
            {quiz.allAnswers.map((answer, i) => {
              const isThis = selected === answer;
              const isRight = answer === quiz.correctAnswer;

              return (
                <button
                  key={i}
                  onClick={() => handleSelect(answer)}
                  disabled={showResult}
                  className={cn(
                    "w-full text-left text-sm px-3 py-2.5 rounded-xl border transition-all",
                    showResult
                      ? isRight
                        ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-400"
                        : isThis
                          ? "border-destructive/50 bg-destructive/10 text-destructive line-through"
                          : "border-border/50 text-muted-foreground/50"
                      : "border-border text-foreground active:border-primary/50 active:bg-primary/5"
                  )}
                >
                  <span className="mr-2 text-xs text-muted-foreground">
                    {String.fromCharCode(65 + i)}.
                  </span>
                  {answer}
                </button>
              );
            })}
          </div>

          {showResult && (
            <div
              className={cn(
                "mt-3 rounded-xl px-3 py-3 text-xs leading-relaxed transition-all duration-500",
                isCorrect
                  ? "bg-emerald-500/10 border border-emerald-500/20"
                  : "bg-destructive/5 border border-destructive/20"
              )}
            >
              {isCorrect ? (
                <div>
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="font-semibold text-emerald-400">정답! 🎉</span>
                  </div>
                  <p className="text-muted-foreground">
                    당신의 새 호칭: <span className="text-primary font-medium">"{honorificTitle}"</span>
                  </p>
                </div>
              ) : (
                <div>
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <X className="w-3.5 h-3.5 text-destructive" />
                    <span className="font-semibold text-destructive">아쉽네요!</span>
                  </div>
                  <p className="text-muted-foreground">
                    이 카드가 곧 다시 나타날 거예요. 한 번 더 읽어보세요! 📖
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
