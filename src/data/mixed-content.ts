export type ContentType = "fact" | "quiz" | "quote" | "realorfake" | "vocab" | "thought" | "darkhumor" | "mystical";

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

export interface DarkHumorItem {
  type: "darkhumor";
  id: number;
  emoji: string;
  setup: string;
  punchline: string;
  funFact?: string;
}

export interface MysticalItem {
  type: "mystical";
  id: number;
  emoji: string;
  system: string; // "astrology" | "iching" | "tarot" | "numerology" etc.
  title: string;
  content: string;
  insight: string;
}

export type MixedContent = QuizItem | QuoteItem | RealOrFakeItem | VocabItem | ThoughtItem | DarkHumorItem | MysticalItem;

export const quizzes: QuizItem[] = [
  { type: "quiz", id: 1, emoji: "🧪", question: "인간의 뼈는 콘크리트보다 강할까?", options: ["그렇다", "아니다", "비슷하다", "비교 불가"], answerIndex: 0, explanation: "인간의 뼈는 같은 무게의 콘크리트보다 약 4배 강합니다. 뼈는 압축 강도와 인장 강도를 모두 갖추고 있어 강철에 비견됩니다." },
  { type: "quiz", id: 2, emoji: "🌍", question: "지구에서 가장 오래된 생물은?", options: ["거북이", "해파리", "고사리", "버섯"], answerIndex: 1, explanation: "해파리는 약 5억 년 전부터 존재했으며, 뇌, 심장, 혈액 없이도 생존해온 놀라운 생물입니다." },
  { type: "quiz", id: 3, emoji: "🏔️", question: "에베레스트는 매년 얼마나 높아질까?", options: ["약 4mm", "약 4cm", "약 4m", "변화 없음"], answerIndex: 1, explanation: "인도판과 유라시아판의 충돌로 에베레스트는 매년 약 4cm씩 높아지고 있습니다." },
  { type: "quiz", id: 4, emoji: "🧠", question: "뇌는 전체 에너지의 몇 %를 사용할까?", options: ["5%", "10%", "20%", "35%"], answerIndex: 2, explanation: "뇌는 체중의 2%에 불과하지만 전체 에너지의 약 20%를 소비합니다." },
  { type: "quiz", id: 5, emoji: "🌙", question: "달에는 지진이 있을까?", options: ["없다", "있다 (월진)", "과거에만 있었다", "아직 모른다"], answerIndex: 1, explanation: "'월진(Moonquake)'이라 불리며, 아폴로 미션에서 설치한 지진계가 28회의 월진을 기록했습니다." },
  { type: "quiz", id: 6, emoji: "🍫", question: "초콜릿은 원래 어떻게 먹었을까?", options: ["고체로 먹음", "매운 음료", "약으로 복용", "얼려서 먹음"], answerIndex: 1, explanation: "아즈텍인들은 카카오를 고추, 바닐라와 섞어 매운 음료 '쇼콜라틀'로 마셨습니다." },
  { type: "quiz", id: 7, emoji: "💧", question: "물은 동시에 끓고 얼 수 있을까?", options: ["불가능", "가능 (삼중점)", "이론적으로만", "우주에서만"], answerIndex: 1, explanation: "'삼중점'에서 물은 고체, 액체, 기체 상태가 동시에 존재합니다. 0.01°C, 611.73Pa에서 일어납니다." },
  { type: "quiz", id: 8, emoji: "🐦", question: "공룡의 직계 후손은?", options: ["도마뱀", "악어", "새", "거북이"], answerIndex: 2, explanation: "새는 수각류 공룡의 직계 후손입니다. 닭의 단백질 분석이 T-Rex와 가장 가까운 것으로 확인되었습니다." },
  { type: "quiz", id: 9, emoji: "🫀", question: "심장은 하루에 몇 번 뛸까?", options: ["약 10,000번", "약 50,000번", "약 100,000번", "약 200,000번"], answerIndex: 2, explanation: "심장은 하루 약 100,000번, 일생 동안 약 25억~30억 번 뜁니다. 매일 약 7,500리터의 혈액을 펌핑합니다." },
  { type: "quiz", id: 10, emoji: "🌋", question: "지구 역사상 가장 큰 대멸종은?", options: ["공룡 멸종", "페름기 대멸종", "오르도비스기", "트라이아스기"], answerIndex: 1, explanation: "약 2.5억 년 전 페름기 대멸종에서 전체 종의 약 96%가 사라졌습니다. 공룡 멸종(66%)보다 훨씬 큰 규모입니다." },
  { type: "quiz", id: 11, emoji: "🍌", question: "바나나는 식물학적으로 무엇일까?", options: ["과일", "채소", "열매(베리)", "씨앗"], answerIndex: 2, explanation: "식물학적으로 바나나는 베리(장과)입니다. 반면 딸기는 베리가 아닙니다. 바나나 나무도 사실 나무가 아닌 '거대한 풀'입니다." },
  { type: "quiz", id: 12, emoji: "🎹", question: "피아노 건반은 원래 무엇으로 만들었을까?", options: ["대리석", "뼈", "상아", "조개껍데기"], answerIndex: 2, explanation: "19세기까지 피아노 흰 건반은 코끼리 상아로 만들었습니다. 1970년대부터 국제 상아 거래 금지로 현재는 플라스틱을 사용합니다." },
  { type: "quiz", id: 13, emoji: "🏛️", question: "고대 올림픽 선수들은 어떤 복장이었을까?", options: ["흰 토가", "갑옷", "전라(나체)", "가죽옷"], answerIndex: 2, explanation: "고대 그리스 올림픽에서 선수들은 완전한 나체로 경기했습니다. 'gymnasium'의 어원인 그리스어 'gymnos'가 '벌거벗은'이라는 뜻입니다." },
  { type: "quiz", id: 14, emoji: "🧊", question: "북극과 남극 중 더 추운 곳은?", options: ["북극", "남극", "비슷하다", "계절에 따라 다름"], answerIndex: 1, explanation: "남극이 훨씬 춥습니다. 남극 최저 기온은 -89.2°C이며, 평균 해발 2,300m의 대륙인 반면 북극은 해수면 높이의 바다입니다." },
  { type: "quiz", id: 15, emoji: "🦷", question: "인체에서 에나멜보다 단단한 물질이 있을까?", options: ["없다 (가장 단단함)", "뼈", "손톱", "머리카락"], answerIndex: 0, explanation: "치아 에나멜은 인체에서 가장 단단한 물질입니다. 모스 경도 5로 강철(4~4.5)보다 단단하지만, 충격에는 약해 깨질 수 있습니다." },
];

export const quotes: QuoteItem[] = [
  { type: "quote", id: 1, emoji: "💭", text: "우리가 두려워해야 할 것은 두려움 그 자체뿐이다.", author: "프랭클린 D. 루스벨트", authorInfo: "미국 제32대 대통령" },
  { type: "quote", id: 2, emoji: "🔥", text: "천재란 1%의 영감과 99%의 노력으로 만들어진다.", author: "토마스 에디슨", authorInfo: "발명가" },
  { type: "quote", id: 3, emoji: "🌊", text: "배는 항구에 있을 때 가장 안전하다. 하지만 그것이 배의 존재 이유는 아니다.", author: "존 A. 셰드", authorInfo: "작가" },
  { type: "quote", id: 4, emoji: "🎯", text: "완벽을 두려워하지 마라. 어차피 도달하지 못할 테니.", author: "살바도르 달리", authorInfo: "초현실주의 화가" },
  { type: "quote", id: 5, emoji: "🧭", text: "삶이 있는 한 희망은 있다.", author: "키케로", authorInfo: "로마 정치가·철학자" },
  { type: "quote", id: 6, emoji: "⭐", text: "상상력은 지식보다 중요하다. 지식은 한계가 있지만 상상력은 세상을 품는다.", author: "알베르트 아인슈타인", authorInfo: "이론물리학자" },
  { type: "quote", id: 7, emoji: "🌱", text: "나무를 심기에 가장 좋은 때는 20년 전이었다. 두 번째로 좋은 때는 바로 지금이다.", author: "중국 속담" },
  { type: "quote", id: 8, emoji: "🪨", text: "고통이 남긴 것이 없을 때, 기억은 달콤하다.", author: "마르쿠스 아우렐리우스", authorInfo: "로마 황제·스토아 철학자" },
  { type: "quote", id: 9, emoji: "🦅", text: "당신이 할 수 있다고 믿든, 할 수 없다고 믿든, 당신이 옳다.", author: "헨리 포드", authorInfo: "포드 자동차 창립자" },
  { type: "quote", id: 10, emoji: "🌙", text: "밤이 가장 어두울 때가 새벽이 가장 가까울 때다.", author: "토마스 풀러", authorInfo: "영국 역사가" },
  { type: "quote", id: 11, emoji: "📐", text: "단순함이 궁극의 정교함이다.", author: "레오나르도 다 빈치", authorInfo: "르네상스 천재" },
  { type: "quote", id: 12, emoji: "🎭", text: "세상은 무대이고, 모든 남녀는 배우에 불과하다.", author: "윌리엄 셰익스피어", authorInfo: "극작가" },
  { type: "quote", id: 13, emoji: "🔬", text: "나는 실패한 것이 아니다. 작동하지 않는 10,000가지 방법을 발견한 것이다.", author: "토마스 에디슨", authorInfo: "발명가" },
  { type: "quote", id: 14, emoji: "🌻", text: "행복은 습관이다. 그것을 입어라.", author: "엘버트 허버드", authorInfo: "작가·철학자" },
  { type: "quote", id: 15, emoji: "🗡️", text: "칼에 의해 사는 자는 칼에 의해 죽는다. 펜으로 사는 자는 펜으로 인해 살아남는다.", author: "에드워드 불워리턴", authorInfo: "영국 소설가" },
  { type: "quote", id: 16, emoji: "🏔️", text: "산이 높다 하되 하늘 아래 뫼이로다. 오르고 또 오르면 못 오를 리 없건마는.", author: "양사언", authorInfo: "조선 서예가" },
];

export const realOrFakes: RealOrFakeItem[] = [
  { type: "realorfake", id: 1, emoji: "🤔", statementA: "금붕어의 기억력은 3초이다", statementB: "금붕어는 최대 5개월까지 기억할 수 있다", realIndex: 1, explanation: "금붕어의 기억력이 3초라는 것은 완전한 미신입니다. 실험으로 최소 5개월간 학습 내용을 기억함이 증명되었습니다." },
  { type: "realorfake", id: 2, emoji: "🧐", statementA: "만리장성은 우주에서 맨눈으로 보인다", statementB: "만리장성은 우주에서 맨눈으로 보이지 않는다", realIndex: 1, explanation: "만리장성의 폭은 약 5~8m로, 저궤도에서도 맨눈으로 식별이 불가능합니다." },
  { type: "realorfake", id: 3, emoji: "🔎", statementA: "모기는 특정 혈액형을 선호한다", statementB: "모기는 혈액형에 상관없이 무작위로 문다", realIndex: 0, explanation: "여러 연구에서 O형이 A형보다 약 2배 더 모기에 물리는 것으로 나타났습니다." },
  { type: "realorfake", id: 4, emoji: "🕵️", statementA: "나폴레옹은 키가 매우 작았다", statementB: "나폴레옹은 당시 평균 키였다", realIndex: 1, explanation: "나폴레옹의 실제 키는 약 170cm로 당시 프랑스 남성 평균(165cm)보다 컸습니다." },
  { type: "realorfake", id: 5, emoji: "🤨", statementA: "머리카락을 밀면 더 굵게 자란다", statementB: "밀어도 머리카락 굵기는 변하지 않는다", realIndex: 1, explanation: "면도 후 자라는 머리카락의 끝이 뭉툭해 굵어 보일 뿐, 실제 굵기에는 영향이 없습니다." },
  { type: "realorfake", id: 6, emoji: "🧩", statementA: "인간은 뇌의 10%만 사용한다", statementB: "인간은 뇌의 거의 100%를 사용한다", realIndex: 1, explanation: "뇌 영상 연구에 따르면 하루 동안 뇌의 거의 모든 영역이 활성화됩니다." },
  { type: "realorfake", id: 7, emoji: "🐶", statementA: "개는 색맹이다", statementB: "개도 일부 색을 구분할 수 있다", realIndex: 1, explanation: "개는 완전한 색맹이 아닙니다. 파란색과 노란색을 구분할 수 있지만, 빨간색과 초록색은 구별하지 못합니다. 인간이 3원색을 보는 반면 개는 2원색을 봅니다." },
  { type: "realorfake", id: 8, emoji: "🌻", statementA: "해바라기는 항상 태양을 따라 움직인다", statementB: "다 자란 해바라기는 동쪽만 바라본다", realIndex: 1, explanation: "어린 해바라기만 태양을 추적합니다. 성숙한 해바라기는 동쪽을 향해 고정됩니다. 아침 햇살에 빨리 데워져 꿀벌을 더 많이 유인하기 위해서입니다." },
  { type: "realorfake", id: 9, emoji: "🦇", statementA: "박쥐는 장님이다", statementB: "박쥐는 사실 잘 볼 수 있다", realIndex: 1, explanation: "모든 박쥐는 볼 수 있으며, 일부 종은 자외선까지 감지합니다. 반향정위(에코로케이션)는 어둠 속 정밀 탐지용 '추가 감각'이지, 시력의 대체가 아닙니다." },
  { type: "realorfake", id: 10, emoji: "⚡", statementA: "번개는 같은 곳에 두 번 치지 않는다", statementB: "번개는 같은 곳에 반복적으로 칠 수 있다", realIndex: 1, explanation: "엠파이어 스테이트 빌딩은 연간 약 25회 낙뢰를 맞습니다. 높은 구조물이나 돌출된 지형은 번개를 '끌어들여' 반복적으로 맞습니다." },
  { type: "realorfake", id: 11, emoji: "🧱", statementA: "피라미드는 노예가 건설했다", statementB: "피라미드는 임금을 받는 노동자가 건설했다", realIndex: 1, explanation: "2010년 발견된 건설 노동자 묘지에서 그들이 임금을 받고, 맥주와 빵을 배급받았으며, 의료 치료도 받았다는 증거가 나왔습니다." },
  { type: "realorfake", id: 12, emoji: "🍎", statementA: "뉴턴의 머리에 사과가 떨어졌다", statementB: "뉴턴은 사과가 떨어지는 것을 관찰했을 뿐이다", realIndex: 1, explanation: "뉴턴의 친구 윌리엄 스튜클리의 기록에 따르면, 뉴턴은 정원에서 사과가 떨어지는 것을 '보고' 중력에 대해 생각했을 뿐, 머리에 맞지는 않았습니다." },
];

export const vocabs: VocabItem[] = [
  { type: "vocab", id: 1, emoji: "📖", word: "Serendipity", pronunciation: "/ˌserənˈdɪpɪti/", meaning: "뜻밖의 행운, 우연한 발견", example: "The discovery of penicillin was pure serendipity.", origin: "1754년 호레이스 월폴이 페르시아 동화에서 만든 신조어" },
  { type: "vocab", id: 2, emoji: "📖", word: "Sonder", pronunciation: "/ˈsɒndər/", meaning: "낯선 사람도 나만큼 복잡한 삶을 살고 있다는 깨달음", example: "Standing in a busy station, she felt a deep sense of sonder.", origin: "'Dictionary of Obscure Sorrows' 프로젝트에서 만든 신조어" },
  { type: "vocab", id: 3, emoji: "📖", word: "Petrichor", pronunciation: "/ˈpetrɪkɔːr/", meaning: "비 온 뒤 흙에서 나는 냄새", example: "After the storm, the petrichor filled the garden.", origin: "그리스어 petra(돌) + ichor(신의 피). 1964년 호주 과학자들이 명명" },
  { type: "vocab", id: 4, emoji: "📖", word: "Ephemeral", pronunciation: "/ɪˈfemərəl/", meaning: "순간적인, 덧없는", example: "Cherry blossoms are beautiful but ephemeral.", origin: "그리스어 ephemeros(하루만 지속되는)에서 유래" },
  { type: "vocab", id: 5, emoji: "📖", word: "Schadenfreude", pronunciation: "/ˈʃɑːdənfrɔɪdə/", meaning: "남의 불행에서 느끼는 은밀한 기쁨", example: "He couldn't help feeling schadenfreude when his rival failed.", origin: "독일어 Schaden(피해) + Freude(기쁨)" },
  { type: "vocab", id: 6, emoji: "📖", word: "Wanderlust", pronunciation: "/ˈwɒndərlʌst/", meaning: "여행에 대한 강한 열망", example: "Her wanderlust took her to over 30 countries.", origin: "독일어 wandern(방랑) + Lust(욕망)" },
  { type: "vocab", id: 7, emoji: "📖", word: "Resilience", pronunciation: "/rɪˈzɪlɪəns/", meaning: "회복탄력성, 역경을 이겨내는 힘", example: "The community showed incredible resilience after the disaster.", origin: "라틴어 resilire(뒤로 튀다)에서 유래" },
  { type: "vocab", id: 8, emoji: "📖", word: "Eloquent", pronunciation: "/ˈeləkwənt/", meaning: "유창한, 웅변적인, 감동을 주는", example: "Her eloquent speech moved everyone to tears.", origin: "라틴어 eloquens(말을 잘하는)에서 유래" },
  { type: "vocab", id: 9, emoji: "📖", word: "Ubiquitous", pronunciation: "/juːˈbɪkwɪtəs/", meaning: "어디에나 존재하는, 편재하는", example: "Smartphones have become ubiquitous in modern life.", origin: "라틴어 ubique(어디에서나)에서 유래" },
  { type: "vocab", id: 10, emoji: "📖", word: "Mellifluous", pronunciation: "/meˈlɪfluəs/", meaning: "꿀처럼 달콤한 (목소리/음악)", example: "The singer's mellifluous voice enchanted the audience.", origin: "라틴어 mel(꿀) + fluere(흐르다)" },
  { type: "vocab", id: 11, emoji: "📖", word: "Nonchalant", pronunciation: "/ˌnɒnʃəˈlɑːnt/", meaning: "무심한, 태연한, 쿨한", example: "She gave a nonchalant shrug as if nothing mattered.", origin: "프랑스어 non(아닌) + chaloir(관심을 가지다)" },
  { type: "vocab", id: 12, emoji: "📖", word: "Zeitgeist", pronunciation: "/ˈzaɪtɡaɪst/", meaning: "시대정신, 그 시대의 분위기", example: "Social media perfectly captures the zeitgeist of our era.", origin: "독일어 Zeit(시간) + Geist(정신)" },
  { type: "vocab", id: 13, emoji: "📖", word: "Catharsis", pronunciation: "/kəˈθɑːrsɪs/", meaning: "감정의 정화, 카타르시스", example: "Crying during the movie was a much-needed catharsis.", origin: "그리스어 katharsis(정화). 아리스토텔레스가 비극의 효과를 설명하며 사용" },
  { type: "vocab", id: 14, emoji: "📖", word: "Paradox", pronunciation: "/ˈpærədɒks/", meaning: "역설, 모순되는 것처럼 보이지만 사실인 것", example: "The paradox of choice: more options lead to less happiness.", origin: "그리스어 para(반대의) + doxa(의견)" },
  { type: "vocab", id: 15, emoji: "📖", word: "Sanguine", pronunciation: "/ˈsæŋɡwɪn/", meaning: "낙관적인, 자신감 있는", example: "Despite the challenges, she remained sanguine about the future.", origin: "라틴어 sanguis(피). 중세 의학에서 '다혈질=낙관적'이라는 체액론에서 유래" },
];

export const thoughts: ThoughtItem[] = [
  { type: "thought", id: 1, emoji: "🌀", question: "만약 모든 인간이 동시에 1초간 사라졌다 돌아오면, 세상에 어떤 일이 벌어질까?", context: "무인 비행기, 수술 중인 환자, 운전 중인 차량... 1초의 부재가 만드는 나비효과를 생각해보세요." },
  { type: "thought", id: 2, emoji: "🪐", question: "당신의 모든 기억을 다른 사람에게 이식할 수 있다면, 그 사람은 '당신'일까?", context: "정체성은 기억에 있을까, 육체에 있을까? 철학자 존 로크와 데카르트의 수백 년 된 논쟁입니다." },
  { type: "thought", id: 3, emoji: "⚖️", question: "범죄를 100% 예측할 수 있는 AI가 있다면, 범죄 전에 체포해야 할까?", context: "영화 '마이너리티 리포트'의 핵심 질문. 자유의지 vs 결정론, 예방 vs 인권 사이의 딜레마." },
  { type: "thought", id: 4, emoji: "🔄", question: "시간여행이 가능해도 과거를 바꿀 수 없다면, 여행할 가치가 있을까?", context: "관광 목적의 시간여행. 보기만 하고 개입할 수 없는 과거는 가상현실과 뭐가 다를까요?" },
  { type: "thought", id: 5, emoji: "🤖", question: "AI가 인간과 구별할 수 없는 예술을 만든다면, 그것은 '진짜' 예술일까?", context: "예술의 가치는 결과물에 있을까, 창작 과정의 인간적 경험에 있을까?" },
  { type: "thought", id: 6, emoji: "🧪", question: "불로장생 약이 발명되면 사회는 어떻게 변할까?", context: "인구 폭발, 은퇴 불가, 세대 갈등 극대화... 죽음이 없는 세상은 유토피아일까 디스토피아일까?" },
  { type: "thought", id: 7, emoji: "🧬", question: "태어나기 전에 자녀의 IQ, 외모, 성격을 선택할 수 있다면 그래야 할까?", context: "디자이너 베이비와 유전자 편집(CRISPR). 질병 예방과 우생학의 경계는 어디인가?" },
  { type: "thought", id: 8, emoji: "🌍", question: "전 세계가 하나의 정부 아래 통합되면 더 좋아질까?", context: "전쟁 종식, 기후변화 대응에는 유리하지만, 문화적 다양성 상실과 권력 남용의 위험. 역사상 시도된 적은?" },
  { type: "thought", id: 9, emoji: "📱", question: "소셜 미디어가 없던 시절이 정말 더 행복했을까?", context: "노스탤지어 편향일 수도 있습니다. 과거에도 신문, 라디오, TV가 같은 비판을 받았습니다. 매체가 문제일까, 인간 본성이 문제일까?" },
  { type: "thought", id: 10, emoji: "💰", question: "모든 사람에게 기본소득을 주면 아무도 일하지 않을까?", context: "핀란드, 캐나다 등의 기본소득 실험 결과는 의외였습니다. 대부분의 사람들은 계속 일했고, 정신 건강과 창업률이 개선되었습니다." },
  { type: "thought", id: 11, emoji: "🔮", question: "자신의 죽는 날짜를 정확히 알 수 있다면, 알고 싶을까?", context: "남은 시간을 효율적으로 쓸 수 있지만, 매 순간 카운트다운의 압박. 스토아 철학의 'memento mori'와 어떻게 다를까?" },
  { type: "thought", id: 12, emoji: "🎮", question: "우리가 시뮬레이션 속에 살고 있다면, 그것이 중요할까?", context: "닉 보스트롬의 시뮬레이션 가설. 일론 머스크도 '기저 현실에 살 확률은 수십억 분의 1'이라 말했습니다. 만약 사실이라도 우리의 경험은 여전히 '진짜'인가?" },
];

export const allMixedContent: MixedContent[] = [
  ...quizzes,
  ...quotes,
  ...realOrFakes,
  ...vocabs,
  ...thoughts,
];
