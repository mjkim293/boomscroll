import { MinorKnowledgeItem, DeductionItem } from "./minor-knowledge";

// Re-export for convenience
export type { MinorKnowledgeItem, DeductionItem };

export type MinorField = MinorKnowledgeItem["field"];

export const fieldLabels: Record<MinorField, string> = {
  cipher: "암호학",
  dream: "꿈 해석",
  lostTech: "잃어버린 기술",
  rhetoric: "수사학 트릭",
  synesthesia: "색채·공감각",
  cryptid: "크립티드",
  deathCulture: "죽음의 문화사",
  darkPsych: "다크 심리학",
  fbi: "FBI 수사학",
};

export const fieldColors: Record<MinorField, string> = {
  cipher: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
  dream: "border-indigo-500/30 bg-indigo-500/10 text-indigo-400",
  lostTech: "border-amber-500/30 bg-amber-500/10 text-amber-400",
  rhetoric: "border-rose-500/30 bg-rose-500/10 text-rose-400",
  synesthesia: "border-fuchsia-500/30 bg-fuchsia-500/10 text-fuchsia-400",
  cryptid: "border-lime-500/30 bg-lime-500/10 text-lime-400",
  deathCulture: "border-slate-400/30 bg-slate-400/10 text-slate-400",
  darkPsych: "border-red-500/30 bg-red-500/10 text-red-400",
  fbi: "border-blue-500/30 bg-blue-500/10 text-blue-400",
};
