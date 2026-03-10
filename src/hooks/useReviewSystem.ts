import { useState, useCallback, useRef } from "react";
import { Fact } from "@/data/facts";

export interface ReviewQuiz {
  id: string;
  sourceFact: Fact;
  question: string;
  correctAnswer: string;
  wrongAnswers: string[];
  allAnswers: string[]; // shuffled
}

// Adjectives that stack comically
const titleAdjectives = [
  "똑똑한",
  "현명한",
  "지혜로운",
  "박식한",
  "관대한",
  "통찰력 있는",
  "우아한",
  "심오한",
  "카리스마 넘치는",
  "눈부신",
  "경이로운",
  "압도적인",
  "초월적인",
  "전지전능에 가까운",
  "신화적인",
  "우주적 스케일의",
  "차원이 다른",
  "역사에 남을",
  "인류 최후의 희망인",
  "은하계를 구원할",
  "시공간을 초월한",
  "빅뱅급 지성의",
  "양자역학도 이해하는",
  "사건의 지평선 너머를 보는",
  "42의 의미를 아는",
];

function shuffleArray<T>(arr: T[]): T[] {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/** Generate a quiz question from a Fact */
function generateQuizFromFact(fact: Fact): ReviewQuiz | null {
  // Various question templates
  const templates = [
    {
      question: `"${fact.title}" — 이 사실의 핵심 주제는?`,
      correct: fact.title,
    },
  ];

  // Extract a key detail from content for fill-in-the-blank style
  const contentQuiz = createContentQuiz(fact);
  if (contentQuiz) templates.push(contentQuiz);

  const chosen = templates[Math.floor(Math.random() * templates.length)];

  // Generate plausible wrong answers
  const wrongAnswers = generateWrongAnswers(fact, chosen.correct);

  return {
    id: `review-${fact.id}-${Date.now()}`,
    sourceFact: fact,
    question: chosen.question,
    correctAnswer: chosen.correct,
    wrongAnswers,
    allAnswers: shuffleArray([chosen.correct, ...wrongAnswers]),
  };
}

function createContentQuiz(fact: Fact): { question: string; correct: string } | null {
  // Try to create a question from the content
  const content = fact.content;

  // Look for numbers in content
  const numberMatch = content.match(/약?\s?([\d,.]+(?:°C|K|%|배|개|톤|mg|km|m\/s|초|년|시간)?)/);
  if (numberMatch) {
    const maskedContent = content.replace(numberMatch[1], "___");
    return {
      question: maskedContent.length < 120
        ? `빈칸에 들어갈 숫자는?\n"${maskedContent}"`
        : `${fact.emoji} ${fact.title}에서 핵심 수치는?`,
      correct: numberMatch[1],
    };
  }

  return null;
}

function generateWrongAnswers(fact: Fact, correct: string): string[] {
  // If correct is a number-ish string, generate similar numbers
  const numMatch = correct.match(/([\d,.]+)(.*)/);
  if (numMatch) {
    const num = parseFloat(numMatch[1].replace(/,/g, ""));
    const unit = numMatch[2];
    if (!isNaN(num)) {
      const multipliers = [0.1, 0.5, 2, 3, 5, 10];
      const wrongs = shuffleArray(multipliers)
        .slice(0, 3)
        .map((m) => {
          const val = Math.round(num * m * 100) / 100;
          return val === num ? val + 1 : val;
        })
        .map((v) => {
          if (numMatch[1].includes(",")) {
            return v.toLocaleString() + unit;
          }
          return v + unit;
        });
      return wrongs;
    }
  }

  // Default: return fact title fragments as distractors
  return ["양자역학의 원리", "열역학 제2법칙", "상대성이론의 결과"];
}

export function getHonorificTitle(correctCount: number): string {
  if (correctCount === 0) return "호기심 많은 탐험가";

  const adjs = titleAdjectives.slice(0, Math.min(correctCount, titleAdjectives.length));

  if (correctCount > titleAdjectives.length) {
    // Beyond max, start adding absurd ones
    const extras = correctCount - titleAdjectives.length;
    for (let i = 0; i < extras; i++) {
      adjs.push(`${i + 2}차원을 관통하는`);
    }
  }

  const joined = adjs.join("하고 ");
  return `${joined} 유저`;
}

export function useReviewSystem() {
  // Facts the user has seen (by fact ID)
  const seenFacts = useRef<Fact[]>([]);
  // Facts already used for quizzes (avoid repeat)
  const quizzedIds = useRef<Set<number>>(new Set());
  // Facts mastered (correct answer) — suppress for a while
  const masteredIds = useRef<Set<number>>(new Set());
  // Correct count for title
  const [correctCount, setCorrectCount] = useState(0);
  // Facts to re-show (got wrong)
  const [pendingReshow, setPendingReshow] = useState<Fact[]>([]);

  const markSeen = useCallback((fact: Fact) => {
    if (!seenFacts.current.find((f) => f.id === fact.id)) {
      seenFacts.current.push(fact);
    }
  }, []);

  const tryGenerateReviewQuiz = useCallback((): ReviewQuiz | null => {
    // Need at least 5 seen facts before quizzing
    const eligible = seenFacts.current.filter(
      (f) => !quizzedIds.current.has(f.id) && !masteredIds.current.has(f.id)
    );
    if (eligible.length < 3) return null;

    const fact = eligible[Math.floor(Math.random() * eligible.length)];
    quizzedIds.current.add(fact.id);

    return generateQuizFromFact(fact);
  }, []);

  const handleCorrect = useCallback((quiz: ReviewQuiz) => {
    masteredIds.current.add(quiz.sourceFact.id);
    setCorrectCount((c) => c + 1);
  }, []);

  const handleWrong = useCallback((quiz: ReviewQuiz) => {
    // Remove from quizzed so it can be quizzed again
    quizzedIds.current.delete(quiz.sourceFact.id);
    // Add to pending reshow
    setPendingReshow((prev) => [...prev, quiz.sourceFact]);
  }, []);

  const popReshow = useCallback((): Fact | null => {
    if (pendingReshow.length === 0) return null;
    const fact = pendingReshow[0];
    setPendingReshow((prev) => prev.slice(1));
    return fact;
  }, [pendingReshow]);

  return {
    markSeen,
    tryGenerateReviewQuiz,
    handleCorrect,
    handleWrong,
    popReshow,
    correctCount,
    honorificTitle: getHonorificTitle(correctCount),
    pendingReshowCount: pendingReshow.length,
  };
}
