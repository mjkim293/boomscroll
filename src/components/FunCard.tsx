import { useState, useEffect, useRef, useCallback } from "react";
import { cn } from "@/lib/utils";
import type { FunCardType } from "@/hooks/useFunCards";

// ====== SHARED WRAPPER ======
function FunWrapper({ emoji, label, children }: { emoji: string; label: string; children: React.ReactNode }) {
  return (
    <article className="border-b border-border px-4 py-5 bg-gradient-to-br from-accent/5 to-secondary/10">
      <div className="flex gap-3">
        <div className="text-3xl pt-1 select-none">{emoji}</div>
        <div className="flex-1 min-w-0">
          <span className="text-xs font-medium px-2 py-0.5 rounded-full border border-accent/30 bg-accent/10 text-accent">
            🎪 {label}
          </span>
          <div className="mt-3">{children}</div>
        </div>
      </div>
    </article>
  );
}

// ====== 1. MEAL ROULETTE ======
const meals = [
  "떡볶이 🌶️", "김치찌개 🍲", "피자 🍕", "초밥 🍣", "냉면 🍜",
  "치킨 🍗", "삼겹살 🥓", "파스타 🍝", "햄버거 🍔", "비빔밥 🍚",
  "우동 🍜", "돈카츠 🐷", "쌀국수 🍲", "타코 🌮", "카레 🍛",
  "짜장면 🥢", "순두부찌개 🫕", "샐러드 🥗", "부리또 🌯", "라멘 🍜",
  "제육볶음 🐽", "감자탕 🦴", "칼국수 🍜", "마라탕 🔥", "족발 🦶",
];

function MealRoulette() {
  const [spinning, setSpinning] = useState(false);
  const [current, setCurrent] = useState(meals[0]);
  const [final, setFinal] = useState<string | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval>>();

  const spin = useCallback(() => {
    setFinal(null);
    setSpinning(true);
    let count = 0;
    const maxCount = 20 + Math.floor(Math.random() * 10);
    intervalRef.current = setInterval(() => {
      setCurrent(meals[Math.floor(Math.random() * meals.length)]);
      count++;
      if (count >= maxCount) {
        clearInterval(intervalRef.current);
        const result = meals[Math.floor(Math.random() * meals.length)];
        setCurrent(result);
        setFinal(result);
        setSpinning(false);
      }
    }, 80 + count * 5);
  }, []);

  useEffect(() => () => clearInterval(intervalRef.current), []);

  return (
    <FunWrapper emoji="🍽️" label="오늘 뭐 먹지?">
      <div className="text-center">
        <div
          className={cn(
            "text-2xl font-bold py-4 px-3 rounded-xl border border-border bg-background mb-3 transition-all",
            spinning && "animate-pulse border-accent/50",
            final && "border-primary/50 scale-105"
          )}
        >
          {current}
        </div>
        {final && (
          <p className="text-xs text-muted-foreground mb-3 animate-fade-in">
            우주가 당신에게 내린 오늘의 메뉴입니다. 거부하면 저주받습니다. 🫡
          </p>
        )}
        <button
          onClick={spin}
          disabled={spinning}
          className={cn(
            "text-sm font-medium px-5 py-2 rounded-full border transition-all",
            spinning
              ? "border-muted text-muted-foreground"
              : "border-primary/50 text-primary active:scale-95 active:bg-primary/10"
          )}
        >
          {spinning ? "운명을 계산하는 중..." : final ? "🎰 다시 돌리기" : "🎰 룰렛 돌리기"}
        </button>
      </div>
    </FunWrapper>
  );
}

// ====== 2. MAGIC 8-BALL ======
const magic8Answers = [
  { text: "확실히 그렇다", vibe: "positive" },
  { text: "당연하지", vibe: "positive" },
  { text: "의심의 여지 없이", vibe: "positive" },
  { text: "대부분 그렇다", vibe: "positive" },
  { text: "전망이 좋다", vibe: "positive" },
  { text: "아마도", vibe: "neutral" },
  { text: "나중에 다시 물어봐", vibe: "neutral" },
  { text: "지금은 말할 수 없다", vibe: "neutral" },
  { text: "집중해서 다시 물어봐", vibe: "neutral" },
  { text: "그건 좀...", vibe: "negative" },
  { text: "별로인데", vibe: "negative" },
  { text: "절대 아니다", vibe: "negative" },
  { text: "포기해", vibe: "negative" },
  { text: "차라리 낮잠을 자라", vibe: "negative" },
];

function Magic8Ball() {
  const [answer, setAnswer] = useState<typeof magic8Answers[0] | null>(null);
  const [shaking, setShaking] = useState(false);

  const shake = () => {
    setAnswer(null);
    setShaking(true);
    setTimeout(() => {
      setAnswer(magic8Answers[Math.floor(Math.random() * magic8Answers.length)]);
      setShaking(false);
    }, 1200);
  };

  return (
    <FunWrapper emoji="🎱" label="매직 8볼">
      <p className="text-xs text-muted-foreground mb-3">
        마음속으로 예/아니오 질문을 떠올리고 흔들어보세요.
      </p>
      <div className="text-center">
        <button
          onClick={shake}
          disabled={shaking}
          className={cn(
            "w-28 h-28 rounded-full bg-foreground text-background mx-auto flex items-center justify-center transition-all",
            shaking && "animate-[wiggle_0.15s_ease-in-out_infinite]",
          )}
          style={shaking ? { animation: "wiggle 0.15s ease-in-out infinite" } : {}}
        >
          {shaking ? (
            <span className="text-3xl">🎱</span>
          ) : answer ? (
            <span className={cn(
              "text-xs font-bold px-2 leading-tight",
              answer.vibe === "positive" && "text-emerald-400",
              answer.vibe === "negative" && "text-red-400",
            )}>
              {answer.text}
            </span>
          ) : (
            <span className="text-lg font-bold">8</span>
          )}
        </button>
        {!shaking && !answer && (
          <p className="text-[10px] text-muted-foreground mt-2">탭해서 흔들기</p>
        )}
        {answer && (
          <button
            onClick={shake}
            className="text-[10px] text-primary/60 mt-2 active:text-primary"
          >
            다시 흔들기
          </button>
        )}
      </div>
    </FunWrapper>
  );
}

// ====== 3. PAST LIFE ANIMAL ======
const pastLives = [
  { animal: "🦫 캐나다 북부의 외로운 비버", desc: "댐 건설에 재능이 있었지만 동료들과의 소통에 어려움을 겪었습니다. 결국 혼자 세계 최대의 댐을 만들었으나, 아무도 칭찬해주지 않았습니다." },
  { animal: "🦥 코스타리카의 철학적 나무늘보", desc: "하루 20시간을 자며 존재의 의미를 고찰했습니다. '빠른 것이 좋은 것이 아니다'라는 명언을 남겼으나, 아무도 들은 사람이 없습니다." },
  { animal: "🐙 마리아나 해구의 은둔 문어", desc: "8개의 팔로 동시에 8권의 책을 읽을 수 있었습니다. IQ 추정치 340. 그러나 수명이 2년이라 박사과정을 마치지 못했습니다." },
  { animal: "🦔 영국 시골의 편집증적 고슴도치", desc: "모든 것에 가시를 세웠지만, 사실 누구보다 포옹받고 싶었습니다. 유일한 친구는 달팽이였습니다." },
  { animal: "🐧 남극의 방향치 펭귄", desc: "매번 반대 방향으로 이동해 결국 새로운 어장을 발견했습니다. 실수가 혁신이 된 드문 케이스." },
  { animal: "🦜 아마존의 TMI 앵무새", desc: "인간의 말을 완벽히 구사했지만, 주로 험담과 비밀을 폭로하는 데 사용했습니다. 3개 부족에서 추방당했습니다." },
  { animal: "🐈 이집트 왕궁의 건방진 고양이", desc: "파라오보다 대우가 좋았으며, 하루 일과는 잠, 식사, 경멸의 눈빛 보내기였습니다. 사후 미라로 제작되었습니다." },
  { animal: "🦎 갈라파고스의 ADHD 이구아나", desc: "한 바위에 5분 이상 앉아있지 못했습니다. 덕분에 섬 전체의 지리에 대해 누구보다 빠삭했습니다." },
  { animal: "🐋 태평양의 노래하는 고래", desc: "매년 새 앨범을 발표했지만 평론가(돌고래)들의 혹평에 시달렸습니다. '상업적이다'라는 평가가 특히 아팠습니다." },
  { animal: "🦩 플로리다의 허세 플라밍고", desc: "한쪽 발로 서는 것은 멋이 아니라 다른 발에 쥐가 나서였습니다. 이 비밀은 사후 300년이 지나서야 밝혀졌습니다." },
];

function PastLifeAnimal() {
  const [current, setCurrent] = useState<typeof pastLives[0] | null>(null);

  const reveal = () => {
    setCurrent(pastLives[Math.floor(Math.random() * pastLives.length)]);
  };

  return (
    <FunWrapper emoji="🔮" label="당신의 전생">
      {!current ? (
        <div className="text-center">
          <p className="text-xs text-muted-foreground mb-3">
            당신의 전생 동물을 알아보시겠습니까? (과학적 근거: 없음)
          </p>
          <button
            onClick={reveal}
            className="text-sm font-medium px-5 py-2 rounded-full border border-primary/50 text-primary active:scale-95 active:bg-primary/10 transition-all"
          >
            전생 보기 👁️
          </button>
        </div>
      ) : (
        <div className="animate-fade-in">
          <h3 className="font-display font-bold text-sm text-foreground mb-2">
            당신은 전생에...
          </h3>
          <p className="text-base font-semibold text-primary mb-2">{current.animal}</p>
          <p className="text-xs text-muted-foreground leading-relaxed bg-secondary/50 rounded-lg px-3 py-2.5">
            {current.desc}
          </p>
          <button
            onClick={reveal}
            className="mt-3 text-[10px] text-primary/60 active:text-primary"
          >
            다른 전생 보기 (환생이 여러 번이었을 수 있으므로)
          </button>
        </div>
      )}
    </FunWrapper>
  );
}

// ====== 4. USELESS STATS ======
const uselessStats = [
  () => ({ label: "현재 멸종 위험도", value: `${(Math.random() * 0.001).toFixed(6)}%`, note: "소행성 충돌 기준. 내일은 다를 수 있음" }),
  () => ({ label: "당신과 가장 가까운 공룡", value: ["트리케라톱스", "벨로키랍토르", "스테고사우루스", "파라사우롤로푸스"][Math.floor(Math.random() * 4)], note: "DNA 유사도 0.00001% 기준" }),
  () => ({ label: "현재 우주에서의 이동 속도", value: `${(Math.random() * 100 + 600).toFixed(1)}km/s`, note: "태양계 기준 자전+공전+은하 이동 합산" }),
  () => ({ label: "지금 이 순간 당신 몸의 원자 수", value: `약 7.0×10²⁷개`, note: "그 중 절반 이상이 별에서 왔음 ⭐" }),
  () => ({ label: "오늘 깜빡인 횟수 (추정)", value: `약 ${Math.floor(Math.random() * 5000 + 8000)}회`, note: "평균 분당 15-20회 × 깨어있는 시간" }),
  () => ({ label: "현재 뇌 온도", value: `${(36.5 + Math.random() * 1.5).toFixed(1)}°C`, note: "열심히 생각하면 올라갑니다 (진짜로)" }),
  () => ({ label: "평행우주에서 당신의 직업", value: ["우주 택배기사", "화성 부동산 중개인", "AI 심리상담사", "양자 요리사", "시간여행 가이드"][Math.floor(Math.random() * 5)], note: "다중우주 이론 기반 (아님)" }),
  () => ({ label: "현재 장내 미생물 만족도", value: `${Math.floor(Math.random() * 40 + 60)}%`, note: "마지막 식사에 크게 좌우됨" }),
];

function UselessStats() {
  const [stats, setStats] = useState(() =>
    [0, 1, 2].map(() => uselessStats[Math.floor(Math.random() * uselessStats.length)]())
  );

  const reroll = () => {
    setStats([0, 1, 2].map(() => uselessStats[Math.floor(Math.random() * uselessStats.length)]()));
  };

  return (
    <FunWrapper emoji="📊" label="쓸데없는 오늘의 능력치">
      <div className="space-y-2.5">
        {stats.map((s, i) => (
          <div key={i} className="bg-secondary/50 rounded-lg px-3 py-2.5">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xs text-muted-foreground">{s.label}</span>
              <span className="text-sm font-bold text-foreground shrink-0">{s.value}</span>
            </div>
            <p className="text-[10px] text-muted-foreground/60 mt-0.5">{s.note}</p>
          </div>
        ))}
      </div>
      <button
        onClick={reroll}
        className="mt-3 text-[10px] text-primary/60 active:text-primary"
      >
        🎲 능력치 다시 굴리기
      </button>
    </FunWrapper>
  );
}

// ====== 5. BRAIN BGM ======
const bgmList = [
  { song: "에릭 사티 — 짐노페디 1번", reason: "당신의 뇌파가 고요한 호수를 원하고 있습니다", genre: "클래식" },
  { song: "Daft Punk — Around the World", reason: "뉴런들이 반복적 자극을 갈구하고 있습니다", genre: "일렉트로닉" },
  { song: "모차르트 — 터키 행진곡", reason: "도파민 수치가 경쾌함을 요구합니다", genre: "클래식" },
  { song: "Radiohead — Everything In Its Right Place", reason: "전두엽이 질서를 원하지만 혼돈도 괜찮다고 합니다", genre: "얼터너티브" },
  { song: "Bill Evans — Waltz for Debby", reason: "해마체가 따뜻한 기억을 소환하고 있습니다", genre: "재즈" },
  { song: "Hans Zimmer — Time", reason: "편도체가 웅장한 서사를 갈구합니다", genre: "영화음악" },
  { song: "Mac DeMarco — Chamber of Reflection", reason: "부교감신경이 나른한 오후를 권장합니다", genre: "인디" },
  { song: "Chopin — 빗방울 전주곡", reason: "청각 피질이 규칙적 불규칙을 원합니다", genre: "클래식" },
  { song: "Tame Impala — Let It Happen", reason: "기저핵이 흐름에 몸을 맡기라 합니다", genre: "사이키델릭" },
  { song: "Nujabes — Aruarian Dance", reason: "전두엽과 변연계가 동시에 평화를 선언했습니다", genre: "로파이" },
];

function BrainBGM() {
  const [result, setResult] = useState<typeof bgmList[0] | null>(null);
  const [analyzing, setAnalyzing] = useState(false);

  const analyze = () => {
    setResult(null);
    setAnalyzing(true);
    setTimeout(() => {
      setResult(bgmList[Math.floor(Math.random() * bgmList.length)]);
      setAnalyzing(false);
    }, 2000);
  };

  return (
    <FunWrapper emoji="🎵" label="뇌 BGM 분석기">
      <div className="text-center">
        {analyzing ? (
          <div className="py-4 animate-pulse">
            <p className="text-xs text-muted-foreground">뇌파 분석 중...</p>
            <div className="flex justify-center gap-1 mt-2">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="w-1 bg-primary/60 rounded-full animate-pulse"
                  style={{
                    height: `${12 + Math.random() * 20}px`,
                    animationDelay: `${i * 100}ms`,
                  }}
                />
              ))}
            </div>
          </div>
        ) : result ? (
          <div className="animate-fade-in text-left">
            <p className="text-[10px] text-muted-foreground mb-1">뇌파 분석 결과, 지금 흘러나와야 할 BGM:</p>
            <div className="bg-secondary/50 rounded-lg px-3 py-3 mb-2">
              <p className="text-sm font-semibold text-foreground">🎧 {result.song}</p>
              <span className="text-[10px] text-primary/70 font-medium">{result.genre}</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed italic">
              "{result.reason}"
            </p>
            <button
              onClick={analyze}
              className="mt-3 text-[10px] text-primary/60 active:text-primary"
            >
              다시 분석하기 (뇌파는 변덕스러우니까)
            </button>
          </div>
        ) : (
          <>
            <p className="text-xs text-muted-foreground mb-3">
              당신의 뇌파를 분석하여 지금 들어야 할 BGM을 추천합니다.
            </p>
            <button
              onClick={analyze}
              className="text-sm font-medium px-5 py-2 rounded-full border border-primary/50 text-primary active:scale-95 active:bg-primary/10 transition-all"
            >
              🧠 뇌파 스캔 시작
            </button>
          </>
        )}
      </div>
    </FunWrapper>
  );
}

// ====== 6. MEANINGLESS TIMER ======
function MeaninglessTimer() {
  const [phase, setPhase] = useState<"idle" | "counting" | "done">("idle");
  const [count, setCount] = useState(3);

  const start = () => {
    setPhase("counting");
    setCount(3);
    let c = 3;
    const iv = setInterval(() => {
      c--;
      setCount(c);
      if (c <= 0) {
        clearInterval(iv);
        setPhase("done");
      }
    }, 1000);
  };

  return (
    <FunWrapper emoji="⏱️" label="아무 의미 없는 타이머">
      <div className="text-center">
        {phase === "idle" && (
          <>
            <p className="text-xs text-muted-foreground mb-3">
              지금부터 정확히 아무 일도 일어나지 않는 시간을 잽니다.
            </p>
            <button
              onClick={start}
              className="text-sm font-medium px-5 py-2 rounded-full border border-primary/50 text-primary active:scale-95 active:bg-primary/10 transition-all"
            >
              시작 ▶️
            </button>
          </>
        )}
        {phase === "counting" && (
          <div className="py-4">
            <div className="text-5xl font-bold text-primary animate-pulse mb-2">{count}</div>
            <p className="text-xs text-muted-foreground animate-pulse">아무 일도 일어나지 않는 중...</p>
          </div>
        )}
        {phase === "done" && (
          <div className="py-2 animate-fade-in">
            <div className="text-3xl mb-2">🎊</div>
            <p className="text-sm font-bold text-foreground mb-1">
              축하합니다!
            </p>
            <p className="text-xs text-muted-foreground mb-3">
              정확히 3초 동안 아무 일도 일어나지 않았습니다.
              <br />
              이 시간은 환불되지 않습니다.
            </p>
            <button
              onClick={() => { setPhase("idle"); }}
              className="text-[10px] text-primary/60 active:text-primary"
            >
              한 번 더 (왜?)
            </button>
          </div>
        )}
      </div>
    </FunWrapper>
  );
}

// ====== EXPORTS ======
export function FunCard({ type }: { type: FunCardType }) {
  switch (type) {
    case "meal": return <MealRoulette />;
    case "magic8": return <Magic8Ball />;
    case "pastlife": return <PastLifeAnimal />;
    case "stats": return <UselessStats />;
    case "bgm": return <BrainBGM />;
    case "timer": return <MeaninglessTimer />;
    default: return null;
  }
}
