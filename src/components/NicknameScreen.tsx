import { useState, useCallback } from "react";
import { cn } from "@/lib/utils";
import { RotateCcw, Sparkles, AlertTriangle, Lightbulb } from "lucide-react";

const STORAGE_KEY = "brainfeed-nickname";

const adjectives1 = [
  "풀뜯어먹는", "하늘을나는", "몰래숨는", "뒹굴거리는", "철학하는",
  "코딩하는", "명상하는", "잠자는", "울먹이는", "춤추는",
  "킁킁거리는", "멍때리는", "삐진", "배고픈", "졸린",
  "수상한", "당당한", "소심한", "빛나는", "어리둥절한",
  "야생의", "도시의", "우주의", "심해의", "차원을넘는",
  "시간을거스르는", "투명한", "반짝이는", "거대한", "초소형",
  "감성적인", "논리적인", "쓸데없이멋진", "과대포장된", "언더레이티드",
];

const adjectives2 = [
  "귀여운", "포악한", "젠틀한", "나른한", "열정적인",
  "비밀스러운", "느긋한", "급한", "우아한", "촌스러운",
  "엉뚱한", "진지한", "허당인", "카리스마있는", "4차원",
  "눈물겨운", "웃긴", "감동적인", "비현실적인", "클래식한",
];

const nouns = [
  "강아지", "고양이", "카피바라", "수달", "펭귄",
  "너구리", "알파카", "해파리", "문어", "나무늘보",
  "미어캣", "두더지", "오리너구리", "딱따구리", "카멜레온",
  "판다", "레서판다", "치와와", "고슴도치", "햄스터",
  "플랑크톤", "다람쥐", "부엉이", "두루미", "해마",
  "코알라", "아홀로틀", "쿼카", "비버", "수리부엉이",
];

function generateNickname(): string {
  const a1 = adjectives1[Math.floor(Math.random() * adjectives1.length)];
  const a2 = adjectives2[Math.floor(Math.random() * adjectives2.length)];
  const n = nouns[Math.floor(Math.random() * nouns.length)];
  // Sometimes use 1 adjective, sometimes 2
  return Math.random() > 0.4 ? `${a1} ${a2} ${n}` : `${a1} ${n}`;
}

export function getNickname(): string | null {
  try { return localStorage.getItem(STORAGE_KEY); } catch { return null; }
}

function saveNickname(name: string) {
  try { localStorage.setItem(STORAGE_KEY, name); } catch {}
}

export function NicknameScreen({ onComplete }: { onComplete: (name: string) => void }) {
  const [nickname, setNickname] = useState(() => generateNickname());
  const [rollsLeft, setRollsLeft] = useState(2); // 0-indexed: first one is free, 2 rerolls left
  const [confirming, setConfirming] = useState(false);
  const [forced, setForced] = useState(false);
  const [fadeIn, setFadeIn] = useState(true);

  const handleReroll = useCallback(() => {
    if (rollsLeft <= 0) return;
    const newName = generateNickname();
    setNickname(newName);
    setRollsLeft(prev => prev - 1);
    setConfirming(false);

    // If this was the last reroll, force it
    if (rollsLeft === 1) {
      setForced(true);
      setTimeout(() => {
        saveNickname(newName);
        setTimeout(() => onComplete(newName), 2000);
      }, 500);
    }
  }, [rollsLeft, onComplete]);

  const handleConfirm = () => {
    saveNickname(nickname);
    onComplete(nickname);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6">
      <div className={cn("w-full max-w-sm space-y-8 transition-all duration-500", fadeIn ? "animate-fade-in" : "")}>
        {/* Header */}
        <div className="text-center space-y-2">
          <Lightbulb className="w-12 h-12 mx-auto mb-4 text-primary" aria-hidden="true" />
          <h1 className="font-display font-bold text-2xl text-foreground">Boomscroll.</h1>
          <p className="text-sm text-muted-foreground">Socially acceptable doomscrolling.</p>
        </div>

        {/* Nickname Display */}
        <div className="bg-secondary/50 border border-border rounded-2xl px-5 py-6 text-center space-y-3">
          <p className="text-[10px] text-muted-foreground uppercase tracking-wider">당신의 닉네임</p>
          <p className="text-xl font-bold text-foreground leading-snug animate-scale-in" key={nickname}>
            {nickname}
          </p>
          {!forced && (
            <p className="text-[10px] text-muted-foreground/60">
              다시 뽑기 {rollsLeft}회 남음
            </p>
          )}
        </div>

        {/* Forced message */}
        {forced && (
          <div className="animate-fade-in text-center space-y-2">
            <div className="flex items-center justify-center gap-2 text-primary">
              <AlertTriangle className="w-4 h-4" />
              <span className="text-sm font-semibold">기회를 다 쓰셨습니다</span>
            </div>
            <p className="text-xs text-muted-foreground">
              이제부터 당신은 <span className="text-foreground font-bold">"{nickname}"</span>입니다.
            </p>
            <p className="text-[10px] text-muted-foreground/50">돌이킬 수 없습니다. 영원히.</p>
          </div>
        )}

        {/* Buttons */}
        {!forced && !confirming && (
          <div className="space-y-3">
            <button
              onClick={() => setConfirming(true)}
              className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              이 이름으로 시작하기
            </button>
            {rollsLeft > 0 && (
              <button
                onClick={handleReroll}
                className="w-full py-3 rounded-xl border border-border text-muted-foreground text-sm hover:text-foreground transition-colors flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                다시 뽑기 ({rollsLeft}회 남음)
              </button>
            )}
          </div>
        )}

        {/* Confirmation */}
        {!forced && confirming && (
          <div className="space-y-3 animate-fade-in">
            <div className="bg-destructive/10 border border-destructive/20 rounded-xl px-4 py-3 text-center">
              <p className="text-sm text-foreground font-medium mb-1">
                진짜 <span className="text-primary">"{nickname}"</span>(으)로 하시겠습니까?
              </p>
              <p className="text-[10px] text-destructive">⚠️ 한번 정하면 절대 바꿀 수 없습니다</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setConfirming(false)}
                className="flex-1 py-2.5 rounded-xl border border-border text-muted-foreground text-sm hover:text-foreground transition-colors"
              >
                잠깐만...
              </button>
              <button
                onClick={handleConfirm}
                className="flex-1 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors"
              >
                각오 완료
              </button>
            </div>
          </div>
        )}

        <p className="text-center text-[10px] text-muted-foreground/40">
          이 닉네임은 매우 진지한 알고리즘으로 생성됩니다
        </p>
      </div>
    </div>
  );
}
