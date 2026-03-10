import { Settings, Globe } from "lucide-react";
import { useWiki, WikiSource } from "@/contexts/WikiContext";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function WikiSettings() {
  const { wikiSource, setWikiSource } = useWiki();

  const options: { value: WikiSource; label: string; desc: string; emoji: string }[] = [
    { value: "wikipedia", label: "위키피디아", desc: "학술적·객관적 설명", emoji: "🌐" },
    { value: "namuwiki", label: "나무위키", desc: "상세하고 재미있는 한국어 설명", emoji: "🌳" },
  ];

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="p-2 text-muted-foreground active:text-foreground transition-colors">
          <Settings className="w-5 h-5" />
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-[340px] rounded-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-base">
            <Globe className="w-4 h-4 text-primary" />
            출처 설정
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-2 mt-2">
          <p className="text-xs text-muted-foreground">
            키워드를 탭하면 열리는 위키 출처를 선택하세요.
          </p>
          {options.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setWikiSource(opt.value)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-3 rounded-xl border transition-all text-left",
                wikiSource === opt.value
                  ? "border-primary/50 bg-primary/5"
                  : "border-border active:border-primary/30"
              )}
            >
              <span className="text-xl">{opt.emoji}</span>
              <div className="flex-1">
                <p className={cn(
                  "text-sm font-medium",
                  wikiSource === opt.value ? "text-primary" : "text-foreground"
                )}>
                  {opt.label}
                </p>
                <p className="text-[10px] text-muted-foreground">{opt.desc}</p>
              </div>
              {wikiSource === opt.value && (
                <span className="text-xs text-primary">✓</span>
              )}
            </button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
