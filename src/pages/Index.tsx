import { useState, useMemo } from "react";
import { FeedHeader } from "@/components/FeedHeader";
import { FactCard } from "@/components/FactCard";
import { facts, Category } from "@/data/facts";

const Index = () => {
  const [activeCategory, setActiveCategory] = useState<Category | "all">("all");

  const filteredFacts = useMemo(() => {
    if (activeCategory === "all") return facts;
    return facts.filter((f) => f.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="min-h-screen bg-background">
      <FeedHeader activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
      <main className="max-w-xl mx-auto">
        {filteredFacts.map((fact) => (
          <FactCard key={fact.id} fact={fact} />
        ))}
        <div className="py-12 text-center text-sm text-muted-foreground">
          더 많은 상식이 곧 추가됩니다 🧠
        </div>
      </main>
    </div>
  );
};

export default Index;
