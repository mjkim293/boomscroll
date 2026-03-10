import { QuoteItem } from "@/data/mixed-content";
import { Heart } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function QuoteCard({ item }: { item: QuoteItem }) {
  const [liked, setLiked] = useState(false);

  return (
    <article className="border-b border-border px-4 py-5 sm:px-6">
      <div className="flex gap-3">
        <div className="text-3xl pt-1 select-none">{item.emoji}</div>
        <div className="flex-1 min-w-0">
          <span className="text-xs font-medium px-2 py-0.5 rounded-full border border-accent/30 bg-accent/10 text-accent">
            명언
          </span>

          <blockquote className="font-display font-semibold text-lg sm:text-xl text-foreground mt-3 mb-3 leading-snug italic">
            "{item.text}"
          </blockquote>

          <p className="text-sm text-muted-foreground">
            — {item.author}{item.authorInfo ? `, ${item.authorInfo}` : ""}
          </p>

          <button
            onClick={() => setLiked(!liked)}
            className={cn(
              "mt-3 flex items-center gap-1.5 text-xs transition-colors",
              liked ? "text-red-400" : "text-muted-foreground hover:text-red-400"
            )}
          >
            <Heart className={cn("w-4 h-4", liked && "fill-current")} />
            <span>{liked ? "좋아요" : "좋아요"}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
