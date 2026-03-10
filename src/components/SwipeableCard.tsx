import { useRef, useState, type ReactNode } from "react";
import { Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface SwipeableCardProps {
  children: ReactNode;
  onSwipeLeft: () => void;
}

const THRESHOLD = 100;

export function SwipeableCard({ children, onSwipeLeft }: SwipeableCardProps) {
  const startX = useRef(0);
  const startY = useRef(0);
  const currentX = useRef(0);
  const swiping = useRef(false);
  const [offsetX, setOffsetX] = useState(0);
  const [dismissed, setDismissed] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const elRef = useRef<HTMLDivElement>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    startX.current = e.touches[0].clientX;
    startY.current = e.touches[0].clientY;
    currentX.current = 0;
    swiping.current = false;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    const dx = e.touches[0].clientX - startX.current;
    const dy = e.touches[0].clientY - startY.current;

    // Only swipe left, and only if horizontal movement dominates
    if (!swiping.current && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      swiping.current = true;
    }

    if (swiping.current && dx < 0) {
      e.preventDefault();
      currentX.current = dx;
      setOffsetX(dx);
    }
  };

  const handleTouchEnd = () => {
    if (currentX.current < -THRESHOLD) {
      setTransitioning(true);
      setOffsetX(-window.innerWidth);
      setTimeout(() => {
        setDismissed(true);
        onSwipeLeft();
      }, 250);
    } else {
      setOffsetX(0);
    }
    swiping.current = false;
  };

  if (dismissed) return null;

  const progress = Math.min(Math.abs(offsetX) / THRESHOLD, 1);

  return (
    <div className="relative overflow-hidden">
      {/* Trash indicator behind */}
      <div
        className={cn(
          "absolute inset-0 flex items-center justify-end pr-6 transition-opacity",
          progress > 0.3 ? "opacity-100" : "opacity-0"
        )}
        style={{ backgroundColor: `hsl(0 84.2% 60.2% / ${progress * 0.3})` }}
      >
        <div className="flex items-center gap-2 text-destructive">
          <Trash2 className="w-5 h-5" />
          <span className="text-sm font-medium">삭제</span>
        </div>
      </div>

      {/* Card content */}
      <div
        ref={elRef}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className={cn(
          "relative bg-background",
          transitioning && "transition-transform duration-250 ease-out"
        )}
        style={{
          transform: `translateX(${offsetX}px)`,
          opacity: transitioning ? 0 : 1 - progress * 0.2,
        }}
      >
        {children}
      </div>
    </div>
  );
}
