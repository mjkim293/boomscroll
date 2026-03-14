import { useState, useCallback, useRef, useEffect } from "react";
import { FeedHeader } from "@/components/FeedHeader";
import { FactCard } from "@/components/FactCard";
import { QuizCard } from "@/components/QuizCard";
import { QuoteCard } from "@/components/QuoteCard";
import { RealOrFakeCard } from "@/components/RealOrFakeCard";
import { VocabCard } from "@/components/VocabCard";
import { ThoughtCard } from "@/components/ThoughtCard";
import { DarkHumorCard } from "@/components/DarkHumorCard";
import { MysticalCard } from "@/components/MysticalCard";
import { MinorKnowledgeCard } from "@/components/MinorKnowledgeCard";
import { DeductionCard } from "@/components/DeductionCard";
import { PaintingQuizCard } from "@/components/PaintingQuizCard";
import { NovelQuizCard } from "@/components/NovelQuizCard";
import { HieroglyphLearnCard } from "@/components/HieroglyphLearnCard";
import { HieroglyphQuizCard } from "@/components/HieroglyphQuizCard";
import { SequentialTapGame } from "@/components/SequentialTapGame";
import { ReactionSpeedGame } from "@/components/ReactionSpeedGame";
import { SimonGame } from "@/components/SimonGame";
import { StroopGame } from "@/components/StroopGame";
import { SwipeableCard } from "@/components/SwipeableCard";
import { SupportCard } from "@/components/SupportCard";
import { MilestoneCard, getMilestoneForIndex } from "@/components/MilestoneCard";
import { ReviewQuizCard } from "@/components/ReviewQuizCard";
import { FunCard } from "@/components/FunCard";
import { Category, Fact } from "@/data/facts";
import { MixedContent } from "@/data/mixed-content";
import { getLocalizedFacts, getLocalizedMixedContent } from "@/data/localized-data";
import { useLanguage } from "@/contexts/LanguageContext";
import { useTrash } from "@/hooks/useTrash";
import { useReviewSystem, ReviewQuiz } from "@/hooks/useReviewSystem";
import { useFunCards, FunCardType } from "@/hooks/useFunCards";
import { useDevAffinity } from "@/hooks/useDevAffinity";

type FeedItem =
  | { kind: "fact"; data: Fact; uid: string }
  | { kind: "mixed"; data: MixedContent; uid: string }
  | { kind: "review"; data: ReviewQuiz; uid: string }
  | { kind: "reshow"; data: Fact; uid: string }
  | { kind: "fun"; data: FunCardType; uid: string };

function shuffleArray<T>(arr: T[]): T[] {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function generateBatch(
  sourceFacts: Fact[],
  mixedPool: MixedContent[],
  batchIndex: number,
  categoryFilter: Category | "all"
): FeedItem[] {
  const factCount = 6;
  const mixedCount = 4;
  const shuffledFacts = shuffleArray(sourceFacts).slice(0, factCount);
  const shuffledMixed = shuffleArray(mixedPool).slice(0, mixedCount);
  const items: FeedItem[] = [];
  let fi = 0, mi = 0;
  while (fi < shuffledFacts.length || mi < shuffledMixed.length) {
    if (fi < shuffledFacts.length) {
      items.push({ kind: "fact", data: shuffledFacts[fi], uid: `f-${shuffledFacts[fi].id}-${batchIndex}-${fi}` });
      fi++;
    }
    if (fi < shuffledFacts.length) {
      items.push({ kind: "fact", data: shuffledFacts[fi], uid: `f-${shuffledFacts[fi].id}-${batchIndex}-${fi}` });
      fi++;
    }
    if (mi < shuffledMixed.length) {
      items.push({ kind: "mixed", data: shuffledMixed[mi], uid: `m-${shuffledMixed[mi].type}-${shuffledMixed[mi].id}-${batchIndex}-${mi}` });
      mi++;
    }
  }
  return items;
}

function renderFeedItemContent(item: FeedItem) {
  if (item.kind === "fact" || item.kind === "reshow") {
    return <FactCard fact={item.data as Fact} isReshow={item.kind === "reshow"} />;
  }
  if (item.kind === "review") return null;
  const mixed = item.data as MixedContent;
  switch (mixed.type) {
    case "quiz": return <QuizCard item={mixed} />;
    case "quote": return <QuoteCard item={mixed} />;
    case "realorfake": return <RealOrFakeCard item={mixed} />;
    case "vocab": return <VocabCard item={mixed} />;
    case "thought": return <ThoughtCard item={mixed} />;
    case "darkhumor": return <DarkHumorCard item={mixed} />;
    case "mystical": return <MysticalCard item={mixed} />;
    case "game":
      if (mixed.type === "game") {
        switch (mixed.gameType) {
          case "sequential": return <SequentialTapGame />;
          case "reaction": return <ReactionSpeedGame />;
          case "simon": return <SimonGame />;
          case "stroop": return <StroopGame />;
        }
      }
      return null;
    case "minor": return <MinorKnowledgeCard item={mixed} />;
    case "deduction": return <DeductionCard item={mixed} />;
    case "painting": return <PaintingQuizCard item={mixed} />;
    case "novel": return <NovelQuizCard item={mixed} />;
    case "hieroglyph": return <HieroglyphLearnCard item={mixed} />;
    case "hieroglyphQuiz": return <HieroglyphQuizCard item={mixed} />;
    default: return null;
  }
}

const Index = () => {
  const { language, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<Category | "all">("all");
  const [feed, setFeed] = useState<FeedItem[]>(() =>
    generateBatch(getLocalizedFacts(language), getLocalizedMixedContent(language), 0, "all")
  );
  const [loading, setLoading] = useState(false);
  const loaderRef = useRef<HTMLDivElement>(null);
  const batchCounter = useRef(1);
  const { addToTrash, trash } = useTrash();
  const review = useReviewSystem();
  const funCards = useFunCards();
  const affinity = useDevAffinity();
  const cardsSinceLastReview = useRef(0);
  const cardsSinceLastFun = useRef(0);
  const observedCards = useRef<Set<string>>(new Set());

  const loadMore = useCallback(() => {
    setLoading(true);
    setTimeout(() => {
      const allFacts = getLocalizedFacts(language);
      const allMixed = getLocalizedMixedContent(language);
      const sourceFacts = activeCategory === "all" ? allFacts : allFacts.filter(f => f.category === activeCategory);
      let newBatch = generateBatch(sourceFacts, allMixed, batchCounter.current, activeCategory);
      batchCounter.current += 1;

      const enriched: FeedItem[] = [];
      for (const item of newBatch) {
        enriched.push(item);
        cardsSinceLastReview.current++;
        cardsSinceLastFun.current++;

        if (cardsSinceLastReview.current >= 7) {
          const reshow = review.popReshow();
          if (reshow) {
            enriched.push({ kind: "reshow", data: reshow, uid: `reshow-${reshow.id}-${Date.now()}` });
            cardsSinceLastReview.current = 0;
            continue;
          }
          const quiz = review.tryGenerateReviewQuiz();
          if (quiz) {
            enriched.push({ kind: "review", data: quiz, uid: `review-${quiz.id}` });
            cardsSinceLastReview.current = 0;
          }
        }

        if (cardsSinceLastFun.current >= 10 + Math.floor(Math.random() * 5)) {
          const funType = funCards.getRandomFunCard();
          enriched.push({ kind: "fun", data: funType, uid: `fun-${funType}-${Date.now()}-${Math.random()}` });
          cardsSinceLastFun.current = 0;
        }
      }

      setFeed((prev) => [...prev, ...enriched]);
      setLoading(false);
    }, 300);
  }, [activeCategory, review, language]);

  useEffect(() => {
    feed.forEach((item) => {
      if ((item.kind === "fact" || item.kind === "reshow") && !observedCards.current.has(item.uid)) {
        observedCards.current.add(item.uid);
        review.markSeen(item.data as Fact);
        affinity.addCardSeen();
      }
    });
  }, [feed, review, affinity]);

  useEffect(() => {
    const allFacts = getLocalizedFacts(language);
    const allMixed = getLocalizedMixedContent(language);
    const sourceFacts = activeCategory === "all" ? allFacts : allFacts.filter(f => f.category === activeCategory);
    batchCounter.current = 1;
    cardsSinceLastReview.current = 0;
    setFeed(generateBatch(sourceFacts, allMixed, 0, activeCategory));
  }, [activeCategory, language]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !loading) loadMore();
      },
      { threshold: 0.1 }
    );
    if (loaderRef.current) observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, [loadMore, loading]);

  const handleSwipeLeft = (item: FeedItem) => {
    if (item.kind === "review" || item.kind === "fun") return;
    addToTrash({ uid: item.uid, kind: item.kind === "reshow" ? "fact" : item.kind, data: item.data as Fact | MixedContent });
  };

  return (
    <div className="min-h-screen bg-background">
      <FeedHeader
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        trashCount={trash.length}
        honorificTitle={review.correctCount > 0 ? review.honorificTitle : undefined}
        affinityLevel={affinity.currentLevel}
        affinityProgress={affinity.progress}
        affinityNextLevel={affinity.nextLevel}
      />
      <main className="w-full">
        {feed.map((item, index) => {
          const milestone = getMilestoneForIndex(index, language);
          return (
            <div key={item.uid}>
              {milestone && <MilestoneCard milestone={milestone} />}
              {item.kind === "review" ? (
                <ReviewQuizCard
                  quiz={item.data as ReviewQuiz}
                  onCorrect={(q) => { review.handleCorrect(q); affinity.addQuizCorrect(); }}
                  onWrong={review.handleWrong}
                  honorificTitle={review.honorificTitle}
                />
              ) : item.kind === "fun" ? (
                <FunCard type={item.data as FunCardType} affinityLevel={affinity.currentLevel.level} />
              ) : (
                <SwipeableCard onSwipeLeft={() => handleSwipeLeft(item)}>
                  {renderFeedItemContent(item)}
                </SwipeableCard>
              )}
              {index === 5 && <SupportCard />}
            </div>
          );
        })}
        <div ref={loaderRef} className="py-8 text-center text-sm text-muted-foreground">
          {loading ? (
            <span className="animate-pulse">{t("새로운 콘텐츠를 불러오는 중... 🧠", "Loading new content... 🧠")}</span>
          ) : (
            <span>{t("스크롤하면 더 나와요 ✨", "Scroll for more ✨")}</span>
          )}
        </div>
      </main>
    </div>
  );
};

export default Index;
