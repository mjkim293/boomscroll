import { useState, useCallback } from "react";

export type FunCardType = "meal" | "magic8" | "pastlife" | "stats" | "bgm" | "timer";

const ALL_FUN_TYPES: FunCardType[] = ["meal", "magic8", "pastlife", "stats", "bgm", "timer"];

function getTodayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function getShownToday(): Set<FunCardType> {
  try {
    const raw = localStorage.getItem("fun-cards-shown");
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (parsed.date !== getTodayKey()) return new Set();
    return new Set(parsed.types as FunCardType[]);
  } catch {
    return new Set();
  }
}

function saveShownToday(shown: Set<FunCardType>) {
  localStorage.setItem(
    "fun-cards-shown",
    JSON.stringify({ date: getTodayKey(), types: Array.from(shown) })
  );
}

export function useFunCards() {
  const [shownToday, setShownToday] = useState<Set<FunCardType>>(getShownToday);

  const getAvailableFunCard = useCallback((): FunCardType | null => {
    const available = ALL_FUN_TYPES.filter((t) => !shownToday.has(t));
    if (available.length === 0) return null;
    return available[Math.floor(Math.random() * available.length)];
  }, [shownToday]);

  const markShown = useCallback((type: FunCardType) => {
    setShownToday((prev) => {
      const next = new Set(prev);
      next.add(type);
      saveShownToday(next);
      return next;
    });
  }, []);

  return { getAvailableFunCard, markShown, shownCount: shownToday.size };
}
