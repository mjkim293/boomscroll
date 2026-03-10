import { Fact, categoryLabels } from "@/data/facts";
import { Heart, Share2, Bookmark, ChevronDown, ExternalLink, BookOpen } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { InAppBrowser } from "@/components/InAppBrowser";
import { WikiKeyword } from "@/components/WikiKeyword";

const categoryColorMap: Record<string, string> = {
  science: "bg-category-science/15 text-category-science border-category-science/30",
  history: "bg-category-history/15 text-category-history border-category-history/30",
  psychology: "bg-category-psychology/15 text-category-psychology border-category-psychology/30",
  nature: "bg-category-nature/15 text-category-nature border-category-nature/30",
  tech: "bg-category-tech/15 text-category-tech border-category-tech/30",
  language: "bg-category-language/15 text-category-language border-category-language/30",
};

export function FactCard({ fact, isReshow }: { fact: Fact; isReshow?: boolean }) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [likeCount, setLikeCount] = useState(Math.floor(Math.random() * 200) + 10);
  const [showDeepDive, setShowDeepDive] = useState(false);
  const [browserUrl, setBrowserUrl] = useState<string | null>(null);

  return (
    <>
      <article className={cn("border-b border-border px-4 py-5 transition-colors active:bg-secondary/30", isReshow && "bg-primary/[0.02] border-l-2 border-l-primary/30")}>
        {isReshow && (
          <div className="flex items-center gap-1.5 mb-2 ml-10">
            <span className="text-[10px] font-medium px-2 py-0.5 rounded-full border border-primary/30 bg-primary/10 text-primary">
              📖 복습 카드 — 다시 한번 읽어보세요!
            </span>
          </div>
        )}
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

            <h2 className="font-display font-semibold text-base text-foreground mb-2 leading-snug">
              {fact.title}
            </h2>

            <p className="text-sm text-muted-foreground leading-relaxed">
              {fact.content}
            </p>

            {/* 키워드 위키 링크 */}
            {fact.keywords && fact.keywords.length > 0 && (
              <div className="flex flex-wrap gap-x-3 gap-y-1 mt-2">
                {fact.keywords.map((kw, i) => (
                  <span key={i} className="text-xs">
                    🔗 <WikiKeyword keyword={kw.wikiKey || kw.word} label={kw.word} />
                  </span>
                ))}
              </div>
            )}

            {/* Deep Dive 펼침 영역 */}
            {fact.deepDive && (
              <div className="mt-3">
                <button
                  onClick={() => setShowDeepDive(!showDeepDive)}
                  className="text-xs flex items-center gap-1 text-primary/70 active:text-primary transition-colors"
                >
                  <ChevronDown className={cn("w-3 h-3 transition-transform", showDeepDive && "rotate-180")} />
                  {showDeepDive ? "접기" : "🔬 더 깊이 알아보기"}
                </button>

                {showDeepDive && (
                  <div className="mt-2 space-y-2">
                    <p className="text-xs text-muted-foreground leading-relaxed bg-secondary/50 rounded-lg px-3 py-2.5">
                      {fact.deepDive}
                    </p>

                    {fact.sourceUrl && (
                      <button
                        onClick={() => setBrowserUrl(fact.sourceUrl!)}
                        className="flex items-center gap-1.5 text-xs text-primary/60 active:text-primary transition-colors"
                      >
                        <ExternalLink className="w-3 h-3" />
                        <span className="underline underline-offset-2">{fact.sourceLabel || "자세히 읽기"}</span>
                      </button>
                    )}

                    {fact.book && (
                      <div className="flex items-start gap-2.5 bg-secondary/30 border border-border/50 rounded-lg px-3 py-2.5">
                        <BookOpen className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium text-foreground leading-snug">
                            📚 {fact.book.title}
                          </p>
                          <p className="text-[10px] text-muted-foreground mt-0.5">
                            {fact.book.author}
                          </p>
                          <p className="text-[10px] text-muted-foreground/70 mt-1 leading-relaxed">
                            {fact.book.description}
                          </p>
                          {fact.book.affiliateUrl && (
                            <button
                              onClick={() => window.open(fact.book!.affiliateUrl, "_blank")}
                              className="mt-1.5 text-[10px] text-accent active:text-accent/70 underline underline-offset-2"
                            >
                              이 책 보러가기 →
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            <div className="flex items-center gap-6 mt-4">
              <button
                onClick={() => {
                  setLiked(!liked);
                  setLikeCount((c) => (liked ? c - 1 : c + 1));
                }}
                className={cn(
                  "flex items-center gap-1.5 text-xs transition-colors",
                  liked ? "text-red-400" : "text-muted-foreground active:text-red-400"
                )}
              >
                <Heart className={cn("w-4 h-4", liked && "fill-current")} />
                <span>{likeCount}</span>
              </button>

              <button
                onClick={() => setSaved(!saved)}
                className={cn(
                  "flex items-center gap-1.5 text-xs transition-colors",
                  saved ? "text-primary" : "text-muted-foreground active:text-primary"
                )}
              >
                <Bookmark className={cn("w-4 h-4", saved && "fill-current")} />
                <span>{saved ? "저장됨" : "저장"}</span>
              </button>

              <button
                onClick={() => {
                  navigator.clipboard.writeText(`${fact.title}\n\n${fact.content}`);
                }}
                className="flex items-center gap-1.5 text-xs text-muted-foreground active:text-foreground transition-colors"
              >
                <Share2 className="w-4 h-4" />
                <span>공유</span>
              </button>
            </div>
          </div>
        </div>
      </article>

      {browserUrl && (
        <InAppBrowser
          url={browserUrl}
          title={fact.sourceLabel}
          onClose={() => setBrowserUrl(null)}
        />
      )}
    </>
  );
}
