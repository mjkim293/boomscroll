import { useState, useEffect } from "react";
import { Coffee, Heart, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { getNickname } from "@/components/NicknameScreen";
import { useLanguage } from "@/contexts/LanguageContext";

const SUPPORT_URL = "https://buymeacoffee.com";
const SHOWN_KEY = "brainfeed-support-shown-date";

function wasShownToday(): boolean {
  try { const last = localStorage.getItem(SHOWN_KEY); if (!last) return false; return last === new Date().toDateString(); } catch { return false; }
}
function markShownToday() {
  try { localStorage.setItem(SHOWN_KEY, new Date().toDateString()); } catch {}
}

const excusesKo = [
  "이 앱은 개발자의 라면값으로 운영됩니다 🍜",
  "커피 한 잔이면 버그 3개를 더 잡을 수 있어요",
  "개발자가 아메리카노 없이 코딩하면 세미콜론을 빼먹습니다",
  "이 버튼은 개발자의 생존과 직결되어 있습니다",
  "광고 대신 여러분의 커피를 선택했습니다 (현명한 판단이었길...)",
  "개발자의 고양이도 사료를 먹어야 합니다 🐱",
  "이 앱의 서버비 = 개발자의 점심값 포기",
];
const excusesEn = [
  "This app runs on the developer's ramen budget 🍜",
  "One coffee = 3 more bugs fixed",
  "The developer forgets semicolons without americano",
  "This button is directly tied to the developer's survival",
  "We chose your coffee over ads (hoping it was wise...)",
  "The developer's cat also needs food 🐱",
  "Server costs = developer skipping lunch",
];

const reactionsKo = [
  "개발자가 감동의 눈물을 흘리고 있습니다... 🥹",
  "커피값이 아니라 희망을 주신 겁니다 ☕",
  "당신 덕분에 오늘도 세미콜론을 잊지 않겠습니다",
  "개발자의 호감도가 999 올랐습니다 📈",
  "이 은혜는 버그 없는 업데이트로 갚겠습니다 (약속은 못 함)",
];
const reactionsEn = [
  "The developer is crying tears of joy... 🥹",
  "You didn't just buy coffee — you gave hope ☕",
  "Thanks to you, no semicolons will be forgotten today",
  "Developer affinity +999 📈",
  "This kindness will be repaid with bug-free updates (no promises)",
];

const skipMessagesKo = [
  "괜찮아요... 익숙합니다... 🥲",
  "마음만 받을게요 (진심 아님)",
  "무료 유저도 사랑합니다 (조금 덜)",
  "다음에 또 물어볼 거예요 (포기 안 함)",
];
const skipMessagesEn = [
  "It's okay... I'm used to it... 🥲",
  "It's the thought that counts (not really)",
  "We love free users too (slightly less)",
  "We'll ask again next time (never giving up)",
];

export function SupportCard() {
  const { language, t } = useLanguage();
  const excuses = language === "en" ? excusesEn : excusesKo;
  const reactions = language === "en" ? reactionsEn : reactionsKo;
  const skipMessages = language === "en" ? skipMessagesEn : skipMessagesKo;

  const [excuse] = useState(() => excuses[Math.floor(Math.random() * excuses.length)]);
  const [phase, setPhase] = useState<"ask" | "thanked" | "skipped">("ask");
  const [reaction] = useState(() => reactions[Math.floor(Math.random() * reactions.length)]);
  const [skipMsg] = useState(() => skipMessages[Math.floor(Math.random() * skipMessages.length)]);
  const [visible, setVisible] = useState(false);
  const nickname = getNickname();

  useEffect(() => {
    if (wasShownToday()) setVisible(false);
    else { setVisible(true); markShownToday(); }
  }, []);

  if (!visible) return null;

  return (
    <article className="border-b border-border px-4 py-6">
      <div className="rounded-2xl border-2 border-dashed border-accent/30 bg-gradient-to-br from-accent/10 via-primary/5 to-secondary/20 p-5 relative overflow-hidden">
        <div className="absolute -right-3 -top-3 text-6xl opacity-10 rotate-12 select-none">☕</div>
        <div className="absolute -left-2 -bottom-2 text-4xl opacity-10 -rotate-12 select-none">💸</div>

        {phase === "ask" && (
          <div className="relative z-10 animate-fade-in">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl">☕</span>
              <div>
                <p className="text-sm font-bold text-foreground">
                  {nickname ? t(`${nickname}님에게 드리는 부탁`, `A humble request, ${nickname}`) : t("개발자의 간곡한 부탁", "A humble request from the dev")}
                </p>
                <span className="text-[10px] text-accent font-medium">{t("1일 1간청", "Daily plea")}</span>
              </div>
            </div>

            <p className="text-sm text-foreground/80 leading-relaxed my-3 bg-secondary/50 rounded-lg px-3 py-2.5 border border-border/50">
              "{excuse}"
            </p>

            <div className="flex gap-2 mt-4">
              <button onClick={() => { window.open(SUPPORT_URL, "_blank"); setPhase("thanked"); }}
                className="flex-1 flex items-center justify-center gap-2 text-sm font-bold py-3 rounded-xl bg-accent text-accent-foreground active:scale-95 transition-all">
                <Coffee className="w-4 h-4" />
                {t("커피 쏘기 ☕", "Buy a coffee ☕")}
              </button>
              <button onClick={() => setPhase("skipped")}
                className="px-4 py-3 rounded-xl border border-border text-muted-foreground text-xs active:scale-95 transition-all hover:text-foreground">
                {t("다음에...", "Maybe later...")}
              </button>
            </div>

            <p className="text-center text-[10px] text-muted-foreground/40 mt-3">
              {t("이 카드는 하루에 한 번만 나타납니다. 진짜로.", "This card only appears once a day. Really.")}
            </p>
          </div>
        )}

        {phase === "thanked" && (
          <div className="relative z-10 animate-scale-in text-center py-4 space-y-3">
            <div className="text-5xl">🫶</div>
            <p className="text-sm font-bold text-foreground">{reaction}</p>
            <div className="flex items-center justify-center gap-1">
              <Heart className="w-3 h-3 text-red-400 fill-current" />
              <Heart className="w-4 h-4 text-red-400 fill-current" />
              <Heart className="w-3 h-3 text-red-400 fill-current" />
            </div>
          </div>
        )}

        {phase === "skipped" && (
          <div className="relative z-10 animate-fade-in text-center py-4 space-y-2">
            <div className="text-4xl">🥲</div>
            <p className="text-sm text-muted-foreground">{skipMsg}</p>
          </div>
        )}
      </div>
    </article>
  );
}
