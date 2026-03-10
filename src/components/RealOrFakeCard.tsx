import { RealOrFakeItem } from "@/data/mixed-content";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function RealOrFakeCard({ item }: { item: RealOrFakeItem }) {
  const [selected, setSelected] = useState<number | null>(null);
  const answered = selected !== null;
  const isCorrect = selected === item.realIndex;

  const statements = [item.statementA, item.statementB];

  return (
    <article className="border-b border-border px-4 py-5 sm:px-6">
      <div className="flex gap-3">
        <div className="text-3xl pt-1 select-none">{item.emoji}</div>
        <div className="flex-1 min-w-0">
          <span className="text-xs font-medium px-2 py-0.5 rounded-full border border-category-history/30 bg-category-history/10 text-category-history">
            이거 실화?
          </span>

          <h2 className="font-display font-semibold text-base text-foreground mt-2 mb-3 leading-snug">
            둘 중 진짜는? 🤔
          </h2>

          <div className="grid gap-2">
            {statements.map((s, i) => (
              <button
                key={i}
                onClick={() => !answered && setSelected(i)}
                disabled={answered}
                className={cn(
                  "text-left text-sm px-3 py-3 rounded-lg border transition-all",
                  answered && i === item.realIndex
                    ? "border-green-500/50 bg-green-500/10 text-green-400"
                    : answered && i === selected
                      ? "border-red-500/50 bg-red-500/10 text-red-400 line-through opacity-70"
                      : answered
                        ? "border-border text-muted-foreground opacity-50"
                        : "border-border text-foreground hover:border-primary/40 hover:bg-primary/5 cursor-pointer"
                )}
              >
                <span className="font-medium mr-2">{i === 0 ? "A" : "B"}.</span>
                {s}
              </button>
            ))}
          </div>

          {answered && (
            <div className={cn(
              "mt-3 text-sm leading-relaxed p-3 rounded-lg",
              isCorrect ? "bg-green-500/5 text-green-300/90" : "bg-red-500/5 text-red-300/90"
            )}>
              <span className="font-medium">{isCorrect ? "맞았어요! ✅" : "틀렸어요! ❌"}</span>{" "}
              {item.explanation}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
