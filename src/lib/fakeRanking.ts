// Fake ranking generator for sensory games - all numbers are fictional!

const TAUNTS_GOOD = [
  "흠... 봇 아니죠?",
  "운이 좋았을 뿐이에요 😏",
  "한 번 더 해봐요, 진짜 실력인지 보게",
  "와 진짜요? 의심스럽긴 한데...",
  "이 정도면... 인정할 수밖에 없네요",
];

const TAUNTS_MID = [
  "평범 그 자체 👏",
  "나쁘진 않은데... 좋지도 않아요",
  "딱 '그저 그런' 수준이에요",
  "할머니도 이 정도는 하실 듯",
  "노력은 인정합니다 (진심 아님)",
];

const TAUNTS_BAD = [
  "폰을 거꾸로 들고 계신 건 아니죠? 🙃",
  "혹시 발가락으로 하고 계세요?",
  "AI가 대신 해줄까요?",
  "이 기록은... 역사에 남을 거예요 (나쁜 의미로)",
  "솔직히 눈 감고 해도 이것보단 나을 듯",
  "포기는 부끄러운 게 아닙니다",
];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export type RankTier = "good" | "mid" | "bad";

export function getFakeRanking(tier: RankTier) {
  const totalUsers = 1000 + Math.floor(Math.random() * 9000); // 1000~9999
  let rank: number;
  let taunt: string;

  if (tier === "good") {
    rank = 1 + Math.floor(Math.random() * Math.floor(totalUsers * 0.05));
    taunt = pick(TAUNTS_GOOD);
  } else if (tier === "mid") {
    rank = Math.floor(totalUsers * 0.3) + Math.floor(Math.random() * Math.floor(totalUsers * 0.4));
    taunt = pick(TAUNTS_MID);
  } else {
    rank = Math.floor(totalUsers * 0.8) + Math.floor(Math.random() * Math.floor(totalUsers * 0.2));
    taunt = pick(TAUNTS_BAD);
  }

  const percentile = Math.round((1 - rank / totalUsers) * 100);

  return { rank, totalUsers, percentile, taunt };
}

export function formatRanking(r: ReturnType<typeof getFakeRanking>) {
  return `${r.totalUsers.toLocaleString()}명 중 ${r.rank.toLocaleString()}등 (상위 ${100 - r.percentile}%)`;
}
