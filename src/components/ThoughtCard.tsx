import { ThoughtItem } from "@/data/mixed-content";
import { MessageCircle } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function ThoughtCard({ item }: { item: ThoughtItem }) {
  const [showContext, setShowContext] = useState(false);

  return (
    <article className="border-b border-border px-4 py-5 sm:px-6">
      <div className="flex gap-3">
        <div className="text-3xl pt-1 select-none">{item.emoji}</div>
        <div className="flex-1 min-w-0">
          <span className="text-xs font-medium px-2 py-0.5 rounded-full border border-category-psychology/30 bg-category-psychology/10 text-category-psychology">
            생각의 불씨
          </span>

          <h2 className="font-display font-semibold text-base sm:text-lg text-foreground mt-2 mb-2 leading-snug">
            {item.question}
          </h2>

          <button
            onClick={() => setShowContext(!showContext)}
            className={cn(
              "text-xs flex items-center gap-1 transition-colors",
              showContext ? "text-foreground" : "text-muted-foreground hover:text-foreground"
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
        </div>
      </div>
    </article>
  );
}
