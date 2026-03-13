import { Globe } from "lucide-react";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  const options: { value: Language; label: string; desc: string; emoji: string }[] = [
    { value: "ko", label: "한국어", desc: "Korean", emoji: "🇰🇷" },
    { value: "en", label: "English", desc: "영어", emoji: "🇺🇸" },
  ];

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="p-2 text-muted-foreground active:text-foreground transition-colors">
          <Globe className="w-5 h-5" />
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-[340px] rounded-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-base">
            <Globe className="w-4 h-4 text-primary" />
            {language === "ko" ? "언어 설정" : "Language"}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-2 mt-2">
          <p className="text-xs text-muted-foreground">
            {language === "ko" ? "콘텐츠 언어를 선택하세요." : "Select content language."}
          </p>
          {options.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setLanguage(opt.value)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-3 rounded-xl border transition-all text-left",
                language === opt.value
                  ? "border-primary/50 bg-primary/5"
                  : "border-border active:border-primary/30"
              )}
            >
              <span className="text-xl">{opt.emoji}</span>
              <div className="flex-1">
                <p className={cn(
                  "text-sm font-medium",
                  language === opt.value ? "text-primary" : "text-foreground"
                )}>
                  {opt.label}
                </p>
                <p className="text-[10px] text-muted-foreground">{opt.desc}</p>
              </div>
              {language === opt.value && (
                <span className="text-xs text-primary">✓</span>
              )}
            </button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
