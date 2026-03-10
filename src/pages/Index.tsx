import { useState, useMemo, useCallback, useRef, useEffect } from "react";
import { FeedHeader } from "@/components/FeedHeader";
import { FactCard } from "@/components/FactCard";
import { facts, Category, Fact } from "@/data/facts";

function shuffleArray<T>(arr: T[]): T[] {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

const BATCH_SIZE = 8;

const Index = () => {
  const [activeCategory, setActiveCategory] = useState<Category | "all">("all");
  const [displayedFacts, setDisplayedFacts] = useState<(Fact & { uid: string })[]>(() =>
    generateBatch(facts, BATCH_SIZE, 0)
  );
  const [loading, setLoading] = useState(false);
  const loaderRef = useRef<HTMLDivElement>(null);
  const batchCounter = useRef(1);

  const filteredFacts = useMemo(() => {
    if (activeCategory === "all") return displayedFacts;
    return displayedFacts.filter((f) => f.category === activeCategory);
  }, [activeCategory, displayedFacts]);

  const loadMore = useCallback(() => {
    setLoading(true);
    // Small delay for natural feel
    setTimeout(() => {
      const sourceFacts = activeCategory === "all" ? facts : facts.filter(f => f.category === activeCategory);
      const newBatch = generateBatch(sourceFacts, BATCH_SIZE, batchCounter.current);
      batchCounter.current += 1;
      setDisplayedFacts((prev) => [...prev, ...newBatch]);
      setLoading(false);
    }, 300);
  }, [activeCategory]);

  // Reset when category changes
  useEffect(() => {
    const sourceFacts = activeCategory === "all" ? facts : facts.filter(f => f.category === activeCategory);
    batchCounter.current = 1;
    setDisplayedFacts(generateBatch(sourceFacts, BATCH_SIZE, 0));
  }, [activeCategory]);

  // Intersection Observer for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !loading) {
          loadMore();
        }
      },
      { threshold: 0.1 }
    );

    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }

    return () => observer.disconnect();
  }, [loadMore, loading]);

  return (
    <div className="min-h-screen bg-background">
      <FeedHeader activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
      <main className="max-w-xl mx-auto">
        {filteredFacts.map((fact) => (
          <FactCard key={fact.uid} fact={fact} />
        ))}
        <div ref={loaderRef} className="py-8 text-center text-sm text-muted-foreground">
          {loading ? (
            <span className="animate-pulse">새로운 상식을 불러오는 중... 🧠</span>
          ) : (
            <span>스크롤하면 더 많은 상식이 나타납니다 ✨</span>
          )}
        </div>
      </main>
    </div>
  );
};

function generateBatch(source: Fact[], size: number, batchIndex: number): (Fact & { uid: string })[] {
  const shuffled = shuffleArray(source);
  return shuffled.slice(0, size).map((fact, i) => ({
    ...fact,
    uid: `${fact.id}-${batchIndex}-${i}`,
  }));
}

export default Index;
