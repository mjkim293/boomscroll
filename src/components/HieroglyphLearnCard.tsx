import { HieroglyphLearnItem } from "@/data/hieroglyphs";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export function HieroglyphLearnCard({ item }: { item: HieroglyphLearnItem }) {
  const [showFact, setShowFact] = useState(false);
  const { t } = useLanguage();

  return (
    <article className="border-b border-border px-4 py-5">
      <div className="flex gap-3">
        <div className="text-3xl pt-1 select-none">{item.emoji}</div>
        <div className="flex-1 min-w-0">
          <span className="text-xs font-medium px-2 py-0.5 rounded-full border border-yellow-600/30 bg-yellow-600/10 text-yellow-500">
            {t("상형문자 배우기", "Learn Hieroglyphs")}
          </span>

          <h2 className="font-display font-semibold text-base text-foreground mt-2 mb-3 leading-snug">{item.title}</h2>

          <div className="grid grid-cols-2 gap-2">
            {item.glyphs.map((g, i) => (
              <div key={i} className="border border-yellow-600/20 bg-yellow-600/5 rounded-lg p-3 text-center">
                <div className="text-4xl mb-1 select-text">{g.symbol}</div>
                <div className="text-sm font-semibold text-foreground">{g.sound}</div>
                <div className="text-xs text-muted-foreground mt-0.5 leading-snug">{g.meaning}</div>
              </div>
            ))}
          </div>

          <button onClick={() => setShowFact(!showFact)} className="mt-3 text-xs flex items-center gap-1 text-primary/70 active:text-primary transition-colors">
            <ChevronDown className={cn("w-3 h-3 transition-transform", showFact && "rotate-180")} />
            {showFact ? t("숨기기", "Hide") : t("💡 알고 계셨나요?", "💡 Did you know?")}
          </button>

          {showFact && (
            <p className="mt-2 text-xs text-muted-foreground leading-relaxed bg-secondary/50 rounded-lg px-3 py-2.5">{item.funFact}</p>
          )}
        </div>
      </div>
    </article>
  );
}
