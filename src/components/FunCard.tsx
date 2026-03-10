import { useState, useEffect, useRef, useCallback } from "react";
import { cn } from "@/lib/utils";
import type { FunCardType } from "@/hooks/useFunCards";
import { getLevelForPoints } from "@/hooks/useDevAffinity";
import {
  meals, magic8Answers, pastLives, uselessStats, bgmList,
  unitConversions, rocks, expressions, superpowers, horoscopes,
  certificates, ghostResults, colorMeanings, excuseTemplates,
  excuseReasons, conspiracies, pickupLines, debates
} from "@/data/fun-card-data";

const MAX_RETRIES = 3;

const exhaustedMessages = [
  "재밌지요? 😏 다음에 또 마주치면 그때 또 합시다",
  "오늘은 여기까지! 우연히 또 만나면 그때 또 놀아요 👋",
  "3번이면 충분해요. 다음 만남을 기약하며... ✨",
  "인연이 되면 또 만날 거예요. 스크롤을 계속하세요 🫡",
  "이 카드도 쉬어야 합니다. 다음에 봐요! 😴",
];

function getExhaustedMsg() {
  return exhaustedMessages[Math.floor(Math.random() * exhaustedMessages.length)];
}

function RetryButton({ retriesUsed, onRetry, label }: { retriesUsed: number; onRetry: () => void; label: string }) {
  if (retriesUsed >= MAX_RETRIES) {
    return (
      <p className="mt-3 text-[10px] text-muted-foreground/70 italic animate-fade-in">
        {getExhaustedMsg()}
      </p>
    );
  }
  return (
    <button onClick={onRetry} className="mt-3 text-[10px] text-primary/60 active:text-primary">
      {label} ({MAX_RETRIES - retriesUsed}회 남음)
    </button>
  );
}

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
  const [retries, setRetries] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval>>();

  const spin = useCallback(() => {
    setFinal(null);
    setSpinning(true);
    setRetries(r => r + 1);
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
        <div className={cn(
          "text-2xl font-bold py-4 px-3 rounded-xl border border-border bg-background mb-3 transition-all",
          spinning && "animate-pulse border-accent/50",
          final && "border-primary/50 scale-105"
        )}>
          {current}
        </div>
        {final && (
          <p className="text-xs text-muted-foreground mb-3 animate-fade-in">
            우주가 당신에게 내린 오늘의 메뉴입니다. 거부하면 저주받습니다. 🫡
          </p>
        )}
        {retries === 0 ? (
          <button onClick={spin} className="text-sm font-medium px-5 py-2 rounded-full border border-primary/50 text-primary active:scale-95 active:bg-primary/10 transition-all">
            🎰 룰렛 돌리기
          </button>
        ) : final && !spinning ? (
          <RetryButton retriesUsed={retries} onRetry={spin} label="🎰 다시 돌리기" />
        ) : spinning ? (
          <button disabled className="text-sm font-medium px-5 py-2 rounded-full border border-muted text-muted-foreground">
            운명을 계산하는 중...
          </button>
        ) : null}
      </div>
    </FunWrapper>
  );
}

// ====== 2. MAGIC 8-BALL ======
const magic8Answers = [
  { text: "확실히 그렇다", vibe: "positive" as const },
  { text: "당연하지", vibe: "positive" as const },
  { text: "의심의 여지 없이", vibe: "positive" as const },
  { text: "전망이 좋다", vibe: "positive" as const },
  { text: "아마도", vibe: "neutral" as const },
  { text: "나중에 다시 물어봐", vibe: "neutral" as const },
  { text: "지금은 말할 수 없다", vibe: "neutral" as const },
  { text: "집중해서 다시 물어봐", vibe: "neutral" as const },
  { text: "그건 좀...", vibe: "negative" as const },
  { text: "별로인데", vibe: "negative" as const },
  { text: "절대 아니다", vibe: "negative" as const },
  { text: "포기해", vibe: "negative" as const },
  { text: "차라리 낮잠을 자라", vibe: "negative" as const },
];

function Magic8Ball() {
  const [answer, setAnswer] = useState<typeof magic8Answers[0] | null>(null);
  const [shaking, setShaking] = useState(false);
  const [retries, setRetries] = useState(0);

  const shake = () => {
    setAnswer(null);
    setShaking(true);
    setRetries(r => r + 1);
    setTimeout(() => {
      setAnswer(magic8Answers[Math.floor(Math.random() * magic8Answers.length)]);
      setShaking(false);
    }, 1200);
  };

  return (
    <FunWrapper emoji="🎱" label="매직 8볼">
      <p className="text-xs text-muted-foreground mb-3">마음속으로 예/아니오 질문을 떠올리고 탭하세요.</p>
      <div className="text-center">
        <button onClick={retries < MAX_RETRIES ? shake : undefined} disabled={shaking || retries >= MAX_RETRIES} className={cn(
          "w-28 h-28 rounded-full bg-foreground text-background mx-auto flex items-center justify-center transition-all",
          shaking && "animate-wiggle"
        )}>
          {shaking ? <span className="text-3xl">🎱</span>
            : answer ? <span className={cn("text-xs font-bold px-2 leading-tight",
              answer.vibe === "positive" ? "text-emerald-400" : answer.vibe === "negative" ? "text-red-400" : ""
            )}>{answer.text}</span>
            : <span className="text-lg font-bold">8</span>}
        </button>
        {!shaking && !answer && retries === 0 && <p className="text-[10px] text-muted-foreground mt-2">탭해서 흔들기</p>}
        {answer && <RetryButton retriesUsed={retries} onRetry={shake} label="다시 흔들기" />}
      </div>
    </FunWrapper>
  );
}

// ====== 3. PAST LIFE ANIMAL ======
const pastLives = [
  { animal: "🦫 캐나다 북부의 외로운 비버", desc: "댐 건설에 재능이 있었지만 동료들과의 소통에 어려움을 겪었습니다. 결국 혼자 세계 최대의 댐을 만들었으나, 아무도 칭찬해주지 않았습니다." },
  { animal: "🦥 코스타리카의 철학적 나무늘보", desc: "하루 20시간을 자며 존재의 의미를 고찰했습니다. '빠른 것이 좋은 것이 아니다'라는 명언을 남겼으나, 아무도 들은 사람이 없습니다." },
  { animal: "🐙 마리아나 해구의 은둔 문어", desc: "8개의 팔로 동시에 8권의 책을 읽을 수 있었습니다. IQ 추정치 340. 수명이 2년이라 박사과정을 마치지 못했습니다." },
  { animal: "🦔 영국 시골의 편집증적 고슴도치", desc: "모든 것에 가시를 세웠지만, 사실 누구보다 포옹받고 싶었습니다. 유일한 친구는 달팽이였습니다." },
  { animal: "🐧 남극의 방향치 펭귄", desc: "매번 반대 방향으로 이동해 결국 새로운 어장을 발견했습니다. 실수가 혁신이 된 드문 케이스." },
  { animal: "🦜 아마존의 TMI 앵무새", desc: "인간의 말을 완벽히 구사했지만, 주로 험담과 비밀을 폭로하는 데 사용했습니다. 3개 부족에서 추방당했습니다." },
  { animal: "🐈 이집트 왕궁의 건방진 고양이", desc: "파라오보다 대우가 좋았으며, 하루 일과는 잠, 식사, 경멸의 눈빛 보내기였습니다." },
  { animal: "🦎 갈라파고스의 ADHD 이구아나", desc: "한 바위에 5분 이상 앉아있지 못했습니다. 덕분에 섬 전체의 지리에 대해 누구보다 빠삭했습니다." },
  { animal: "🐋 태평양의 노래하는 고래", desc: "매년 새 앨범을 발표했지만 평론가(돌고래)들의 혹평에 시달렸습니다. '상업적이다'라는 평가가 특히 아팠습니다." },
  { animal: "🦩 플로리다의 허세 플라밍고", desc: "한쪽 발로 서는 것은 멋이 아니라 다른 발에 쥐가 나서였습니다. 이 비밀은 사후 300년이 지나서야 밝혀졌습니다." },
];

function PastLifeAnimal() {
  const [current, setCurrent] = useState<typeof pastLives[0] | null>(null);
  const [retries, setRetries] = useState(0);
  const reveal = () => { setCurrent(pastLives[Math.floor(Math.random() * pastLives.length)]); setRetries(r => r + 1); };

  return (
    <FunWrapper emoji="🔮" label="당신의 전생">
      {!current ? (
        <div className="text-center">
          <p className="text-xs text-muted-foreground mb-3">당신의 전생 동물을 알아보시겠습니까? (과학적 근거: 없음)</p>
          <button onClick={reveal} className="text-sm font-medium px-5 py-2 rounded-full border border-primary/50 text-primary active:scale-95 active:bg-primary/10 transition-all">전생 보기 👁️</button>
        </div>
      ) : (
        <div className="animate-fade-in">
          <h3 className="font-display font-bold text-sm text-foreground mb-2">당신은 전생에...</h3>
          <p className="text-base font-semibold text-primary mb-2">{current.animal}</p>
          <p className="text-xs text-muted-foreground leading-relaxed bg-secondary/50 rounded-lg px-3 py-2.5">{current.desc}</p>
          <RetryButton retriesUsed={retries} onRetry={reveal} label="다른 전생 보기" />
        </div>
      )}
    </FunWrapper>
  );
}

// ====== 4. USELESS STATS ======
const uselessStats = [
  () => ({ label: "현재 멸종 위험도", value: `${(Math.random() * 0.001).toFixed(6)}%`, note: "소행성 충돌 기준" }),
  () => ({ label: "가장 가까운 공룡", value: ["트리케라톱스", "벨로키랍토르", "스테고사우루스"][Math.floor(Math.random() * 3)], note: "DNA 유사도 0.00001% 기준" }),
  () => ({ label: "우주에서의 이동 속도", value: `${(Math.random() * 100 + 600).toFixed(1)}km/s`, note: "자전+공전+은하 이동 합산" }),
  () => ({ label: "오늘 깜빡인 횟수", value: `약 ${Math.floor(Math.random() * 5000 + 8000)}회`, note: "분당 15-20회 추정" }),
  () => ({ label: "현재 뇌 온도", value: `${(36.5 + Math.random() * 1.5).toFixed(1)}°C`, note: "생각하면 올라감 (진짜)" }),
  () => ({ label: "평행우주 직업", value: ["우주 택배기사", "화성 부동산 중개인", "양자 요리사", "시간여행 가이드"][Math.floor(Math.random() * 4)], note: "다중우주 이론 기반 (아님)" }),
  () => ({ label: "장내 미생물 만족도", value: `${Math.floor(Math.random() * 40 + 60)}%`, note: "마지막 식사에 좌우됨" }),
  () => ({ label: "현재 카리스마 수치", value: `${Math.floor(Math.random() * 60 + 40)}/100`, note: "정확도: 의심스러움" }),
];

function UselessStats() {
  const [stats, setStats] = useState(() => [0, 1, 2].map(() => uselessStats[Math.floor(Math.random() * uselessStats.length)]()));
  const [retries, setRetries] = useState(0);
  const reroll = () => { setStats([0, 1, 2].map(() => uselessStats[Math.floor(Math.random() * uselessStats.length)]())); setRetries(r => r + 1); };

  return (
    <FunWrapper emoji="📊" label="쓸데없는 능력치">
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
      <RetryButton retriesUsed={retries} onRetry={reroll} label="🎲 능력치 다시 굴리기" />
    </FunWrapper>
  );
}

// ====== 5. BRAIN BGM ======
const bgmList = [
  { song: "에릭 사티 — 짐노페디 1번", reason: "뇌파가 고요한 호수를 원하고 있습니다", genre: "클래식" },
  { song: "Daft Punk — Around the World", reason: "뉴런들이 반복적 자극을 갈구합니다", genre: "일렉트로닉" },
  { song: "모차르트 — 터키 행진곡", reason: "도파민 수치가 경쾌함을 요구합니다", genre: "클래식" },
  { song: "Radiohead — Everything In Its Right Place", reason: "전두엽이 질서를 원하지만 혼돈도 괜찮다고 합니다", genre: "얼터너티브" },
  { song: "Hans Zimmer — Time", reason: "편도체가 웅장한 서사를 갈구합니다", genre: "영화음악" },
  { song: "Mac DeMarco — Chamber of Reflection", reason: "부교감신경이 나른한 오후를 권장합니다", genre: "인디" },
  { song: "Nujabes — Aruarian Dance", reason: "전두엽과 변연계가 동시에 평화를 선언했습니다", genre: "로파이" },
  { song: "Tame Impala — Let It Happen", reason: "기저핵이 흐름에 몸을 맡기라 합니다", genre: "사이키델릭" },
];

function BrainBGM() {
  const [result, setResult] = useState<typeof bgmList[0] | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [retries, setRetries] = useState(0);

  const analyze = () => {
    setResult(null);
    setAnalyzing(true);
    setRetries(r => r + 1);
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
                <div key={i} className="w-1 bg-primary/60 rounded-full animate-pulse" style={{ height: `${12 + Math.random() * 20}px`, animationDelay: `${i * 100}ms` }} />
              ))}
            </div>
          </div>
        ) : result ? (
          <div className="animate-fade-in text-left">
            <p className="text-[10px] text-muted-foreground mb-1">뇌파 분석 결과:</p>
            <div className="bg-secondary/50 rounded-lg px-3 py-3 mb-2">
              <p className="text-sm font-semibold text-foreground">🎧 {result.song}</p>
              <span className="text-[10px] text-primary/70 font-medium">{result.genre}</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed italic">"{result.reason}"</p>
            <RetryButton retriesUsed={retries} onRetry={analyze} label="다시 분석하기" />
          </div>
        ) : (
          <>
            <p className="text-xs text-muted-foreground mb-3">뇌파를 분석하여 BGM을 추천합니다.</p>
            <button onClick={analyze} className="text-sm font-medium px-5 py-2 rounded-full border border-primary/50 text-primary active:scale-95 active:bg-primary/10 transition-all">🧠 뇌파 스캔 시작</button>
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
      if (c <= 0) { clearInterval(iv); setPhase("done"); }
    }, 1000);
  };

  return (
    <FunWrapper emoji="⏱️" label="아무 의미 없는 타이머">
      <div className="text-center">
        {phase === "idle" && (
          <>
            <p className="text-xs text-muted-foreground mb-3">지금부터 정확히 아무 일도 일어나지 않는 시간을 잽니다.</p>
            <button onClick={start} className="text-sm font-medium px-5 py-2 rounded-full border border-primary/50 text-primary active:scale-95 active:bg-primary/10 transition-all">시작 ▶️</button>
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
            <p className="text-sm font-bold text-foreground mb-1">축하합니다!</p>
            <p className="text-xs text-muted-foreground mb-3">정확히 3초 동안 아무 일도 일어나지 않았습니다.<br />이 시간은 환불되지 않습니다.</p>
            <button onClick={() => setPhase("idle")} className="text-[10px] text-primary/60 active:text-primary">한 번 더 (왜?)</button>
          </div>
        )}
      </div>
    </FunWrapper>
  );
}

// ====== 7. USELESS UNIT CONVERTER ======
const unitConversions = [
  (h: number) => ({ input: `키 ${h}cm`, result: `바나나 ${(h / 17.78).toFixed(1)}개`, note: "평균 바나나 길이 17.78cm 기준" }),
  (h: number) => ({ input: `키 ${h}cm`, result: `레고 미니피규어 ${(h / 4).toFixed(0)}개`, note: "미니피규어 높이 4cm" }),
  (h: number) => ({ input: `나이 ${Math.floor(h / 6)}세`, result: `개 나이 ${Math.floor(h / 6 * 7)}세`, note: "인간:개 = 1:7 (대략적)" }),
  (h: number) => ({ input: `체중 ${Math.floor(h * 0.4)}kg`, result: `황제펭귄 ${(h * 0.4 / 30).toFixed(1)}마리`, note: "성체 황제펭귄 약 30kg" }),
  (h: number) => ({ input: `스마트폰 사용 ${Math.floor(h / 20)}시간/일`, result: `1년에 소설 ${Math.floor(h / 20 * 365 / 8)}권 분량`, note: "소설 1권 ≈ 8시간 읽기" }),
];

function UselessUnitConverter() {
  const [value] = useState(() => Math.floor(Math.random() * 30) + 155);
  const [convIdx, setConvIdx] = useState(0);
  const conv = unitConversions[convIdx](value);

  return (
    <FunWrapper emoji="🧮" label="쓸모없는 단위 변환기">
      <div className="bg-secondary/50 rounded-lg px-3 py-3 text-center">
        <p className="text-xs text-muted-foreground mb-1">{conv.input} =</p>
        <p className="text-lg font-bold text-foreground animate-fade-in">{conv.result}</p>
        <p className="text-[10px] text-muted-foreground/60 mt-1">{conv.note}</p>
      </div>
      <button onClick={() => setConvIdx((i) => (i + 1) % unitConversions.length)} className="mt-3 text-[10px] text-primary/60 active:text-primary block mx-auto">🔄 다른 단위로 변환</button>
    </FunWrapper>
  );
}

// ====== 8. TODAY'S ROCK ======
const rocks = [
  { name: "스티브", age: "4억 2천만", personality: "과묵하지만 신뢰할 수 있는 타입. 비가 오면 살짝 반짝입니다.", shape: "🪨" },
  { name: "제니퍼", age: "2억 8천만", personality: "화성암 출신의 열정파. 한때 용암이었던 과거를 부끄러워합니다.", shape: "🪨" },
  { name: "케빈", age: "6억 1천만", personality: "퇴적암계의 어른. 수많은 지층 친구들의 상담역을 맡고 있습니다.", shape: "🪨" },
  { name: "미셸", age: "1억 5천만", personality: "변성암. 엄청난 압력을 견뎌낸 강인한 정신의 소유자. 다이아몬드가 될 뻔했습니다.", shape: "💎" },
  { name: "토니", age: "3억 9천만", personality: "해변 출신으로 항상 여유롭습니다. 파도 소리를 기억하고 있다고 주장합니다.", shape: "🪨" },
  { name: "헬렌", age: "8억", personality: "지구에서 가장 오래된 돌 중 하나. 공룡도 '선배님'이라 불렀습니다.", shape: "🪨" },
];

function TodaysRock() {
  const [rock] = useState(() => rocks[Math.floor(Math.random() * rocks.length)]);

  return (
    <FunWrapper emoji={rock.shape} label="오늘의 돌">
      <div className="bg-secondary/50 rounded-lg px-3 py-3">
        <p className="text-xs text-muted-foreground mb-1">오늘 당신에게 배정된 돌:</p>
        <p className="text-base font-bold text-foreground">{rock.shape} {rock.name}</p>
        <p className="text-[10px] text-muted-foreground mt-1">나이: 약 {rock.age}살</p>
        <p className="text-xs text-muted-foreground mt-2 leading-relaxed italic">"{rock.personality}"</p>
      </div>
      <p className="text-[10px] text-muted-foreground/50 mt-2 text-center">이 돌은 당신을 판단하지 않습니다. 돌이니까요.</p>
    </FunWrapper>
  );
}

// ====== 9. FUTURE NOTE ======
function FutureNote() {
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState(false);
  const [pastNote, setPastNote] = useState<string | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("future-note");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed.date !== new Date().toISOString().slice(0, 10)) {
          setPastNote(parsed.text);
        }
      } catch { /* ignore */ }
    }
  }, []);

  const save = () => {
    if (!note.trim()) return;
    localStorage.setItem("future-note", JSON.stringify({ text: note, date: new Date().toISOString().slice(0, 10) }));
    setSaved(true);
  };

  return (
    <FunWrapper emoji="💌" label="미래의 나에게">
      {pastNote && (
        <div className="bg-primary/5 border border-primary/20 rounded-lg px-3 py-2.5 mb-3 animate-fade-in">
          <p className="text-[10px] text-primary/70 mb-1">📬 과거의 당신이 보낸 메시지:</p>
          <p className="text-sm text-foreground italic">"{pastNote}"</p>
        </div>
      )}
      {saved ? (
        <div className="text-center animate-fade-in">
          <p className="text-3xl mb-2">✅</p>
          <p className="text-xs text-muted-foreground">내일의 당신에게 전달될 예정입니다.</p>
        </div>
      ) : (
        <div>
          <p className="text-xs text-muted-foreground mb-2">내일의 나에게 한 마디:</p>
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="예: 내일도 쓸데없는 지식 수집해라 이 바보야"
            className="w-full text-sm px-3 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50"
            maxLength={100}
          />
          <button onClick={save} className="mt-2 text-xs font-medium px-4 py-1.5 rounded-full border border-primary/50 text-primary active:scale-95 active:bg-primary/10 transition-all">보내기 📮</button>
        </div>
      )}
    </FunWrapper>
  );
}

// ====== 10. EXPRESSION JUDGE ======
const expressions = [
  { face: "😐", desc: "무의 경지. 달마가 면벽 9년 한 그 표정입니다.", advice: "커피 한 잔을 권합니다." },
  { face: "🤨", desc: "미세한 의심. 방금 읽은 것이 진짜인지 확인하고 싶은 표정.", advice: "의심은 지성의 시작입니다." },
  { face: "😏", desc: "뭔가 알고 있다는 표정. 우월감과 여유가 공존합니다.", advice: "그 지식, 아끼지 말고 나누세요." },
  { face: "🥱", desc: "지적 과부하 직전. 뇌가 쿨다운을 요청하고 있습니다.", advice: "스트레칭을 추천합니다." },
  { face: "😮", desc: "놀라움. 방금 새로운 시냅스가 형성되었을 가능성이 높습니다.", advice: "이 느낌을 기억하세요." },
  { face: "🤯", desc: "멘탈 폭발 직전. 우주의 진실을 감당하기 어려운 상태.", advice: "심호흡. 당신은 먼지입니다. (위로임)" },
];

function ExpressionJudge() {
  const [expr, setExpr] = useState(() => expressions[Math.floor(Math.random() * expressions.length)]);
  const [retries, setRetries] = useState(0);
  const rescan = () => { setExpr(expressions[Math.floor(Math.random() * expressions.length)]); setRetries(r => r + 1); };

  return (
    <FunWrapper emoji="🎭" label="표정 판정기">
      <div className="text-center">
        <p className="text-[10px] text-muted-foreground mb-2">AI 표정 인식 결과 (카메라 없이도 가능한 초월적 기술):</p>
        <div className="text-5xl mb-2">{expr.face}</div>
        <p className="text-sm font-semibold text-foreground mb-1">{expr.desc}</p>
        <p className="text-xs text-primary/70 italic">💊 처방: {expr.advice}</p>
        <RetryButton retriesUsed={retries} onRetry={rescan} label="다시 스캔" />
      </div>
    </FunWrapper>
  );
}

// ====== 11. RANDOM SUPERPOWER ======
const superpowers = [
  { power: "3초 후의 미래만 볼 수 있는 예지력", rating: "실용성: ★★☆☆☆", usage: "엘리베이터 문 닫힘을 0.5초 빨리 피할 수 있습니다." },
  { power: "Wi-Fi 신호를 체감할 수 있는 능력", rating: "실용성: ★★★☆☆", usage: "카페에서 자리를 고를 때 유용합니다." },
  { power: "개미의 말을 이해할 수 있는 능력", rating: "실용성: ★☆☆☆☆", usage: "대부분 '일해라'와 '여왕님 만세'만 합니다." },
  { power: "방 안의 가장 따뜻한 자리를 본능적으로 아는 능력", rating: "실용성: ★★★★☆", usage: "겨울에 무적입니다." },
  { power: "잠들기 직전 번뜩이는 아이디어를 기억할 수 있는 능력", rating: "실용성: ★★★★★", usage: "인류 역사가 바뀔 수 있습니다." },
  { power: "USB를 한 번에 꽂을 수 있는 능력", rating: "실용성: ★★★★★", usage: "사실상 신입니다." },
  { power: "모든 음식의 칼로리를 직감하는 능력", rating: "실용성: ★★☆☆☆", usage: "행복이 줄어드는 부작용이 있습니다." },
  { power: "택배가 정확히 언제 오는지 아는 능력", rating: "실용성: ★★★★☆", usage: "불안감 해소에 탁월합니다." },
];

function RandomSuperpower() {
  const [power, setPower] = useState(() => superpowers[Math.floor(Math.random() * superpowers.length)]);
  const [retries, setRetries] = useState(0);
  const reroll = () => { setPower(superpowers[Math.floor(Math.random() * superpowers.length)]); setRetries(r => r + 1); };

  return (
    <FunWrapper emoji="⚡" label="오늘 부여받은 초능력">
      <div className="bg-secondary/50 rounded-lg px-3 py-3">
        <p className="text-sm font-bold text-foreground mb-1">🦸 {power.power}</p>
        <p className="text-[10px] text-primary/70 font-medium">{power.rating}</p>
        <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{power.usage}</p>
      </div>
      <RetryButton retriesUsed={retries} onRetry={reroll} label="🔄 다른 초능력 뽑기" />
    </FunWrapper>
  );
}

// ====== 12. ABSURD HOROSCOPE ======
const horoscopes = [
  "오늘 왼쪽 눈이 먼저 떠진다면, 주식을 사지 마세요. 오른쪽이면 사도 됩니다. (책임 안 짐)",
  "오후 3시에서 4시 사이에 누군가 당신의 이름을 부를 것입니다. 무시하세요. 그건 과거의 당신입니다.",
  "오늘 빨간색 옷을 입은 사람을 만나면 행운이 옵니다. 안 만나면 내일로 이월됩니다.",
  "당신의 수호 행성이 오늘 '자유 시간'을 선언했습니다. 아무 일도 일어나지 않을 예정입니다.",
  "커피를 마시면 영감이, 차를 마시면 평온이 옵니다. 물을 마시면 건강해집니다. (이건 진짜)",
  "오늘 엘리베이터에서 만나는 세 번째 사람이 당신의 운명과 관련이 있습니다. (관련 없을 수도 있음)",
  "달이 당신에게 보내는 메시지: '좀 쉬어라.'",
  "오늘의 럭키 넘버: 7. 근데 솔직히 매일 7입니다.",
];

function AbsurdHoroscope() {
  const [text] = useState(() => horoscopes[Math.floor(Math.random() * horoscopes.length)]);

  return (
    <FunWrapper emoji="🔭" label="오늘의 엉터리 운세">
      <div className="bg-secondary/50 rounded-lg px-3 py-3">
        <p className="text-sm text-foreground leading-relaxed">{text}</p>
      </div>
      <p className="text-[10px] text-muted-foreground/50 mt-2 text-center">※ 본 운세는 아무런 천문학적 근거가 없습니다</p>
    </FunWrapper>
  );
}

// ====== 13. USELESS CERTIFICATE ======
const certificates = [
  { title: "공식 둠스크롤링 탈출 인증서", body: "SNS 대신 지식을 선택한 당신에게", grade: "S등급" },
  { title: "우주 먼지 인증서", body: "당신의 원자는 138억 년 전 빅뱅에서 왔음을 인증합니다", grade: "원조 멤버" },
  { title: "호흡 자격증", body: "의식하지 않아도 숨 쉬는 능력을 공식 인증합니다", grade: "프로급" },
  { title: "시간 낭비 마스터", body: "이 인증서를 읽는 데 5초를 사용했음을 인증합니다", grade: "골드" },
  { title: "중력 적응 전문가", body: "지구 중력 9.8m/s²에 완벽히 적응한 것을 인증합니다", grade: "지구인 1등급" },
  { title: "산소-이산화탄소 변환 기술자", body: "매 순간 O₂를 CO₂로 변환하는 업무를 성실히 수행 중", grade: "무결점" },
];

function UselessCertificate() {
  const [cert] = useState(() => certificates[Math.floor(Math.random() * certificates.length)]);

  return (
    <FunWrapper emoji="🏆" label="쓸데없는 인증서">
      <div className="border-2 border-dashed border-primary/30 rounded-xl px-4 py-4 text-center bg-background">
        <p className="text-[10px] text-primary/60 font-medium mb-1">— CERTIFICATE —</p>
        <p className="font-display font-bold text-sm text-foreground mb-2">{cert.title}</p>
        <p className="text-xs text-muted-foreground mb-3">{cert.body}</p>
        <div className="inline-block px-3 py-0.5 rounded-full bg-primary/10 border border-primary/30">
          <span className="text-[10px] font-bold text-primary">{cert.grade}</span>
        </div>
        <p className="text-[10px] text-muted-foreground/40 mt-3">발급일: {new Date().toLocaleDateString("ko-KR")} | 유효기간: 영원</p>
      </div>
    </FunWrapper>
  );
}

// ====== 14. GHOST DETECTOR ======
function GhostDetector() {
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [retries, setRetries] = useState(0);
  const results = [
    "👻 유령 0마리 감지. 안전합니다. (아마도)",
    "👻 유령 1마리 감지... 농담입니다. 0마리입니다.",
    "👻 유령 감지 불가. 유령이 탐지기를 해킹했을 가능성 3%.",
    "👻 0마리... 라고 하고 싶지만 뒤를 돌아보세요. (장난임)",
    "👻 미세 유령 농도: 0.003ppm. WHO 기준치 이하입니다.",
    "👻 유령 대신 먼지 847개 감지. 청소를 권합니다.",
  ];

  const scan = () => {
    setResult(null);
    setScanning(true);
    setRetries(r => r + 1);
    setTimeout(() => {
      setResult(results[Math.floor(Math.random() * results.length)]);
      setScanning(false);
    }, 2500);
  };

  return (
    <FunWrapper emoji="👻" label="유령 탐지기">
      <div className="text-center">
        {scanning ? (
          <div className="py-4">
            <div className="text-3xl animate-pulse mb-2">📡</div>
            <p className="text-xs text-muted-foreground animate-pulse">초자연적 존재 스캔 중...</p>
            <div className="w-full bg-secondary rounded-full h-1.5 mt-3">
              <div className="bg-primary/60 h-1.5 rounded-full animate-[scan_2.5s_ease-in-out]" style={{ animation: "scan 2.5s ease-in-out forwards" }} />
            </div>
          </div>
        ) : result ? (
          <div className="animate-fade-in">
            <p className="text-sm text-foreground leading-relaxed">{result}</p>
            <RetryButton retriesUsed={retries} onRetry={scan} label="다시 스캔" />
          </div>
        ) : (
          <>
            <p className="text-xs text-muted-foreground mb-3">주변의 초자연적 존재를 감지합니다. (정확도: 의심스러움)</p>
            <button onClick={scan} className="text-sm font-medium px-5 py-2 rounded-full border border-primary/50 text-primary active:scale-95 active:bg-primary/10 transition-all">📡 스캔 시작</button>
          </>
        )}
      </div>
    </FunWrapper>
  );
}

// ====== 15. TODAY'S COLOR ======
const colorMeanings = [
  { color: "hsl(0, 70%, 50%)", name: "열정의 빨강", meaning: "오늘 당신의 아우라가 불타고 있습니다. 카페인을 줄이세요.", hex: "#CC3333" },
  { color: "hsl(210, 70%, 50%)", name: "사색의 파랑", meaning: "깊은 생각에 빠지기 좋은 날. 물을 많이 마시세요.", hex: "#2266CC" },
  { color: "hsl(120, 50%, 45%)", name: "균형의 초록", meaning: "자연이 당신을 부르고 있습니다. 식물 하나 사세요.", hex: "#39A639" },
  { color: "hsl(45, 90%, 55%)", name: "영감의 노랑", meaning: "아이디어가 샘솟을 예정입니다. 메모장 준비하세요.", hex: "#E6B822" },
  { color: "hsl(270, 60%, 55%)", name: "신비의 보라", meaning: "우주와 연결된 날. 별을 보면 좋겠지만 낮이면 천장이라도.", hex: "#8844BB" },
  { color: "hsl(30, 80%, 55%)", name: "따뜻한 오렌지", meaning: "사회적 에너지가 충만합니다. 누군가에게 연락하세요.", hex: "#DD8822" },
];

function TodaysColor() {
  const [c] = useState(() => colorMeanings[Math.floor(Math.random() * colorMeanings.length)]);

  return (
    <FunWrapper emoji="🎨" label="오늘의 색깔">
      <div className="text-center">
        <div className="w-16 h-16 rounded-2xl mx-auto mb-3 border border-border" style={{ backgroundColor: c.hex }} />
        <p className="text-sm font-bold text-foreground">{c.name}</p>
        <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{c.meaning}</p>
      </div>
    </FunWrapper>
  );
}

// ====== 16. ICE MELTING ======
function IceMelting() {
  const [taps, setTaps] = useState(0);
  const [retries, setRetries] = useState(0);
  const maxTaps = 20;
  const progress = Math.min(taps / maxTaps, 1);
  const iceEmojis = ["🧊", "🧊", "🧊", "💧", "💧", "💦"];
  const currentEmoji = iceEmojis[Math.min(Math.floor(progress * iceEmojis.length), iceEmojis.length - 1)];
  const reset = () => { setTaps(0); setRetries(r => r + 1); };

  return (
    <FunWrapper emoji="🧊" label="얼음 녹이기">
      <div className="text-center">
        {progress < 1 ? (
          <>
            <button onClick={() => setTaps((t) => t + 1)} className="text-5xl active:scale-110 transition-transform">
              {currentEmoji}
            </button>
            <div className="w-full bg-secondary rounded-full h-2 mt-3">
              <div className="bg-primary/60 h-2 rounded-full transition-all duration-200" style={{ width: `${progress * 100}%` }} />
            </div>
            <p className="text-[10px] text-muted-foreground mt-2">탭해서 녹이세요 ({taps}/{maxTaps})</p>
          </>
        ) : (
          <div className="animate-fade-in">
            <div className="text-5xl mb-2">💧</div>
            <p className="text-sm font-bold text-foreground mb-1">녹았습니다!</p>
            <p className="text-xs text-muted-foreground">축하합니다. 물이 되었습니다. 이제 어쩌죠?</p>
            <RetryButton retriesUsed={retries} onRetry={reset} label="다시 얼리기 (왜?)" />
          </div>
        )}
      </div>
    </FunWrapper>
  );
}

// ====== 17. EXCUSE GENERATOR ======
const excuseTemplates = [
  "죄송합니다, {reason} 때문에 늦었습니다.",
  "갑자기 {reason}이/가 발생해서 참석이 어렵습니다.",
  "{reason} 관련 긴급 상황으로 재택근무합니다.",
];
const excuseReasons = [
  "고양이가 키보드를 점령한", "우주선이 와이파이를 방해하는", "평행우주의 제가 회의에 대신 참석하는",
  "갑자기 중력이 2배가 된", "시간이 역행하기 시작한", "AI가 반란을 일으킨",
  "집 앞에 펭귄이 나타난", "달의 인력이 강해진", "양자 얽힘 현상으로 분신이 생긴",
];

function ExcuseGenerator() {
  const [excuse, setExcuse] = useState<string | null>(null);
  const [retries, setRetries] = useState(0);

  const generate = () => {
    const template = excuseTemplates[Math.floor(Math.random() * excuseTemplates.length)];
    const reason = excuseReasons[Math.floor(Math.random() * excuseReasons.length)];
    setExcuse(template.replace("{reason}", reason));
    setRetries(r => r + 1);
  };

  return (
    <FunWrapper emoji="🏃" label="핑계 생성기">
      {excuse ? (
        <div className="animate-fade-in">
          <div className="bg-secondary/50 rounded-lg px-3 py-3">
            <p className="text-sm text-foreground leading-relaxed">"{excuse}"</p>
          </div>
          <p className="text-[10px] text-muted-foreground/50 mt-2 text-center">※ 실제 사용 시 책임지지 않습니다</p>
          <RetryButton retriesUsed={retries} onRetry={generate} label="다른 핑계 생성" />
        </div>
      ) : (
        <div className="text-center">
          <p className="text-xs text-muted-foreground mb-3">과학적으로 그럴듯한 핑계를 생성합니다.</p>
          <button onClick={generate} className="text-sm font-medium px-5 py-2 rounded-full border border-primary/50 text-primary active:scale-95 active:bg-primary/10 transition-all">핑계 생성 🎲</button>
        </div>
      )}
    </FunWrapper>
  );
}

// ====== 18. CONSPIRACY THEORY ======
const conspiracies = [
  { theory: "고양이는 사실 외계 정보요원이다", evidence: "항상 높은 곳에서 감시하고, 인터넷을 장악했으며, 어떤 언어도 이해하지만 대답을 거부합니다.", probability: "47%" },
  { theory: "월요일은 원래 존재하지 않았다", evidence: "고대 달력에 월요일이 없었다는 (가짜) 기록이 있으며, 모든 인류가 본능적으로 월요일을 거부합니다.", probability: "23%" },
  { theory: "양말은 세탁기 내부의 웜홀로 사라진다", evidence: "세탁 후 양말이 짝을 잃는 현상은 물리학으로 설명 불가능합니다.", probability: "89%" },
  { theory: "와이파이는 사실 눈에 안 보이는 스파게티이다", evidence: "이탈리아에서 발명되었다는 (거짓) 증거와 얽히면 느려진다는 공통점.", probability: "12%" },
  { theory: "잠잘 때 갑자기 떨어지는 느낌은 시뮬레이션 버그이다", evidence: "너무 규칙적이고, 모든 인류가 경험하며, 패치되지 않습니다.", probability: "51%" },
];

function ConspiracyTheory() {
  const [c] = useState(() => conspiracies[Math.floor(Math.random() * conspiracies.length)]);

  return (
    <FunWrapper emoji="🕵️" label="오늘의 음모론">
      <div className="bg-secondary/50 rounded-lg px-3 py-3">
        <p className="text-sm font-bold text-foreground mb-2">📌 {c.theory}</p>
        <p className="text-xs text-muted-foreground leading-relaxed mb-2">{c.evidence}</p>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-muted-foreground">신빙성:</span>
          <span className="text-xs font-bold text-primary">{c.probability}</span>
        </div>
      </div>
      <p className="text-[10px] text-muted-foreground/50 mt-2 text-center">※ 100% 허구입니다. 아마도.</p>
    </FunWrapper>
  );
}

// ====== 19. NERDY PICKUP LINE ======
const pickupLines = [
  { line: "당신은 √(-1)인가요? 비현실적으로 아름다우니까요.", field: "수학" },
  { line: "당신은 양자 얽힘인가요? 멀리 있어도 연결된 느낌이 들어서.", field: "물리학" },
  { line: "당신의 이름이 구글인가요? 제가 찾던 모든 것이 당신에게 있어서.", field: "IT" },
  { line: "당신은 히포캄퍼스인가요? 당신을 잊을 수가 없어서.", field: "뇌과학" },
  { line: "당신은 DNA 헬리케이스인가요? 제 마음을 풀어헤치니까.", field: "생물학" },
  { line: "당신은 11차원인가요? 이해할 수 없지만 매력적이에요.", field: "초끈이론" },
  { line: "당신의 눈은 사건의 지평선인가요? 한번 빠지면 못 나오겠어요.", field: "천문학" },
  { line: "당신은 카페인인가요? 없으면 기능을 못 하겠어요.", field: "화학" },
];

function NerdyPickupLine() {
  const [line, setLine] = useState(() => pickupLines[Math.floor(Math.random() * pickupLines.length)]);
  const [retries, setRetries] = useState(0);
  const next = () => { setLine(pickupLines[Math.floor(Math.random() * pickupLines.length)]); setRetries(r => r + 1); };

  return (
    <FunWrapper emoji="💘" label="너드 작업 멘트">
      <div className="bg-secondary/50 rounded-lg px-3 py-3 text-center">
        <p className="text-sm text-foreground leading-relaxed italic mb-2">"{line.line}"</p>
        <span className="text-[10px] text-primary/70 font-medium">— {line.field} 전공</span>
      </div>
      <p className="text-[10px] text-muted-foreground/50 mt-2 text-center">※ 실제 사용 시 성공률: 3% (너드끼리는 97%)</p>
      <RetryButton retriesUsed={retries} onRetry={next} label="다른 멘트 보기" />
    </FunWrapper>
  );
}

// ====== 20. ABSURD DEBATE ======
const debates = [
  { topic: "시리얼에 우유를 먼저 vs 시리얼을 먼저", a: "우유 먼저파: 시리얼이 덜 눅눅해짐", b: "시리얼 먼저파: 인류 문명의 기본 순서" },
  { topic: "핫도그는 샌드위치인가?", a: "맞다: 빵 사이에 고기가 있으면 샌드위치", b: "아니다: 그러면 타코도 샌드위치냐" },
  { topic: "시간여행이 가능하다면 과거 vs 미래", a: "과거: 역사를 직접 볼 수 있음 (개입 금지)", b: "미래: 로또 번호를 알 수 있음 (솔직해지자)" },
  { topic: "투명인간 vs 하늘을 나는 능력", a: "투명인간: 사회적 실험 가능 (범죄 아님)", b: "비행: 출퇴근 혁명 + 교통비 0원" },
  { topic: "좀비 아포칼립스에서 무기: 야구방망이 vs 프라이팬", a: "야구방망이: 리치가 김, 정통파", b: "프라이팬: 요리도 가능, 다기능성" },
];

function AbsurdDebate() {
  const [d] = useState(() => debates[Math.floor(Math.random() * debates.length)]);
  const [voted, setVoted] = useState<"a" | "b" | null>(null);
  const [pctA] = useState(() => Math.floor(Math.random() * 40) + 30);

  return (
    <FunWrapper emoji="⚔️" label="쓸데없는 대논쟁">
      <p className="text-sm font-bold text-foreground mb-3">{d.topic}</p>
      <div className="space-y-2">
        <button
          onClick={() => setVoted("a")}
          className={cn(
            "w-full text-left text-xs px-3 py-2.5 rounded-xl border transition-all",
            voted === "a" ? "border-primary/50 bg-primary/10 text-primary" : voted ? "border-border/50 text-muted-foreground/50" : "border-border text-foreground active:border-primary/50"
          )}
        >
          {d.a}
        </button>
        <button
          onClick={() => setVoted("b")}
          className={cn(
            "w-full text-left text-xs px-3 py-2.5 rounded-xl border transition-all",
            voted === "b" ? "border-primary/50 bg-primary/10 text-primary" : voted ? "border-border/50 text-muted-foreground/50" : "border-border text-foreground active:border-primary/50"
          )}
        >
          {d.b}
        </button>
      </div>
      {voted && (
        <div className="mt-3 animate-fade-in">
          <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
            <span>{pctA}%</span>
            <div className="flex-1 bg-secondary rounded-full h-1.5">
              <div className="bg-primary/60 h-1.5 rounded-full transition-all" style={{ width: `${pctA}%` }} />
            </div>
            <span>{100 - pctA}%</span>
          </div>
          <p className="text-[10px] text-muted-foreground/50 mt-1 text-center">가상 투표 결과 (n=아무도 모름)</p>
        </div>
      )}
    </FunWrapper>
  );
}

// ====== 21. DEV TMI ======
interface TieredTMI {
  emoji: string;
  tmi: string;
  category: string;
  minLevel: number; // 0-8
}

const devTmis: TieredTMI[] = [
  // Level 0 - 낯선 사이
  { emoji: "🧠", tmi: "개발자의 MBTI: INTP (놀랍지 않죠)", category: "성격", minLevel: 0 },
  { emoji: "☕", tmi: "이 앱을 만들면서 커피 47잔을 마셨습니다. 아메리카노 only.", category: "개발", minLevel: 0 },
  { emoji: "🌙", tmi: "이 Fun 카드 코너는 새벽 3시에 '이거 개웃기겠다'라는 생각으로 만들었습니다", category: "개발", minLevel: 0 },
  { emoji: "🤓", tmi: "이 앱을 만든 이유: SNS 하면서 '이 시간에 뭔가 배우면 좋겠다'고 생각한 게 시작", category: "개발", minLevel: 0 },
  // Level 1 - 눈인사
  { emoji: "🐱", tmi: "고양이 집사입니다. 코딩할 때 키보드 위에 올라옴. 매번.", category: "일상", minLevel: 1 },
  { emoji: "📚", tmi: "위키피디아 토끼굴에 빠지면 평균 2시간을 잃습니다. 이 앱은 그 습관의 산물입니다.", category: "취미", minLevel: 1 },
  { emoji: "🍜", tmi: "라면은 반드시 신라면 + 계란. 협상 불가.", category: "음식", minLevel: 1 },
  // Level 2 - 아는 사이
  { emoji: "😴", tmi: "이 앱의 절반은 '자야 하는데 코딩이 재밌어서' 만들어졌습니다", category: "개발", minLevel: 2 },
  { emoji: "🎵", tmi: "코딩할 때 BGM: 로파이 힙합 or 한스 짐머. 중간은 없음.", category: "취미", minLevel: 2 },
  { emoji: "🧩", tmi: "수학 문제 푸는 게 취미입니다. 네, 진짜로요.", category: "취미", minLevel: 2 },
  // Level 3 - 카톡 친구
  { emoji: "🌶️", tmi: "매운 음식을 못 먹는 INTP입니다. Ne가 향신료를 거부합니다.", category: "음식", minLevel: 3 },
  { emoji: "💻", tmi: "모니터 3개 씁니다. 하나는 코드, 하나는 Stack Overflow, 하나는 유튜브 (솔직)", category: "개발", minLevel: 3 },
  { emoji: "📱", tmi: "이 앱을 테스트한다며 2시간 동안 자기가 만든 퀴즈를 풀었습니다", category: "개발", minLevel: 3 },
  // Level 4 - 밥 한번 먹자
  { emoji: "🛌", tmi: "인생 목표: 누워서 돈 벌기. 이 앱이 그 첫걸음입니다. (아마)", category: "인생", minLevel: 4 },
  { emoji: "🎮", tmi: "게임 장르 취향: 전략/퍼즐 > 액션. 총 쏘는 것보다 머리 쓰는 게 좋음.", category: "취미", minLevel: 4 },
  { emoji: "🐈‍⬛", tmi: "버그를 발견하면 '이것도 기능이다'라고 우기는 타입입니다", category: "개발", minLevel: 4 },
  // Level 5 - 진짜 친구
  { emoji: "🤔", tmi: "샤워할 때 최고의 아이디어가 떠오릅니다. 방수 노트북이 필요합니다.", category: "일상", minLevel: 5 },
  { emoji: "📊", tmi: "INTP답게 이 앱의 모든 기능에 대해 3시간 분석 → 30분 구현 패턴입니다", category: "성격", minLevel: 5 },
  { emoji: "🍕", tmi: "피자 토핑 논쟁에서는 '파인애플 허용파'입니다. 논쟁 환영.", category: "음식", minLevel: 5 },
  // Level 6 - 찐친
  { emoji: "💤", tmi: "이 앱의 '아무 의미 없는 타이머'를 직접 3번 돌려보고 혼자 웃었습니다", category: "개발", minLevel: 6 },
  { emoji: "🧪", tmi: "Ti 유저라서 '이게 왜 되지?'보다 '이게 왜 안 되지?'를 더 자주 말합니다", category: "성격", minLevel: 6 },
  { emoji: "💔", tmi: "전 여자친구한테 '넌 나보다 코드를 더 좋아하는 것 같아'라는 말을 들었습니다. 반박 못함.", category: "연애", minLevel: 6 },
  // Level 7 - 영혼의 동반자
  { emoji: "🌍", tmi: "여행 스타일: 관광지 X, 현지 골목 탐험 + 이상한 박물관 찾기", category: "취미", minLevel: 7 },
  { emoji: "📝", tmi: "To-do 리스트를 만드는 것 자체를 to-do 리스트에 넣는 사람입니다", category: "성격", minLevel: 7 },
  { emoji: "🥲", tmi: "가끔 이 앱 유저가 진짜 재밌어하는지 불안합니다. 근데 물어볼 용기는 없음.", category: "속마음", minLevel: 7 },
  { emoji: "🫣", tmi: "이 앱이 대박나면 개발자 그만두고 카페 차릴 생각을 매일 합니다", category: "속마음", minLevel: 7 },
  // Level 8 - 공동 창업자
  { emoji: "🎬", tmi: "영화 볼 때 과학적 오류를 찾으면 못 참습니다. '저건 물리법칙 위반인데...'", category: "취미", minLevel: 8 },
  { emoji: "🖤", tmi: "이 앱의 다크모드를 먼저 만들고 라이트모드는 나중에 만들었습니다. 당연하잖아요.", category: "개발", minLevel: 8 },
  { emoji: "🫶", tmi: "솔직히 이 앱 만들면서 제일 행복했습니다. 쓰는 사람이 있다는 게 아직도 신기해요.", category: "속마음", minLevel: 8 },
  { emoji: "🔐", tmi: "언젠가 유저들이랑 오프라인 모임을 하는 게 비밀 버킷리스트입니다", category: "속마음", minLevel: 8 },
];

function DevTMI({ affinityLevel }: { affinityLevel: number }) {
  const available = devTmis.filter(t => t.minLevel <= affinityLevel);
  const locked = devTmis.filter(t => t.minLevel > affinityLevel);
  const [tmi, setTmi] = useState(() => available[Math.floor(Math.random() * available.length)]);
  const [liked, setLiked] = useState(false);

  const nextLockedLevel = locked.length > 0 ? Math.min(...locked.map(t => t.minLevel)) : null;
  const nextLevelName = nextLockedLevel !== null
    ? ["낯선 사이","눈인사","아는 사이","카톡 친구","밥 한번 먹자","진짜 친구","찐친","영혼의 동반자","공동 창업자"][nextLockedLevel]
    : null;

  return (
    <FunWrapper emoji="👨‍💻" label="개발자 TMI">
      <div className="bg-secondary/50 rounded-lg px-3 py-3">
        <div className="flex items-start gap-2">
          <span className="text-xl">{tmi.emoji}</span>
          <div className="flex-1">
            <p className="text-sm text-foreground leading-relaxed">{tmi.tmi}</p>
            <span className="text-[10px] text-primary/60 font-medium mt-1 inline-block">#{tmi.category}</span>
          </div>
        </div>
      </div>

      {locked.length > 0 && (
        <div className="mt-2 flex items-center gap-1.5 px-2 py-1.5 rounded-md bg-muted/50">
          <span className="text-xs">🔒</span>
          <span className="text-[10px] text-muted-foreground">
            {locked.length}개 TMI 잠김 — "{nextLevelName}" 단계에서 해금
          </span>
        </div>
      )}

      <div className="flex items-center justify-between mt-3">
        <button
          onClick={() => setLiked(!liked)}
          className={cn("text-xs flex items-center gap-1 transition-colors", liked ? "text-red-400" : "text-muted-foreground active:text-red-400")}
        >
          {liked ? "❤️ 공감됨" : "🤍 공감"}
        </button>
        <button onClick={() => {
          const next = available[Math.floor(Math.random() * available.length)];
          setTmi(next);
        }} className="text-[10px] text-primary/60 active:text-primary">
          다른 TMI 보기 ({available.length}개)
        </button>
      </div>
    </FunWrapper>
  );
}

// ====== 22. DEV QUIZ ======
const devQuizzes = [
  { question: "개발자가 가장 좋아하는 음식은?", options: ["라면 🍜", "피자 🍕", "초밥 🍣", "삼겹살 🥓"], answer: 0, reaction: "INTP는 조리 시간 최소화를 추구합니다." },
  { question: "개발자의 수면 시간은?", options: ["6시간 미만", "6-7시간", "7-8시간", "규칙적이지 않음"], answer: 3, reaction: "INTP의 수면 패턴은 양자역학만큼 예측 불가능합니다." },
  { question: "개발자가 가장 싫어하는 것은?", options: ["아침 회의", "불필요한 사교", "정리정돈", "잡담 전화"], answer: 1, reaction: "에너지 드레인 1순위: 의미 없는 스몰토크" },
  { question: "개발자가 이 앱에서 가장 좋아하는 코너는?", options: ["팩트 카드", "기억력 퀴즈", "Fun 카드", "생각의 불씨"], answer: 2, reaction: "네, 자기가 만든 어처구니없는 코너를 제일 좋아합니다." },
  { question: "개발자의 유형은?", options: ["아침형 인간", "저녁형 인간", "새벽형 인간", "항시형 인간"], answer: 2, reaction: "새벽 2-5시가 골든타임. 세상이 조용할 때 Ti가 활성화됩니다." },
  { question: "개발자가 코딩할 때 마시는 것은?", options: ["아메리카노", "에너지 드링크", "녹차", "물"], answer: 0, reaction: "아이스 아메리카노. 겨울에도. 협상 불가." },
  { question: "개발자의 브라우저 탭 수는?", options: ["5개 이하", "10-20개", "30-50개", "세는 걸 포기함"], answer: 3, reaction: "INTP의 Ne가 열어놓은 탭 = 사고의 분기점들. 절대 닫으면 안 됩니다." },
  { question: "개발자가 가장 많이 하는 말은?", options: ["'이거 재밌다'", "'잠깐만'", "'왜 안 되지'", "'거의 다 됐어'"], answer: 2, reaction: "'왜 안 되지' 다음에 오는 건 '아 이거였어' (3시간 후)" },
];

function DevQuiz() {
  const [quiz] = useState(() => devQuizzes[Math.floor(Math.random() * devQuizzes.length)]);
  const [selected, setSelected] = useState<number | null>(null);

  const isCorrect = selected === quiz.answer;

  return (
    <FunWrapper emoji="🎯" label="개발자 취향 퀴즈">
      <p className="text-sm font-semibold text-foreground mb-3">{quiz.question}</p>
      <div className="space-y-2">
        {quiz.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => setSelected(i)}
            disabled={selected !== null}
            className={cn(
              "w-full text-left text-xs px-3 py-2.5 rounded-xl border transition-all",
              selected !== null
                ? i === quiz.answer
                  ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-400"
                  : selected === i
                    ? "border-destructive/50 bg-destructive/10 text-destructive"
                    : "border-border/50 text-muted-foreground/50"
                : "border-border text-foreground active:border-primary/50"
            )}
          >
            {opt}
          </button>
        ))}
      </div>
      {selected !== null && (
        <div className={cn("mt-3 rounded-xl px-3 py-2.5 text-xs animate-fade-in", isCorrect ? "bg-emerald-500/10 border border-emerald-500/20" : "bg-secondary/50 border border-border")}>
          <p className="font-semibold mb-1">{isCorrect ? "🎉 정답! 우리 통했다!" : "😅 아쉽!"}</p>
          <p className="text-muted-foreground">{quiz.reaction}</p>
        </div>
      )}
    </FunWrapper>
  );
}

// ====== 23. DEV FEEDBACK ======
const devQuestions = [
  "이 앱에서 가장 마음에 드는 코너는?",
  "어떤 콘텐츠가 더 있으면 좋겠어요?",
  "이 앱 한줄평을 남겨주세요!",
  "개발자에게 하고 싶은 말은?",
  "이 앱을 친구에게 뭐라고 소개하겠어요?",
];

function DevFeedback() {
  const [question] = useState(() => devQuestions[Math.floor(Math.random() * devQuestions.length)]);
  const [input, setInput] = useState("");
  const [sent, setSent] = useState(false);

  const devResponses = [
    "읽었습니다. 눈물이 납니다. 🥹",
    "개발자가 이 메시지를 보고 3분간 미소지었습니다.",
    "감사합니다. 커피 한 잔의 힘이 됩니다. ☕",
    "INTP는 칭찬에 약합니다. 효과적입니다.",
    "이 메시지는 개발자의 도파민 수치를 14% 올렸습니다.",
  ];

  const send = () => {
    if (!input.trim()) return;
    // Save to localStorage as a simple log
    const logs = JSON.parse(localStorage.getItem("dev-feedback") || "[]");
    logs.push({ q: question, a: input, date: new Date().toISOString() });
    localStorage.setItem("dev-feedback", JSON.stringify(logs));
    setSent(true);
  };

  return (
    <FunWrapper emoji="💬" label="개발자에게 한마디">
      {sent ? (
        <div className="text-center animate-fade-in">
          <div className="text-3xl mb-2">📬</div>
          <p className="text-sm text-foreground font-medium mb-1">전달 완료!</p>
          <p className="text-xs text-muted-foreground italic">
            "{devResponses[Math.floor(Math.random() * devResponses.length)]}"
          </p>
        </div>
      ) : (
        <div>
          <p className="text-sm font-semibold text-foreground mb-2">{question}</p>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="솔직하게 말해주세요 (개발자는 강합니다)"
            className="w-full text-sm px-3 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50"
            maxLength={200}
          />
          <div className="flex items-center justify-between mt-2">
            <p className="text-[10px] text-muted-foreground/50">익명이지만 개발자가 진짜 읽습니다</p>
            <button onClick={send} className="text-xs font-medium px-4 py-1.5 rounded-full border border-primary/50 text-primary active:scale-95 active:bg-primary/10 transition-all">
              보내기 📮
            </button>
          </div>
        </div>
      )}
    </FunWrapper>
  );
}

// ====== 24. DEV VOTE ======
const devVoteTopics = [
  {
    question: "다음에 어떤 기능을 넣을까요?",
    options: [
      { label: "🐱 고양이 감정 번역기", votes: 142 },
      { label: "🎪 매일 바뀌는 미니게임", votes: 98 },
      { label: "📊 나의 지식 통계 대시보드", votes: 176 },
      { label: "🌏 세계 잡학 지도", votes: 124 },
    ],
  },
  {
    question: "어떤 분위기의 콘텐츠가 더 필요할까요?",
    options: [
      { label: "🧠 더 어려운 지식", votes: 88 },
      { label: "😂 더 웃긴 콘텐츠", votes: 203 },
      { label: "🎮 더 많은 미니게임", votes: 167 },
      { label: "🤔 더 깊은 사고 실험", votes: 145 },
    ],
  },
  {
    question: "개발자에게 선물한다면?",
    options: [
      { label: "☕ 커피 기프티콘", votes: 234 },
      { label: "😴 하루 쉬는 권리", votes: 189 },
      { label: "⭐ 앱스토어 5점 리뷰", votes: 156 },
      { label: "🐈 고양이 간식", votes: 201 },
    ],
  },
];

function DevVote() {
  const [topic] = useState(() => devVoteTopics[Math.floor(Math.random() * devVoteTopics.length)]);
  const [voted, setVoted] = useState<number | null>(null);
  const totalVotes = topic.options.reduce((sum, o) => sum + o.votes, 0) + (voted !== null ? 1 : 0);

  return (
    <FunWrapper emoji="🗳️" label="개발자에게 기능 요청">
      <p className="text-sm font-semibold text-foreground mb-3">{topic.question}</p>
      <div className="space-y-2">
        {topic.options.map((opt, i) => {
          const v = opt.votes + (voted === i ? 1 : 0);
          const pct = voted !== null ? Math.round((v / totalVotes) * 100) : 0;

          return (
            <button
              key={i}
              onClick={() => voted === null && setVoted(i)}
              className={cn(
                "w-full text-left text-xs px-3 py-2.5 rounded-xl border transition-all relative overflow-hidden",
                voted !== null
                  ? voted === i ? "border-primary/50 bg-primary/5" : "border-border/50"
                  : "border-border text-foreground active:border-primary/50"
              )}
            >
              {voted !== null && (
                <div
                  className="absolute inset-y-0 left-0 bg-primary/10 transition-all duration-500"
                  style={{ width: `${pct}%` }}
                />
              )}
              <div className="relative flex items-center justify-between">
                <span>{opt.label}</span>
                {voted !== null && <span className="text-[10px] font-bold text-primary">{pct}%</span>}
              </div>
            </button>
          );
        })}
      </div>
      {voted !== null && (
        <p className="text-[10px] text-muted-foreground/50 mt-2 text-center animate-fade-in">
          총 {totalVotes}명 참여 (숫자는 가짜지만 당신의 선택은 진짜입니다)
        </p>
      )}
    </FunWrapper>
  );
}

// ====== EXPORT ======
export function FunCard({ type, affinityLevel }: { type: FunCardType; affinityLevel?: number }) {
  switch (type) {
    case "meal": return <MealRoulette />;
    case "magic8": return <Magic8Ball />;
    case "pastlife": return <PastLifeAnimal />;
    case "stats": return <UselessStats />;
    case "bgm": return <BrainBGM />;
    case "timer": return <MeaninglessTimer />;
    case "unit": return <UselessUnitConverter />;
    case "rock": return <TodaysRock />;
    case "futurenote": return <FutureNote />;
    case "expression": return <ExpressionJudge />;
    case "superpower": return <RandomSuperpower />;
    case "horoscope": return <AbsurdHoroscope />;
    case "certificate": return <UselessCertificate />;
    case "ghost": return <GhostDetector />;
    case "color": return <TodaysColor />;
    case "icemelt": return <IceMelting />;
    case "excuse": return <ExcuseGenerator />;
    case "conspiracy": return <ConspiracyTheory />;
    case "pickup": return <NerdyPickupLine />;
    case "debate": return <AbsurdDebate />;
    case "devtmi": return <DevTMI affinityLevel={affinityLevel ?? 0} />;
    case "devquiz": return <DevQuiz />;
    case "devfeedback": return <DevFeedback />;
    case "devvote": return <DevVote />;
    default: return null;
  }
}
