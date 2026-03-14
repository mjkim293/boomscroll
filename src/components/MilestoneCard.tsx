import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import type { Language } from "@/contexts/LanguageContext";

interface MilestoneMsg { title: string; subtitle: string; emoji: string }

const milestoneMessagesKo: { threshold: number; getMessage: (count: number) => MilestoneMsg }[] = [
  { threshold: 5, getMessage: () => ({ emoji: "🧠", title: "지식 5개 습득 완료!", subtitle: "이건 금붕어의 기억력(3초)보다 이미 5배 생산적인 시간이에요" }) },
  { threshold: 10, getMessage: () => ({ emoji: "⚡", title: "10개 돌파! 뇌 시냅스 활성화 중", subtitle: "같은 시간에 인스타 릴스 47개를 봤을 수도 있지만, 당신은 더 현명한 선택을 했어요" }) },
  { threshold: 15, getMessage: () => ({ emoji: "🔥", title: "15개! 칵테일파티에서 써먹을 소재 충전 완료", subtitle: "둠스크롤링 약 4분을 지식으로 전환했어요. 뇌가 고마워하는 중" }) },
  { threshold: 20, getMessage: () => ({ emoji: "🚀", title: "20개 — 위키피디아 토끼굴 1회분", subtitle: "이 속도면 하루에 책 한 챕터 분량의 잡학을 섭취하는 셈이에요" }) },
  { threshold: 30, getMessage: () => ({ emoji: "🏆", title: "30개! 당신은 공식 지식 중독자", subtitle: "TikTok 평균 세션(10분) 동안 약 90개 영상 대신 30개 지식을 선택한 당신에게 경의를" }) },
  { threshold: 40, getMessage: () => ({ emoji: "🌟", title: "40개 — 소규모 강의 1회분 클리어", subtitle: "이 정도면 '아는 척'이 아니라 진짜 아는 겁니다" }) },
  { threshold: 50, getMessage: () => ({ emoji: "👑", title: "50개! 오늘의 뇌 MVP", subtitle: "평균 한국인의 하루 SNS 시간(1시간 13분) 중 일부를 가장 가치있게 쓰는 중" }) },
];

const milestoneMessagesEn: { threshold: number; getMessage: (count: number) => MilestoneMsg }[] = [
  { threshold: 5, getMessage: () => ({ emoji: "🧠", title: "5 facts learned!", subtitle: "That's already 5x more productive than a goldfish's 3-second memory" }) },
  { threshold: 10, getMessage: () => ({ emoji: "⚡", title: "10 down! Brain synapses firing", subtitle: "You could've watched 47 Instagram reels, but you made the wiser choice" }) },
  { threshold: 15, getMessage: () => ({ emoji: "🔥", title: "15! Cocktail party ammo loaded", subtitle: "You've converted ~4 minutes of doomscrolling into knowledge. Your brain thanks you" }) },
  { threshold: 20, getMessage: () => ({ emoji: "🚀", title: "20 — One Wikipedia rabbit hole's worth", subtitle: "At this pace, you're absorbing a book chapter's worth of trivia per day" }) },
  { threshold: 30, getMessage: () => ({ emoji: "🏆", title: "30! You're officially a knowledge addict", subtitle: "Instead of ~90 TikTok videos in 10 minutes, you chose 30 knowledge cards. Respect." }) },
  { threshold: 40, getMessage: () => ({ emoji: "🌟", title: "40 — Small lecture cleared", subtitle: "At this point it's not 'faking it' — you actually know things" }) },
  { threshold: 50, getMessage: () => ({ emoji: "👑", title: "50! Today's Brain MVP", subtitle: "You're spending your daily social media time more wisely than most" }) },
];

function getDynamicMilestone(count: number, lang: Language): MilestoneMsg {
  const doomscrollMinutes = Math.round(count * 0.4);
  if (lang === "en") {
    const funFacts = [
      `You saved ~${doomscrollMinutes} minutes of doomscrolling 🎉`,
      `That's ${Math.floor(count / 15)} liberal arts lectures worth of trivia`,
      `Your brain is throwing a happiness hormone party right now 🧪`,
      `Connect these facts and a new idea might just pop up`,
    ];
    return {
      emoji: ["🎯", "💫", "🧩", "🎪", "🌈"][Math.floor(Math.random() * 5)],
      title: `${count} facts!`,
      subtitle: funFacts[Math.floor(Math.random() * funFacts.length)],
    };
  }
  const funFacts = [
    `둠스크롤링 약 ${doomscrollMinutes}분을 아꼈어요 🎉`,
    `이건 대학 교양 수업 ${Math.floor(count / 15)}회분의 잡학이에요`,
    `당신의 뇌는 지금 행복 호르몬 파티 중 🧪`,
    `이 지식들을 연결하면 새로운 아이디어가 떠오를지도?`,
  ];
  return {
    emoji: ["🎯", "💫", "🧩", "🎪", "🌈"][Math.floor(Math.random() * 5)],
    title: `${count}개 돌파!`,
    subtitle: funFacts[Math.floor(Math.random() * funFacts.length)],
  };
}

export function getMilestoneForIndex(cardIndex: number, lang: Language = "ko"): MilestoneMsg | null {
  const viewedCount = cardIndex + 1;
  const messages = lang === "en" ? milestoneMessagesEn : milestoneMessagesKo;
  const predefined = messages.find((m) => m.threshold === viewedCount);
  if (predefined) return predefined.getMessage(viewedCount);
  if (viewedCount > 50 && viewedCount % 25 === 0) return getDynamicMilestone(viewedCount, lang);
  return null;
}

export function MilestoneCard({ milestone }: { milestone: MilestoneMsg }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className={cn(
      "mx-4 my-3 rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/5 via-background to-accent/5 px-5 py-6 text-center transition-all duration-700",
      visible ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-4"
    )}>
      <div className="text-4xl mb-3 animate-bounce">{milestone.emoji}</div>
      <h3 className="font-display font-bold text-base text-foreground mb-1.5">{milestone.title}</h3>
      <p className="text-xs text-muted-foreground leading-relaxed max-w-[280px] mx-auto">{milestone.subtitle}</p>
      <div className="mt-3 flex items-center justify-center gap-1">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="w-1.5 h-1.5 rounded-full bg-primary/40 animate-pulse" style={{ animationDelay: `${i * 150}ms` }} />
        ))}
      </div>
    </div>
  );
}
