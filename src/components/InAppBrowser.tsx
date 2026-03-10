import { useState, useEffect, useCallback, useRef } from "react";
import { X, Clock, ArrowLeft, ExternalLink, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

interface InAppBrowserProps {
  url: string;
  title?: string;
  onClose: () => void;
}

export function InAppBrowser({ url, title, onClose }: InAppBrowserProps) {
  const [elapsed, setElapsed] = useState(0);
  const [showWarning, setShowWarning] = useState(false);
  const [iframeError, setIframeError] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval>>();
  const WARN_SECONDS = 180; // 3분

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setElapsed((prev) => {
        const next = prev + 1;
        if (next === WARN_SECONDS) setShowWarning(true);
        return next;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, []);

  const formatTime = useCallback((s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, "0")}`;
  }, []);

  const progress = Math.min(elapsed / WARN_SECONDS, 1);

  return (
    <div className="fixed inset-0 z-50 bg-background flex flex-col">
      {/* Top bar */}
      <div className="flex items-center gap-2 px-3 py-2 border-b border-border bg-secondary/50">
        <button
          onClick={onClose}
          className="flex items-center gap-1 text-sm text-primary active:text-primary/70 shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>돌아가기</span>
        </button>

        <div className="flex-1 min-w-0 text-center">
          <p className="text-xs text-muted-foreground truncate">
            {title || url}
          </p>
        </div>

        <button
          onClick={() => window.open(url, "_blank")}
          className="text-muted-foreground active:text-foreground shrink-0"
        >
          <ExternalLink className="w-4 h-4" />
        </button>
      </div>

      {/* Timer progress bar */}
      <div className="h-1 bg-secondary relative">
        <div
          className={cn(
            "h-full transition-all duration-1000 ease-linear",
            progress < 0.7 ? "bg-primary/40" : progress < 1 ? "bg-yellow-500/60" : "bg-red-400/60"
          )}
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      {/* Warning overlay */}
      {showWarning && (
        <div className="absolute top-14 left-0 right-0 z-10 px-4 animate-in slide-in-from-top-2">
          <div className="bg-secondary border border-yellow-500/30 rounded-xl p-4 shadow-lg">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">
                  벌써 {formatTime(elapsed)}이나 지났어요! ⏰
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  딴길로 빠지기 전에 돌아갈까요?
                </p>
              </div>
            </div>
            <div className="flex gap-2 mt-3">
              <button
                onClick={onClose}
                className="flex-1 text-sm font-medium py-2 rounded-lg bg-primary text-primary-foreground active:bg-primary/80"
              >
                피드로 돌아가기
              </button>
              <button
                onClick={() => {
                  setShowWarning(false);
                  setElapsed(0); // 타이머 리셋
                }}
                className="flex-1 text-sm py-2 rounded-lg border border-border text-muted-foreground active:bg-secondary"
              >
                3분 더 볼게
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Timer badge */}
      <div className="absolute top-14 right-3 z-[5]">
        <div className={cn(
          "flex items-center gap-1 text-xs px-2 py-1 rounded-full border",
          elapsed >= WARN_SECONDS
            ? "border-red-400/30 bg-red-400/10 text-red-400"
            : "border-border bg-secondary/80 text-muted-foreground"
        )}>
          <Clock className="w-3 h-3" />
          {formatTime(elapsed)}
        </div>
      </div>

      {/* iframe or fallback */}
      {iframeError ? (
        <div className="flex-1 flex flex-col items-center justify-center gap-4 px-6">
          <p className="text-sm text-muted-foreground text-center">
            이 사이트는 앱 내에서 열 수 없어요 😅
          </p>
          <button
            onClick={() => window.open(url, "_blank")}
            className="flex items-center gap-2 text-sm font-medium py-2.5 px-5 rounded-lg bg-primary text-primary-foreground"
          >
            <ExternalLink className="w-4 h-4" />
            새 탭에서 열기
          </button>
          <button
            onClick={onClose}
            className="text-sm text-muted-foreground"
          >
            돌아가기
          </button>
        </div>
      ) : (
        <iframe
          src={url}
          className="flex-1 w-full border-0"
          sandbox="allow-scripts allow-same-origin allow-popups"
          onError={() => setIframeError(true)}
          title={title || "외부 콘텐츠"}
        />
      )}
    </div>
  );
}
