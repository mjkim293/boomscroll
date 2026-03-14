import { MysticalItem } from "@/data/mixed-content";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Sparkles, ChevronDown } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const systemColors: Record<string, string> = {
  "점성술": "border-purple-500/30 bg-purple-500/10 text-purple-400",
  "주역": "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
  "타로": "border-indigo-500/30 bg-indigo-500/10 text-indigo-400",
  "수비학": "border-amber-500/30 bg-amber-500/10 text-amber-400",
  "풍수": "border-teal-500/30 bg-teal-500/10 text-teal-400",
  "명리학": "border-rose-500/30 bg-rose-500/10 text-rose-400",
  "Astrology": "border-purple-500/30 bg-purple-500/10 text-purple-400",
  "I Ching": "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
  "Tarot": "border-indigo-500/30 bg-indigo-500/10 text-indigo-400",
  "Numerology": "border-amber-500/30 bg-amber-500/10 text-amber-400",
  "Feng Shui": "border-teal-500/30 bg-teal-500/10 text-teal-400",
  "Four Pillars": "border-rose-500/30 bg-rose-500/10 text-rose-400",
};

export function MysticalCard({ item }: { item: MysticalItem }) {
  const [showInsight, setShowInsight] = useState(false);
  const { t } = useLanguage();

  return (
    <article className="border-b border-border px-4 py-5">
      <div className="flex gap-3">
        <div className="text-3xl pt-1 select-none">{item.emoji}</div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span className={cn("text-xs font-medium px-2 py-0.5 rounded-full border", systemColors[item.system] || "border-border text-muted-foreground")}>
              {item.system}
            </span>
            <Sparkles className="w-3 h-3 text-primary/60" />
          </div>

          <h2 className="font-display font-semibold text-base sm:text-lg text-foreground mb-2 leading-snug">{item.title}</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">{item.content}</p>

          <button onClick={() => setShowInsight(!showInsight)} className="mt-3 text-xs flex items-center gap-1 text-primary/70 hover:text-primary transition-colors">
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
