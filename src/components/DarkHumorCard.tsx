import { DarkHumorItem } from "@/data/mixed-content";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Eye } from "lucide-react";

export function DarkHumorCard({ item }: { item: DarkHumorItem }) {
  const [revealed, setRevealed] = useState(false);

  return (
    <article className="border-b border-border px-4 py-5 sm:px-6">
      <div className="flex gap-3">
        <div className="text-3xl pt-1 select-none">{item.emoji}</div>
        <div className="flex-1 min-w-0">
          <span className="text-xs font-medium px-2 py-0.5 rounded-full border border-destructive/30 bg-destructive/10 text-destructive">
            블랙유머
          </span>

          <p className="font-display font-semibold text-base sm:text-lg text-foreground mt-2 mb-3 leading-snug">
            {item.setup}
          </p>

          {!revealed ? (
            <button
              onClick={() => setRevealed(true)}
              className="flex items-center gap-2 text-sm px-4 py-2 rounded-lg border border-border text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all"
            >
              <Eye className="w-4 h-4" />
              펀치라인 보기
            </button>
          ) : (
            <div className="space-y-3">
              <p className="text-sm text-foreground leading-relaxed bg-destructive/5 rounded-lg px-3 py-2.5 border border-destructive/10">
                {item.punchline}
              </p>
              {item.funFact && (
                <p className="text-xs text-muted-foreground leading-relaxed pl-3 border-l-2 border-border">
                  💡 {item.funFact}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
