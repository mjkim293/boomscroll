import { MinorKnowledgeItem } from "@/data/minor-knowledge";
import { fieldColors } from "@/data/minor-fields";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { getLocalizedFieldLabels } from "@/data/localized-data";

export function MinorKnowledgeCard({ item }: { item: MinorKnowledgeItem }) {
  const [showInsight, setShowInsight] = useState(false);
  const { language, t } = useLanguage();
  const localizedFields = getLocalizedFieldLabels(language);

  return (
    <article className="border-b border-border px-4 py-5">
      <div className="flex gap-3">
        <div className="text-3xl pt-1 select-none">{item.emoji}</div>
        <div className="flex-1 min-w-0">
          <span className={cn("text-xs font-medium px-2 py-0.5 rounded-full border", fieldColors[item.field])}>
            {localizedFields[item.field] || item.field}
          </span>

          <h2 className="font-display font-semibold text-base text-foreground mt-2 mb-2 leading-snug">{item.title}</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">{item.content}</p>

          <button onClick={() => setShowInsight(!showInsight)} className="mt-3 text-xs flex items-center gap-1 text-primary/70 active:text-primary transition-colors">
            <ChevronDown className={cn("w-3 h-3 transition-transform", showInsight && "rotate-180")} />
            {showInsight ? t("과학적 시각 숨기기", "Hide scientific view") : t("🔬 과학적 시각 보기", "🔬 Scientific perspective")}
          </button>

          {showInsight && (
            <p className="mt-2 text-xs text-muted-foreground leading-relaxed bg-secondary/50 rounded-lg px-3 py-2.5">{item.insight}</p>
          )}
        </div>
      </div>
    </article>
  );
}
