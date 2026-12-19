import { Lightbulb, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Category, categoryEmojis } from "@/data/facts";
import { cn } from "@/lib/utils";
import { WikiSettings } from "@/components/WikiSettings";
import { LanguageToggle } from "@/components/LanguageToggle";
import { useLanguage } from "@/contexts/LanguageContext";
import { getLocalizedCategoryLabels } from "@/data/localized-data";
import type { AffinityLevel } from "@/hooks/useDevAffinity";

const categoryColorMap: Record<string, string> = {
  science: "border-category-science/50 text-category-science bg-category-science/10",
  history: "border-category-history/50 text-category-history bg-category-history/10",
  psychology: "border-category-psychology/50 text-category-psychology bg-category-psychology/10",
  nature: "border-category-nature/50 text-category-nature bg-category-nature/10",
  tech: "border-category-tech/50 text-category-tech bg-category-tech/10",
  language: "border-category-language/50 text-category-language bg-category-language/10",
};

interface FeedHeaderProps {
  activeCategory: Category | "all";
  onCategoryChange: (cat: Category | "all") => void;
  trashCount?: number;
  honorificTitle?: string;
  affinityLevel?: AffinityLevel;
  affinityProgress?: number;
  affinityNextLevel?: AffinityLevel | null;
}

const categories: (Category | "all")[] = ["all", "science", "history", "psychology", "nature", "tech", "language"];

export function FeedHeader({ activeCategory, onCategoryChange, trashCount = 0, honorificTitle, affinityLevel, affinityProgress = 0, affinityNextLevel }: FeedHeaderProps) {
  const navigate = useNavigate();
  const { language, t } = useLanguage();
  const localizedCategoryLabels = getLocalizedCategoryLabels(language);

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="px-4 py-3 flex items-center gap-3">
        <Lightbulb className="w-6 h-6 text-primary shrink-0" aria-hidden="true" />
        <div className="flex-1 min-w-0">
          <h1 className="font-display font-bold text-lg text-foreground leading-tight">Boomscroll.</h1>
          <p className="text-[10px] text-muted-foreground leading-tight">Socially acceptable doomscrolling.</p>
          {honorificTitle && (
            <p className="text-[10px] text-primary/70 truncate leading-tight" title={honorificTitle}>
              ✨ {honorificTitle}
            </p>
          )}
        </div>
        {affinityLevel && (
          <div className="flex items-center gap-1.5 shrink-0">
            <div className="text-right">
              <p className="text-[10px] text-muted-foreground leading-tight">
                {affinityLevel.emoji} {affinityLevel.name}
              </p>
              <div className="w-16 h-1 bg-secondary rounded-full mt-0.5 overflow-hidden">
                <div
                  className="h-full bg-primary/60 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(affinityProgress, 100)}%` }}
                />
              </div>
            </div>
          </div>
        )}
        <div className="flex items-center gap-1">
          <LanguageToggle />
          <WikiSettings />
          <button
            onClick={() => navigate("/trash")}
            className="relative p-2 -mr-2 text-muted-foreground active:text-foreground transition-colors"
          >
            <Trash2 className="w-5 h-5" />
            {trashCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-destructive text-[9px] font-bold text-destructive-foreground flex items-center justify-center">
                {trashCount > 99 ? "99" : trashCount}
              </span>
            )}
          </button>
        </div>
      </div>
      <div className="px-3 pb-2.5 flex gap-1.5 overflow-x-auto scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onCategoryChange(cat)}
            className={cn(
              "shrink-0 text-xs font-medium px-3 py-1.5 rounded-full border transition-all active:scale-95",
              activeCategory === cat
                ? cat === "all"
                  ? "bg-primary text-primary-foreground border-primary"
                  : categoryColorMap[cat]
                : "border-border text-muted-foreground active:text-foreground"
            )}
          >
            {cat === "all" ? `✨ ${t("전체", "All")}` : `${categoryEmojis[cat]} ${localizedCategoryLabels[cat]}`}
          </button>
        ))}
      </div>
    </header>
  );
}
