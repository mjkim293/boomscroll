import { Brain } from "lucide-react";
import { Category, categoryLabels, categoryEmojis } from "@/data/facts";
import { cn } from "@/lib/utils";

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
}

const categories: (Category | "all")[] = ["all", "science", "history", "psychology", "nature", "tech", "language"];

export function FeedHeader({ activeCategory, onCategoryChange }: FeedHeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="max-w-xl mx-auto px-4 py-3 flex items-center gap-3">
        <Brain className="w-7 h-7 text-primary shrink-0" />
        <h1 className="font-display font-bold text-xl text-foreground">BrainFeed</h1>
        <span className="text-xs text-muted-foreground ml-auto">건강한 둠스크롤링</span>
      </div>
      <div className="max-w-xl mx-auto px-4 pb-3 flex gap-2 overflow-x-auto scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onCategoryChange(cat)}
            className={cn(
              "shrink-0 text-xs font-medium px-3 py-1.5 rounded-full border transition-all",
              activeCategory === cat
                ? cat === "all"
                  ? "bg-primary text-primary-foreground border-primary"
                  : categoryColorMap[cat]
                : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/30"
            )}
          >
            {cat === "all" ? "✨ 전체" : `${categoryEmojis[cat]} ${categoryLabels[cat]}`}
          </button>
        ))}
      </div>
    </header>
  );
}
