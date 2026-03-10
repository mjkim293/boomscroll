import { useRef, useCallback } from "react";

export type FunCardType =
  | "meal" | "magic8" | "pastlife" | "stats" | "bgm" | "timer"
  | "unit" | "rock" | "futurenote" | "expression" | "superpower"
  | "horoscope" | "certificate" | "ghost" | "color" | "icemelt"
  | "excuse" | "conspiracy" | "pickup" | "debate"
  | "devtmi" | "devquiz" | "devfeedback" | "devvote";

const ALL_FUN_TYPES: FunCardType[] = [
  "meal", "magic8", "pastlife", "stats", "bgm", "timer",
  "unit", "rock", "futurenote", "expression", "superpower",
  "horoscope", "certificate", "ghost", "color", "icemelt",
  "excuse", "conspiracy", "pickup", "debate",
  "devtmi", "devquiz", "devfeedback", "devvote",
];

export function useFunCards() {
  const lastType = useRef<FunCardType | null>(null);

  const getRandomFunCard = useCallback((): FunCardType => {
    const available = ALL_FUN_TYPES.filter((t) => t !== lastType.current);
    const chosen = available[Math.floor(Math.random() * available.length)];
    lastType.current = chosen;
    return chosen;
  }, []);

  return { getRandomFunCard };
}
