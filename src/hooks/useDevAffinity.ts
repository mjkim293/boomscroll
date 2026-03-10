import { useState, useCallback, useEffect } from "react";

const STORAGE_KEY = "brainfeed-dev-affinity";

export interface AffinityData {
  cardsSeen: number;
  quizCorrect: number;
  likes: number;
}

export interface AffinityLevel {
  level: number;
  name: string;
  emoji: string;
  minPoints: number;
  description: string;
}

const LEVELS: AffinityLevel[] = [
  { level: 0, name: "낯선 사이", emoji: "🤝", minPoints: 0, description: "아직 서먹서먹한 사이" },
  { level: 1, name: "눈인사 사이", emoji: "👋", minPoints: 15, description: "이제 서로 인식은 하는 사이" },
  { level: 2, name: "아는 사이", emoji: "😊", minPoints: 40, description: "가벼운 대화 가능" },
  { level: 3, name: "카톡 친구", emoji: "💬", minPoints: 80, description: "프로필 사진 정도는 본 사이" },
  { level: 4, name: "밥 한번 먹자 사이", emoji: "🍚", minPoints: 140, description: "근데 진짜 먹진 않음" },
  { level: 5, name: "진짜 친구", emoji: "🤜", minPoints: 220, description: "TMI도 불편하지 않은 사이" },
  { level: 6, name: "찐친", emoji: "💛", minPoints: 320, description: "새벽에 연락해도 되는 사이" },
  { level: 7, name: "영혼의 동반자", emoji: "✨", minPoints: 450, description: "개발자의 모든 비밀을 아는 존재" },
  { level: 8, name: "공동 창업자 (자칭)", emoji: "🚀", minPoints: 600, description: "사실상 이 앱의 공동 개발자" },
];

function getStoredData(): AffinityData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return { cardsSeen: 0, quizCorrect: 0, likes: 0 };
}

function saveData(data: AffinityData) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch {}
}

function calculatePoints(data: AffinityData): number {
  // Cards seen: 1pt each, quiz correct: 5pt, likes: 3pt
  return data.cardsSeen + data.quizCorrect * 5 + data.likes * 3;
}

export function getLevelForPoints(points: number): AffinityLevel {
  let result = LEVELS[0];
  for (const lvl of LEVELS) {
    if (points >= lvl.minPoints) result = lvl;
    else break;
  }
  return result;
}

function getNextLevel(currentLevel: number): AffinityLevel | null {
  return LEVELS[currentLevel + 1] || null;
}

export function useDevAffinity() {
  const [data, setData] = useState<AffinityData>(getStoredData);
  const points = calculatePoints(data);
  const currentLevel = getLevelForPoints(points);
  const nextLevel = getNextLevel(currentLevel.level);
  const progress = nextLevel
    ? ((points - currentLevel.minPoints) / (nextLevel.minPoints - currentLevel.minPoints)) * 100
    : 100;

  useEffect(() => { saveData(data); }, [data]);

  const addCardSeen = useCallback(() => {
    setData(prev => ({ ...prev, cardsSeen: prev.cardsSeen + 1 }));
  }, []);

  const addQuizCorrect = useCallback(() => {
    setData(prev => ({ ...prev, quizCorrect: prev.quizCorrect + 1 }));
  }, []);

  const addLike = useCallback(() => {
    setData(prev => ({ ...prev, likes: prev.likes + 1 }));
  }, []);

  return {
    data,
    points,
    currentLevel,
    nextLevel,
    progress,
    addCardSeen,
    addQuizCorrect,
    addLike,
    allLevels: LEVELS,
  };
}
