// 모든 컨텐츠 타입 정의
export type ContentType = "fact" | "quiz" | "quote" | "realorfake" | "vocab" | "thought";

export interface QuizItem {
  type: "quiz";
  id: number;
  emoji: string;
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface QuoteItem {
  type: "quote";
  id: number;
  emoji: string;
  text: string;
  author: string;
  authorInfo?: string;
}

export interface RealOrFakeItem {
  type: "realorfake";
  id: number;
  emoji: string;
  statementA: string;
  statementB: string;
  /** 0 = A가 진짜, 1 = B가 진짜 */
  realIndex: number;
  explanation: string;
}

export interface VocabItem {
  type: "vocab";
  id: number;
  emoji: string;
  word: string;
  pronunciation: string;
  meaning: string;
  example: string;
  origin?: string;
}

export interface ThoughtItem {
  type: "thought";
  id: number;
  emoji: string;
  question: string;
  context: string;
}

export type MixedContent = QuizItem | QuoteItem | RealOrFakeItem | VocabItem | ThoughtItem;

export const quizzes: QuizItem[] = [
  { type: "quiz", id: 1, emoji: "🧪", question: "인간의 뼈는 콘크리트보다 강할까?", options: ["그렇다", "아니다", "비슷하다", "비교 불가"], answerIndex: 0, explanation: "인간의 뼈는 같은 무게의 콘크리트보다 약 4배 강합니다. 뼈는 압축 강도와 인장 강도를 모두 갖추고 있어 강철에 비견됩니다." },
  { type: "quiz", id: 2, emoji: "🌍", question: "지구에서 가장 오래된 생물은?", options: ["거북이", "해파리", "고사리", "버섯"], answerIndex: 1, explanation: "해파리는 약 5억 년 전부터 존재했으며, 뇌, 심장, 혈액 없이도 생존해온 놀라운 생물입니다." },
  { type: "quiz", id: 3, emoji: "🏔️", question: "에베레스트는 매년 얼마나 높아질까?", options: ["약 4mm", "약 4cm", "약 4m", "변화 없음"], answerIndex: 1, explanation: "인도판과 유라시아판의 충돌로 에베레스트는 매년 약 4cm씩 높아지고 있습니다." },
  { type: "quiz", id: 4, emoji: "🧠", question: "뇌는 전체 에너지의 몇 %를 사용할까?", options: ["5%", "10%", "20%", "35%"], answerIndex: 2, explanation: "뇌는 체중의 2%에 불과하지만 전체 에너지의 약 20%를 소비합니다. 뇌가 '비싼 기관'이라 불리는 이유죠." },
  { type: "quiz", id: 5, emoji: "🌙", question: "달에는 지진이 있을까?", options: ["없다", "있다 (월진)", "과거에만 있었다", "아직 모른다"], answerIndex: 1, explanation: "'월진(Moonquake)'이라 불리며, 아폴로 미션에서 설치한 지진계가 1972~1977년 사이 28회의 월진을 기록했습니다." },
  { type: "quiz", id: 6, emoji: "🍫", question: "초콜릿은 원래 어떻게 먹었을까?", options: ["고체로 먹음", "매운 음료", "약으로 복용", "얼려서 먹음"], answerIndex: 1, explanation: "아즈텍인들은 카카오를 고추, 바닐라와 섞어 매운 음료 '쇼콜라틀'로 마셨습니다. 고체 초콜릿은 19세기에야 등장했습니다." },
  { type: "quiz", id: 7, emoji: "💧", question: "물은 동시에 끓고 얼 수 있을까?", options: ["불가능", "가능 (삼중점)", "이론적으로만 가능", "우주에서만 가능"], answerIndex: 1, explanation: "'삼중점(Triple Point)'에서 물은 고체, 액체, 기체 상태가 동시에 존재합니다. 0.01°C, 611.73Pa에서 일어나는 실제 현상입니다." },
  { type: "quiz", id: 8, emoji: "🐦", question: "공룡의 직계 후손은?", options: ["도마뱀", "악어", "새", "거북이"], answerIndex: 2, explanation: "새는 수각류 공룡의 직계 후손입니다. 닭의 단백질 분석이 T-Rex와 가장 가까운 것으로 확인되었습니다." },
];

export const quotes: QuoteItem[] = [
  { type: "quote", id: 1, emoji: "💭", text: "우리가 두려워해야 할 것은 두려움 그 자체뿐이다.", author: "프랭클린 D. 루스벨트", authorInfo: "미국 제32대 대통령" },
  { type: "quote", id: 2, emoji: "🔥", text: "천재란 1%의 영감과 99%의 노력으로 만들어진다.", author: "토마스 에디슨", authorInfo: "발명가" },
  { type: "quote", id: 3, emoji: "🌊", text: "배는 항구에 있을 때 가장 안전하다. 하지만 그것이 배의 존재 이유는 아니다.", author: "존 A. 셰드", authorInfo: "작가" },
  { type: "quote", id: 4, emoji: "🎯", text: "완벽을 두려워하지 마라. 어차피 도달하지 못할 테니.", author: "살바도르 달리", authorInfo: "초현실주의 화가" },
  { type: "quote", id: 5, emoji: "🧭", text: "삶이 있는 한 희망은 있다.", author: "키케로", authorInfo: "로마 정치가·철학자" },
  { type: "quote", id: 6, emoji: "⭐", text: "상상력은 지식보다 중요하다. 지식은 한계가 있지만 상상력은 세상을 품는다.", author: "알베르트 아인슈타인", authorInfo: "이론물리학자" },
  { type: "quote", id: 7, emoji: "🌱", text: "나무를 심기에 가장 좋은 때는 20년 전이었다. 두 번째로 좋은 때는 바로 지금이다.", author: "중국 속담", authorInfo: "" },
  { type: "quote", id: 8, emoji: "🪨", text: "고통이 남긴 것이 없을 때, 기억은 달콤하다.", author: "마르쿠스 아우렐리우스", authorInfo: "로마 황제·스토아 철학자" },
];

export const realOrFakes: RealOrFakeItem[] = [
  { type: "realorfake", id: 1, emoji: "🤔", statementA: "금붕어의 기억력은 3초이다", statementB: "금붕어는 최대 5개월까지 기억할 수 있다", realIndex: 1, explanation: "금붕어의 기억력이 3초라는 것은 완전한 미신입니다. 실험으로 금붕어가 최소 5개월간 학습 내용을 기억함이 증명되었습니다." },
  { type: "realorfake", id: 2, emoji: "🧐", statementA: "만리장성은 우주에서 맨눈으로 보인다", statementB: "만리장성은 우주에서 맨눈으로 보이지 않는다", realIndex: 1, explanation: "만리장성의 폭은 약 5~8m로, 저궤도에서도 맨눈으로 식별이 불가능합니다. 중국 최초 우주인 양리웨이도 확인했습니다." },
  { type: "realorfake", id: 3, emoji: "🔎", statementA: "모기는 특정 혈액형을 선호한다", statementB: "모기는 혈액형에 상관없이 무작위로 문다", realIndex: 0, explanation: "여러 연구에서 O형 혈액형을 가진 사람이 A형보다 약 2배 더 모기에 물리는 것으로 나타났습니다." },
  { type: "realorfake", id: 4, emoji: "🕵️", statementA: "나폴레옹은 키가 매우 작았다", statementB: "나폴레옹은 당시 평균 키였다", realIndex: 1, explanation: "나폴레옹의 실제 키는 약 170cm로 당시 프랑스 남성 평균(165cm)보다 컸습니다. 영국의 프로파간다와 프랑스·영국의 도량형 차이가 오해를 만들었습니다." },
  { type: "realorfake", id: 5, emoji: "🤨", statementA: "머리카락을 밀면 더 굵게 자란다", statementB: "밀어도 머리카락 굵기는 변하지 않는다", realIndex: 1, explanation: "면도 후 자라는 머리카락의 끝이 뭉툭해 굵어 보일 뿐, 실제 굵기나 성장 속도에는 영향이 없습니다." },
  { type: "realorfake", id: 6, emoji: "🧩", statementA: "인간은 뇌의 10%만 사용한다", statementB: "인간은 뇌의 거의 100%를 사용한다", realIndex: 1, explanation: "뇌 영상 연구에 따르면 하루 동안 뇌의 거의 모든 영역이 활성화됩니다. 10% 신화는 뇌의 뉴런 vs 신경교세포 비율에서 비롯된 오해입니다." },
];

export const vocabs: VocabItem[] = [
  { type: "vocab", id: 1, emoji: "📖", word: "Serendipity", pronunciation: "/ˌserənˈdɪpɪti/", meaning: "뜻밖의 행운, 우연한 발견", example: "The discovery of penicillin was pure serendipity.", origin: "1754년 호레이스 월폴이 페르시아 동화 '세렌디프의 세 왕자'에서 만든 신조어" },
  { type: "vocab", id: 2, emoji: "📖", word: "Sonder", pronunciation: "/ˈsɒndər/", meaning: "낯선 사람도 나만큼 복잡한 삶을 살고 있다는 깨달음", example: "Standing in a busy station, she felt a deep sense of sonder.", origin: "존 코닉의 'Dictionary of Obscure Sorrows' 프로젝트에서 만든 신조어" },
  { type: "vocab", id: 3, emoji: "📖", word: "Petrichor", pronunciation: "/ˈpetrɪkɔːr/", meaning: "비 온 뒤 흙에서 나는 냄새", example: "After the storm, the petrichor filled the garden.", origin: "그리스어 petra(돌) + ichor(신의 피)에서 유래. 1964년 호주 과학자들이 명명" },
  { type: "vocab", id: 4, emoji: "📖", word: "Ephemeral", pronunciation: "/ɪˈfemərəl/", meaning: "순간적인, 덧없는", example: "Cherry blossoms are beautiful but ephemeral.", origin: "그리스어 ephemeros(하루만 지속되는)에서 유래" },
  { type: "vocab", id: 5, emoji: "📖", word: "Schadenfreude", pronunciation: "/ˈʃɑːdənfrɔɪdə/", meaning: "남의 불행에서 느끼는 은밀한 기쁨", example: "He couldn't help feeling a bit of schadenfreude when his rival failed.", origin: "독일어 Schaden(피해) + Freude(기쁨). 영어에 대응하는 단어가 없어 그대로 차용" },
  { type: "vocab", id: 6, emoji: "📖", word: "Wanderlust", pronunciation: "/ˈwɒndərlʌst/", meaning: "여행에 대한 강한 열망", example: "Her wanderlust took her to over 30 countries.", origin: "독일어 wandern(방랑) + Lust(욕망). 19세기부터 영어에서 사용" },
  { type: "vocab", id: 7, emoji: "📖", word: "Resilience", pronunciation: "/rɪˈzɪlɪəns/", meaning: "회복탄력성, 역경을 이겨내는 힘", example: "The community showed incredible resilience after the disaster.", origin: "라틴어 resilire(뒤로 튀다)에서 유래" },
  { type: "vocab", id: 8, emoji: "📖", word: "Eloquent", pronunciation: "/ˈeləkwənt/", meaning: "유창한, 웅변적인, 감동을 주는", example: "Her eloquent speech moved everyone in the audience to tears.", origin: "라틴어 eloquens(말을 잘하는)에서 유래" },
];

export const thoughts: ThoughtItem[] = [
  { type: "thought", id: 1, emoji: "🌀", question: "만약 모든 인간이 동시에 1초간 사라졌다 돌아오면, 세상에 어떤 일이 벌어질까?", context: "무인 비행기, 수술 중인 환자, 운전 중인 차량... 1초의 부재가 만드는 나비효과를 생각해보세요." },
  { type: "thought", id: 2, emoji: "🪐", question: "당신의 모든 기억을 다른 사람에게 이식할 수 있다면, 그 사람은 '당신'일까?", context: "정체성은 기억에 있을까, 육체에 있을까? 철학자 존 로크와 데카르트의 수백 년 된 논쟁입니다." },
  { type: "thought", id: 3, emoji: "⚖️", question: "범죄를 100% 예측할 수 있는 AI가 있다면, 범죄 전에 체포해야 할까?", context: "영화 '마이너리티 리포트'의 핵심 질문. 자유의지 vs 결정론, 예방 vs 인권 사이의 딜레마." },
  { type: "thought", id: 4, emoji: "🔄", question: "시간여행이 가능해도 과거를 바꿀 수 없다면, 여행할 가치가 있을까?", context: "관광 목적의 시간여행. 보기만 하고 개입할 수 없는 과거는 가상현실과 뭐가 다를까요?" },
  { type: "thought", id: 5, emoji: "🤖", question: "AI가 인간과 구별할 수 없는 예술을 만든다면, 그것은 '진짜' 예술일까?", context: "예술의 가치는 결과물에 있을까, 창작 과정의 인간적 경험에 있을까?" },
  { type: "thought", id: 6, emoji: "🧪", question: "불로장생 약이 발명되면 사회는 어떻게 변할까?", context: "인구 폭발, 은퇴 불가, 세대 갈등 극대화... 죽음이 없는 세상은 유토피아일까 디스토피아일까?" },
];

// 모든 혼합 콘텐츠를 하나의 풀로
export const allMixedContent: MixedContent[] = [
  ...quizzes,
  ...quotes,
  ...realOrFakes,
  ...vocabs,
  ...thoughts,
];
