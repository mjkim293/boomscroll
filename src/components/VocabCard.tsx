import { VocabItem } from "@/data/mixed-content";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { BookOpen, ChevronDown } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export function VocabCard({ item }: { item: VocabItem }) {
  const [expanded, setExpanded] = useState(false);
  const { t } = useLanguage();

  return (
    <article className="border-b border-border px-4 py-5">
      <div className="flex gap-3">
        <div className="text-3xl pt-1 select-none">📖</div>
        <div className="flex-1 min-w-0">
          <span className="text-xs font-medium px-2 py-0.5 rounded-full border border-category-language/30 bg-category-language/10 text-category-language">
            {t("오늘의 단어", "Word of the Day")}
          </span>

          <h2 className="font-display font-bold text-xl sm:text-2xl text-foreground mt-2 leading-snug">{item.word}</h2>
          <p className="text-xs text-muted-foreground mt-0.5 font-mono">{item.pronunciation}</p>
          <p className="text-sm text-foreground mt-2">{item.meaning}</p>

          <div className="mt-3 bg-secondary/50 rounded-lg px-3 py-2.5">
            <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
              <BookOpen className="w-3 h-3" /> {t("예문", "Example")}
            </p>
            <p className="text-sm text-foreground italic">"{item.example}"</p>
          </div>

          {item.origin && (
            <button onClick={() => setExpanded(!expanded)} className="mt-2 text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors">
              <ChevronDown className={cn("w-3 h-3 transition-transform", expanded && "rotate-180")} />
              {t("어원 보기", "View etymology")}
            </button>
          )}

          {expanded && item.origin && (
            <p className="mt-1 text-xs text-muted-foreground leading-relaxed pl-4 border-l-2 border-border">{item.origin}</p>
          )}
        </div>
      </div>
    </article>
  );
}
