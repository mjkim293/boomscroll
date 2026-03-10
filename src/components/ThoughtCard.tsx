import { ThoughtItem } from "@/data/mixed-content";
import { MessageCircle, ChevronDown, ThumbsUp, ThumbsDown, BookOpen } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function ThoughtCard({ item }: { item: ThoughtItem }) {
  const [showContext, setShowContext] = useState(false);
  const [showDebate, setShowDebate] = useState(false);

  const proPoints = item.debate?.filter(d => d.side === "pro") ?? [];
  const conPoints = item.debate?.filter(d => d.side === "con") ?? [];

  return (
    <article className="border-b border-border px-4 py-5">
      <div className="flex gap-3">
        <div className="text-3xl pt-1 select-none">{item.emoji}</div>
        <div className="flex-1 min-w-0">
          <span className="text-xs font-medium px-2 py-0.5 rounded-full border border-category-psychology/30 bg-category-psychology/10 text-category-psychology">
            생각의 불씨
          </span>

          <h2 className="font-display font-semibold text-base sm:text-lg text-foreground mt-2 mb-2 leading-snug">
            {item.question}
          </h2>

          {/* 맥락 버튼 */}
          <button
            onClick={() => setShowContext(!showContext)}
            className={cn(
              "text-xs flex items-center gap-1 transition-colors",
              showContext ? "text-foreground" : "text-muted-foreground active:text-foreground"
            )}
          >
            <MessageCircle className="w-3.5 h-3.5" />
            {showContext ? "맥락 숨기기" : "맥락 보기"}
          </button>

          {showContext && (
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed bg-secondary/30 rounded-lg px-3 py-2.5">
              {item.context}
            </p>
          )}

          {/* 찬반 논쟁 */}
          {item.debate && item.debate.length > 0 && (
            <div className="mt-3">
              <button
                onClick={() => setShowDebate(!showDebate)}
                className="text-xs flex items-center gap-1 text-primary/70 active:text-primary transition-colors"
              >
                <ChevronDown className={cn("w-3 h-3 transition-transform", showDebate && "rotate-180")} />
                {showDebate ? "접기" : "⚔️ 찬반 논쟁 보기"}
              </button>

              {showDebate && (
                <div className="mt-3 space-y-3">
                  {/* 찬성 */}
                  {proPoints.map((point, i) => (
                    <div key={`pro-${i}`} className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 px-3 py-2.5">
                      <div className="flex items-center gap-1.5 mb-1.5">
                        <ThumbsUp className="w-3.5 h-3.5 text-emerald-500" />
                        <span className="text-xs font-semibold text-emerald-500">찬성</span>
                        <span className="text-xs font-medium text-foreground ml-1">"{point.argument}"</span>
                      </div>
                      <p className="text-[11px] text-muted-foreground leading-relaxed pl-5">
                        📎 {point.evidence}
                      </p>
                    </div>
                  ))}

                  {/* 반대 */}
                  {conPoints.map((point, i) => (
                    <div key={`con-${i}`} className="rounded-lg border border-rose-500/20 bg-rose-500/5 px-3 py-2.5">
                      <div className="flex items-center gap-1.5 mb-1.5">
                        <ThumbsDown className="w-3.5 h-3.5 text-rose-500" />
                        <span className="text-xs font-semibold text-rose-500">반대</span>
                        <span className="text-xs font-medium text-foreground ml-1">"{point.argument}"</span>
                      </div>
                      <p className="text-[11px] text-muted-foreground leading-relaxed pl-5">
                        📎 {point.evidence}
                      </p>
                    </div>
                  ))}

                  <p className="text-[10px] text-muted-foreground/50 text-center pt-1">
                    당신은 어느 쪽인가요? 🤔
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
