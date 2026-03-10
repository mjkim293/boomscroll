import { useState } from "react";
import { Heart, Coffee, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

const SUPPORT_URL = "https://buymeacoffee.com"; // 실제 URL로 교체

export function SupportCard() {
  const [thanked, setThanked] = useState(false);

  return (
    <article className="border-b border-border px-4 py-6">
      <div className="rounded-xl border border-accent/20 bg-gradient-to-br from-accent/5 to-primary/5 p-5">
        <div className="flex items-center gap-2 mb-3">
          <Coffee className="w-5 h-5 text-accent" />
          <span className="text-sm font-semibold text-foreground">이 콘텐츠가 도움이 되었나요?</span>
        </div>

        <p className="text-xs text-muted-foreground leading-relaxed mb-4">
          광고 없이 양질의 지식을 제공하기 위해 노력하고 있어요. 
          커피 한 잔의 응원이 큰 힘이 됩니다 ☕
        </p>

        <div className="flex gap-2">
          <button
            onClick={() => window.open(SUPPORT_URL, "_blank")}
            className="flex-1 flex items-center justify-center gap-2 text-sm font-medium py-2.5 rounded-lg bg-accent text-accent-foreground active:bg-accent/80 transition-colors"
          >
            <Coffee className="w-4 h-4" />
            커피 한 잔 사주기
          </button>

          <button
            onClick={() => setThanked(true)}
            className={cn(
              "flex items-center justify-center gap-1.5 text-sm py-2.5 px-4 rounded-lg border transition-colors",
              thanked
                ? "border-red-400/30 bg-red-400/10 text-red-400"
                : "border-border text-muted-foreground active:text-red-400 active:border-red-400/30"
            )}
          >
            <Heart className={cn("w-4 h-4", thanked && "fill-current")} />
            {thanked ? "감사해요!" : "응원"}
          </button>
        </div>
      </div>
    </article>
  );
}
