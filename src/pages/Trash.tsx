import { Brain, Trash2, RotateCcw, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { TrashEntry } from "@/hooks/useTrash";
import { Fact } from "@/data/facts";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/LanguageContext";
import { getLocalizedCategoryLabels } from "@/data/localized-data";

interface TrashPageProps {
  trash: TrashEntry[];
  onRestore: (uid: string) => void;
  onClear: () => void;
}

function getItemPreview(entry: TrashEntry, t: (ko: string, en: string) => string, catLabels: Record<string, string>): { emoji: string; title: string; subtitle: string } {
  if (entry.kind === "fact") {
    const fact = entry.data as Fact;
    return { emoji: fact.emoji, title: fact.title, subtitle: catLabels[fact.category] || fact.category };
  }
  const mixed = entry.data as any;
  switch (mixed.type) {
    case "quiz": return { emoji: mixed.emoji, title: mixed.question, subtitle: t("퀴즈", "Quiz") };
    case "quote": return { emoji: mixed.emoji, title: `"${mixed.text.slice(0, 40)}..."`, subtitle: mixed.author };
    case "realorfake": return { emoji: mixed.emoji, title: mixed.statementA, subtitle: t("진짜 vs 가짜", "Real vs Fake") };
    case "vocab": return { emoji: mixed.emoji, title: mixed.word, subtitle: mixed.meaning };
    case "thought": return { emoji: mixed.emoji, title: mixed.question, subtitle: t("생각", "Thought") };
    case "darkhumor": return { emoji: mixed.emoji, title: mixed.setup, subtitle: t("블랙유머", "Dark Humor") };
    case "mystical": return { emoji: mixed.emoji, title: mixed.title, subtitle: mixed.system };
    case "game": return { emoji: mixed.emoji, title: mixed.title, subtitle: t("감각 게임", "Sensory Game") };
    case "minor": return { emoji: mixed.emoji, title: mixed.title, subtitle: mixed.field };
    case "deduction": return { emoji: mixed.emoji, title: mixed.scenario.slice(0, 40) + "...", subtitle: t("추리 퀴즈", "Deduction") };
    case "painting": return { emoji: mixed.emoji, title: mixed.title, subtitle: t("명화 퀴즈", "Art Quiz") };
    case "novel": return { emoji: mixed.emoji, title: mixed.question.slice(0, 40) + "...", subtitle: t("문학 퀴즈", "Literature Quiz") };
    case "hieroglyph": return { emoji: mixed.emoji, title: mixed.title, subtitle: t("상형문자 배우기", "Learn Hieroglyphs") };
    case "hieroglyphQuiz": return { emoji: mixed.emoji, title: mixed.question.slice(0, 40) + "...", subtitle: t("상형문자 해독", "Decipher Hieroglyphs") };
    default: return { emoji: "📄", title: t("콘텐츠", "Content"), subtitle: "" };
  }
}

function timeAgo(timestamp: number, t: (ko: string, en: string) => string): string {
  const diff = Date.now() - timestamp;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return t("방금 전", "Just now");
  if (mins < 60) return t(`${mins}분 전`, `${mins}m ago`);
  const hours = Math.floor(mins / 60);
  if (hours < 24) return t(`${hours}시간 전`, `${hours}h ago`);
  const days = Math.floor(hours / 24);
  return t(`${days}일 전`, `${days}d ago`);
}

export default function TrashPage({ trash, onRestore, onClear }: TrashPageProps) {
  const navigate = useNavigate();
  const { language, t } = useLanguage();
  const catLabels = getLocalizedCategoryLabels(language);

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
        <div className="px-4 py-3 flex items-center gap-3">
          <button onClick={() => navigate("/")} className="p-1 -ml-1 text-muted-foreground active:text-foreground"><ArrowLeft className="w-5 h-5" /></button>
          <Trash2 className="w-5 h-5 text-destructive shrink-0" />
          <h1 className="font-display font-bold text-lg text-foreground">{t("휴지통", "Trash")}</h1>
          <span className="text-xs text-muted-foreground ml-auto">{trash.length}{t("개", "")}</span>
        </div>
      </header>

      {trash.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
          <Trash2 className="w-12 h-12 text-muted-foreground/30 mb-4" />
          <p className="text-muted-foreground text-sm">{t("휴지통이 비어있어요", "Trash is empty")}</p>
          <p className="text-muted-foreground/60 text-xs mt-1">{t("카드를 왼쪽으로 밀어서 삭제할 수 있어요", "Swipe left on a card to delete it")}</p>
        </div>
      ) : (
        <>
          <div className="px-4 py-3 border-b border-border">
            <button onClick={onClear} className="text-xs text-destructive/70 active:text-destructive font-medium">{t("전체 비우기", "Clear all")}</button>
          </div>
          <div className="divide-y divide-border">
            {trash.map((entry) => {
              const preview = getItemPreview(entry, t, catLabels as Record<string, string>);
              return (
                <div key={entry.uid} className="px-4 py-3 flex items-start gap-3">
                  <div className="text-xl pt-0.5 select-none">{preview.emoji}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-foreground line-clamp-2 leading-snug">{preview.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] text-muted-foreground">{preview.subtitle}</span>
                      <span className="text-[10px] text-muted-foreground/50">·</span>
                      <span className="text-[10px] text-muted-foreground/50">{timeAgo(entry.trashedAt, t)}</span>
                    </div>
                  </div>
                  <button onClick={() => onRestore(entry.uid)} className="shrink-0 p-2 text-muted-foreground active:text-primary transition-colors"><RotateCcw className="w-4 h-4" /></button>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
