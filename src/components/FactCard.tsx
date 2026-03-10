import { Fact, categoryLabels } from "@/data/facts";
import { Heart, Share2, Bookmark } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const categoryColorMap: Record<string, string> = {
  science: "bg-category-science/15 text-category-science border-category-science/30",
  history: "bg-category-history/15 text-category-history border-category-history/30",
  psychology: "bg-category-psychology/15 text-category-psychology border-category-psychology/30",
  nature: "bg-category-nature/15 text-category-nature border-category-nature/30",
  tech: "bg-category-tech/15 text-category-tech border-category-tech/30",
  language: "bg-category-language/15 text-category-language border-category-language/30",
};

export function FactCard({ fact }: { fact: Fact }) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [likeCount, setLikeCount] = useState(Math.floor(Math.random() * 200) + 10);

  return (
    <article className="border-b border-border px-4 py-5 sm:px-6 transition-colors hover:bg-secondary/30">
      <div className="flex gap-3">
        <div className="text-3xl pt-1 select-none">{fact.emoji}</div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span
              className={cn(
                "text-xs font-medium px-2 py-0.5 rounded-full border",
                categoryColorMap[fact.category]
              )}
            >
              {categoryLabels[fact.category]}
            </span>
            <span className="text-xs text-muted-foreground">#{fact.id}</span>
          </div>

          <h2 className="font-display font-semibold text-base sm:text-lg text-foreground mb-2 leading-snug">
            {fact.title}
          </h2>

          <p className="text-sm text-muted-foreground leading-relaxed">
            {fact.content}
          </p>

          <div className="flex items-center gap-6 mt-4">
            <button
              onClick={() => {
                setLiked(!liked);
                setLikeCount((c) => (liked ? c - 1 : c + 1));
              }}
              className={cn(
                "flex items-center gap-1.5 text-xs transition-colors",
                liked ? "text-red-400" : "text-muted-foreground hover:text-red-400"
              )}
            >
              <Heart className={cn("w-4 h-4", liked && "fill-current")} />
              <span>{likeCount}</span>
            </button>

            <button
              onClick={() => setSaved(!saved)}
              className={cn(
                "flex items-center gap-1.5 text-xs transition-colors",
                saved ? "text-primary" : "text-muted-foreground hover:text-primary"
              )}
            >
              <Bookmark className={cn("w-4 h-4", saved && "fill-current")} />
              <span>{saved ? "저장됨" : "저장"}</span>
            </button>

            <button
              onClick={() => {
                navigator.clipboard.writeText(`${fact.title}\n\n${fact.content}`);
              }}
              className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              <Share2 className="w-4 h-4" />
              <span>공유</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
