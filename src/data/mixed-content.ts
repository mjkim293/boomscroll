import { MinorKnowledgeItem, DeductionItem, allMinorContent, deductions } from "./minor-knowledge";
import { PaintingQuizItem, NovelQuizItem, paintingQuizzes, novelQuizzes } from "./art-literature";
import { HieroglyphLearnItem, HieroglyphQuizItem, hieroglyphLessons, hieroglyphQuizzes } from "./hieroglyphs";
export type { MinorKnowledgeItem, DeductionItem, PaintingQuizItem, NovelQuizItem, HieroglyphLearnItem, HieroglyphQuizItem };
export type ContentType = "fact" | "quiz" | "quote" | "realorfake" | "vocab" | "thought" | "darkhumor" | "mystical" | "game" | "minor" | "deduction" | "painting" | "novel" | "hieroglyph" | "hieroglyphQuiz";

export interface GameItem {
  type: "game";
  id: number;
  emoji: string;
  gameType: "sequential" | "reaction" | "simon" | "stroop";
  title: string;
  description: string;
}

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

export interface DebatePoint {
  side: "pro" | "con";
  argument: string;
  evidence: string;
}

export interface ThoughtItem {
  type: "thought";
  id: number;
  emoji: string;
  question: string;
  context: string;
  debate?: DebatePoint[];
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

export type MixedContent = QuizItem | QuoteItem | RealOrFakeItem | VocabItem | ThoughtItem | DarkHumorItem | MysticalItem | GameItem | MinorKnowledgeItem | DeductionItem | PaintingQuizItem | NovelQuizItem | HieroglyphLearnItem | HieroglyphQuizItem;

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
  { type: "thought", id: 1, emoji: "🌀", question: "만약 모든 인간이 동시에 1초간 사라졌다 돌아오면, 세상에 어떤 일이 벌어질까?", context: "무인 비행기, 수술 중인 환자, 운전 중인 차량... 1초의 부재가 만드는 나비효과를 생각해보세요.", debate: [
    { side: "pro", argument: "1초면 별일 없다", evidence: "비행기 자동조종 시스템은 수 분간 무인 비행이 가능하며, 대부분의 차량은 1초간 직진합니다. 원자로도 자동 안전장치가 있습니다." },
    { side: "con", argument: "연쇄적 재앙이 발생한다", evidence: "미국만 매 순간 약 660만 대의 차가 운행 중. 수술 중 환자 약 5만 명. 항공기 5,000대. 1초의 공백이 만드는 피해는 기하급수적입니다." },
  ]},
  { type: "thought", id: 2, emoji: "🪐", question: "당신의 모든 기억을 다른 사람에게 이식할 수 있다면, 그 사람은 '당신'일까?", context: "정체성은 기억에 있을까, 육체에 있을까? 철학자 존 로크와 데카르트의 수백 년 된 논쟁입니다.", debate: [
    { side: "pro", argument: "기억이 곧 자아다", evidence: "존 로크의 기억이론: '나'의 연속성은 기억이 만든다. 알츠하이머 환자가 기억을 잃으면 가족도 '같은 사람이 아니다'라고 느끼는 사례가 많습니다." },
    { side: "con", argument: "육체와 경험이 자아다", evidence: "데카르트/체화된 인지 이론: 같은 기억이라도 다른 몸에서 느끼는 감각은 다릅니다. 장기이식 환자가 기증자의 취향을 갖게 된 사례도 보고됩니다(세포 기억 가설)." },
  ]},
  { type: "thought", id: 3, emoji: "⚖️", question: "범죄를 100% 예측할 수 있는 AI가 있다면, 범죄 전에 체포해야 할까?", context: "영화 '마이너리티 리포트'의 핵심 질문. 자유의지 vs 결정론, 예방 vs 인권 사이의 딜레마.", debate: [
    { side: "pro", argument: "피해자를 보호해야 한다", evidence: "미국에서 재범 예측 AI(COMPAS)는 이미 사용 중. 연간 살인 피해자 수만 명을 예방할 수 있다면, 잠재 범죄자의 자유보다 피해자의 생명이 우선이라는 공리주의적 논거." },
    { side: "con", argument: "행하지 않은 범죄로 처벌할 수 없다", evidence: "칸트 윤리학: 인간은 수단이 아닌 목적으로 대우받아야 한다. 실제 COMPAS는 흑인 재범률을 45% 과대 예측한 인종 편향이 드러났습니다(ProPublica, 2016)." },
  ]},
  { type: "thought", id: 4, emoji: "🔄", question: "시간여행이 가능해도 과거를 바꿀 수 없다면, 여행할 가치가 있을까?", context: "관광 목적의 시간여행. 보기만 하고 개입할 수 없는 과거는 가상현실과 뭐가 다를까요?", debate: [
    { side: "pro", argument: "관찰 자체에 엄청난 가치가 있다", evidence: "역사학의 가장 큰 한계는 '기록의 부재'. 셰익스피어의 실제 공연, 피라미드 건설 과정, 예수의 실제 모습을 직접 볼 수 있다면 인류 지식의 혁명입니다." },
    { side: "con", argument: "VR로 충분하다", evidence: "변경 불가능한 관찰이라면 고해상도 시뮬레이션과 차이가 없다. 시간여행의 에너지 비용(이론적으로 목성 질량의 에너지)을 고려하면 극도로 비효율적." },
  ]},
  { type: "thought", id: 5, emoji: "🤖", question: "AI가 인간과 구별할 수 없는 예술을 만든다면, 그것은 '진짜' 예술일까?", context: "예술의 가치는 결과물에 있을까, 창작 과정의 인간적 경험에 있을까?", debate: [
    { side: "pro", argument: "결과물이 동일하면 예술이다", evidence: "뒤샹의 변기(샘, 1917)가 예술이 된 이후, 예술의 정의는 '의도'와 '맥락'으로 확장됨. AI 그림이 콜로라도 미술대회에서 1등한 사례(2022)." },
    { side: "con", argument: "인간의 고통과 경험이 없으면 예술이 아니다", evidence: "톨스토이: '예술은 감정의 전달이다.' AI에게 감정이 없으므로 전달할 것도 없다. 프리다 칼로의 자화상은 그녀의 고통 없이는 불가능했습니다." },
  ]},
  { type: "thought", id: 6, emoji: "🧪", question: "불로장생 약이 발명되면 사회는 어떻게 변할까?", context: "인구 폭발, 은퇴 불가, 세대 갈등 극대화... 죽음이 없는 세상은 유토피아일까 디스토피아일까?", debate: [
    { side: "pro", argument: "인류 최고의 발명이 될 것이다", evidence: "매년 전 세계 사망자 약 5,900만 명. 축적된 경험과 지식의 손실 방지. 장기 프로젝트(화성 테라포밍 등)가 가능해짐. 구글 캘리코(Calico)가 이미 노화 연구에 수십억 달러 투자 중." },
    { side: "con", argument: "사회 구조가 붕괴한다", evidence: "연금·상속·결혼 제도 전면 재설계 필요. 권력자가 영원히 권좌에 머무름. 지구 자원 한계. 버나드 윌리엄스: '영원한 삶은 지루함이라는 고통을 영원히 겪는 것'." },
  ]},
  { type: "thought", id: 7, emoji: "🧬", question: "태어나기 전에 자녀의 IQ, 외모, 성격을 선택할 수 있다면 그래야 할까?", context: "디자이너 베이비와 유전자 편집(CRISPR). 질병 예방과 우생학의 경계는 어디인가?", debate: [
    { side: "pro", argument: "유전 질환 근절이 가능하다", evidence: "CRISPR로 낫 모양 적혈구 빈혈증 치료 성공(2023). 다운증후군, 헌팅턴병 등 수천 개 유전 질환 예방 가능. 부모가 자녀의 건강을 위해 선택하는 것은 예방접종과 같은 맥락." },
    { side: "con", argument: "불평등의 유전자화", evidence: "부유한 가정만 '업그레이드된' 자녀. 영화 가타카의 현실화. 마이클 샌델: '완벽함의 추구는 겸손과 연대를 파괴한다.' 허젠쿠이의 유전자 편집 쌍둥이(2018)는 국제적 비난을 받았습니다." },
  ]},
  { type: "thought", id: 8, emoji: "🌍", question: "전 세계가 하나의 정부 아래 통합되면 더 좋아질까?", context: "전쟁 종식, 기후변화 대응에는 유리하지만, 문화적 다양성 상실과 권력 남용의 위험. 역사상 시도된 적은?", debate: [
    { side: "pro", argument: "지구적 문제에는 지구적 해결이 필요하다", evidence: "기후변화, 핵전쟁, 팬데믹은 국가 단위로 해결 불가. EU의 성공 사례: 27개국 통합 후 유럽 내 전쟁 제로. 칸트의 '영구 평화론'(1795)도 세계정부를 제안." },
    { side: "con", argument: "권력 집중은 필연적으로 부패한다", evidence: "액턴 경: '절대 권력은 절대적으로 부패한다.' 단일 정부가 독재화되면 도망칠 곳이 없음. 문화적 획일화로 인류 다양성 소멸. 유럽 식민지배가 '문명화'를 명분으로 삼은 선례." },
  ]},
  { type: "thought", id: 9, emoji: "📱", question: "소셜 미디어가 없던 시절이 정말 더 행복했을까?", context: "노스탤지어 편향일 수도 있습니다. 과거에도 신문, 라디오, TV가 같은 비판을 받았습니다. 매체가 문제일까, 인간 본성이 문제일까?", debate: [
    { side: "pro", argument: "SNS 이전이 실제로 더 행복했다", evidence: "미국 청소년 우울증: 2012년(스마트폰 보급) 이후 60% 급증. 진 트웬지 교수 연구: SNS 사용 시간과 불행감은 정비례. '비교'와 'FOMO'가 핵심 메커니즘." },
    { side: "con", argument: "노스탤지어일 뿐이다", evidence: "소크라테스도 '글쓰기가 기억력을 망친다'고 걱정함. 1950년대 TV, 1990년대 비디오게임도 같은 비판. SNS 덕분 아랍의 봄, #MeToo 등 사회 변혁 가능. 외로운 사람들의 연결 통로 역할." },
  ]},
  { type: "thought", id: 10, emoji: "💰", question: "모든 사람에게 기본소득을 주면 아무도 일하지 않을까?", context: "핀란드, 캐나다 등의 기본소득 실험 결과는 의외였습니다. 대부분의 사람들은 계속 일했고, 정신 건강과 창업률이 개선되었습니다.", debate: [
    { side: "pro", argument: "일을 멈추지 않는다, 더 나은 일을 한다", evidence: "핀란드 실험(2017-2018): 수급자의 취업률은 대조군과 동일. 캐나다 민턴(1970s): 입원률 8.5% 감소, 고교 졸업률 상승. 케냐 GiveDirectly: 창업률 증가." },
    { side: "con", argument: "재원 마련이 비현실적이다", evidence: "한국 전 국민 월 50만 원 시 연간 310조 원 필요(GDP의 15%). 인플레이션 우려. 스위스 국민투표(2016)에서 77%가 반대. 타겟팅 복지가 더 효율적이라는 반론." },
  ]},
  { type: "thought", id: 11, emoji: "🔮", question: "자신의 죽는 날짜를 정확히 알 수 있다면, 알고 싶을까?", context: "남은 시간을 효율적으로 쓸 수 있지만, 매 순간 카운트다운의 압박. 스토아 철학의 'memento mori'와 어떻게 다를까?", debate: [
    { side: "pro", argument: "알면 더 의미있게 산다", evidence: "말기 환자 연구: 시한부 선고 후 '가장 충실한 삶'을 살았다는 응답 다수. 스티브 잡스: '죽음을 기억하는 것이 최고의 도구'. 버킷리스트 완수, 관계 정리, 유산 준비 가능." },
    { side: "con", argument: "불안이 삶을 파괴한다", evidence: "심리학 연구: '불확실한 위협'보다 '확실한 위협'이 더 큰 불안을 유발. 헌팅턴병 유전자 검사 가능자의 85%가 검사를 거부. 지식이 행복과 반비례하는 경우." },
  ]},
  { type: "thought", id: 12, emoji: "🎮", question: "우리가 시뮬레이션 속에 살고 있다면, 그것이 중요할까?", context: "닉 보스트롬의 시뮬레이션 가설. 일론 머스크도 '기저 현실에 살 확률은 수십억 분의 1'이라 말했습니다. 만약 사실이라도 우리의 경험은 여전히 '진짜'인가?", debate: [
    { side: "pro", argument: "중요하지 않다, 경험이 곧 현실이다", evidence: "로버트 노직의 '경험 기계' 사고실험 반전: 이미 기계 안에 있다면 나가는 것이 의미가 있을까? 양자역학의 관측자 효과: 관측이 현실을 만든다면, 시뮬레이션과 구분 불가." },
    { side: "con", argument: "진실은 그 자체로 중요하다", evidence: "플라톤의 동굴 비유: 그림자만 보며 사는 것은 '좋은 삶'이 아니다. 시뮬레이션이면 '운영자'가 있다는 의미 → 종교적·윤리적 함의. 매트릭스의 네오는 빨간 약을 선택했습니다." },
  ]},
];

export const darkHumors: DarkHumorItem[] = [
  { type: "darkhumor", id: 1, emoji: "💀", setup: "나는 시간 관리를 잘한다.", punchline: "마감 3시간 전에 시작해서 3시간 만에 끝내니까.", funFact: "파킨슨의 법칙: 일은 주어진 시간만큼 늘어난다. 마감이 짧으면 오히려 효율이 올라갑니다." },
  { type: "darkhumor", id: 2, emoji: "⚰️", setup: "의사가 말했다. '좋은 소식과 나쁜 소식이 있습니다.'", punchline: "'나쁜 소식은 왼쪽 다리를 절단해야 합니다. 좋은 소식은 옆 침대 환자가 당신 슬리퍼를 사고 싶대요.'", funFact: "의학에서 '병상 유머(gallows humor)'는 의료진의 번아웃을 줄이는 데 효과적이라는 연구가 있습니다." },
  { type: "darkhumor", id: 3, emoji: "🪦", setup: "낙관주의자: '이보다 더 나빠질 수는 없어!'", punchline: "비관주의자: '아니, 더 나빠질 수 있어.'", funFact: "심리학에서 '방어적 비관주의(Defensive Pessimism)'는 최악을 대비함으로써 오히려 성과를 높이는 전략입니다." },
  { type: "darkhumor", id: 4, emoji: "🎭", setup: "인생은 짧다.", punchline: "그래서 나는 모든 것을 빠르게 한다. 빠르게 포기하고, 빠르게 후회한다.", funFact: "후회를 연구한 심리학자 대니얼 카너먼에 따르면, 사람들은 '한 것'보다 '하지 않은 것'을 더 후회합니다." },
  { type: "darkhumor", id: 5, emoji: "🔥", setup: "나의 장점은 항상 긍정적이라는 것이다.", punchline: "코로나 검사 결과도 긍정적(양성)이었다.", funFact: "영어로 'positive'가 검사 양성과 긍정 모두를 의미하는 건 라틴어 positivus(확실한)에서 유래했기 때문입니다." },
  { type: "darkhumor", id: 6, emoji: "💸", setup: "돈이 행복을 살 수 없다고?", punchline: "가난이 행복을 준 적은 더더욱 없는데.", funFact: "프린스턴 연구에 따르면 연소득 약 $75,000(약 1억원)까지는 소득과 행복이 비례하지만, 그 이상에서는 효과가 줄어듭니다." },
  { type: "darkhumor", id: 7, emoji: "🤡", setup: "친구가 물었다. '인생에서 가장 중요한 게 뭐야?'", punchline: "나: '경험.' 친구: '무슨 경험?' 나: '실패 경험. 풍부하거든.'", funFact: "실패 이력서(CV of Failures)를 공개한 프린스턴 교수의 글이 바이럴되었습니다. 그의 실패는 성공보다 10배 많았습니다." },
  { type: "darkhumor", id: 8, emoji: "☠️", setup: "운동의 장점: 건강해진다, 기분이 좋아진다, 오래 산다.", punchline: "운동의 단점: 운동을 해야 한다.", funFact: "하루 11분의 빠른 걷기만으로도 조기 사망 위험이 23% 감소한다는 연구(British Journal of Sports Medicine)가 있습니다." },
  { type: "darkhumor", id: 9, emoji: "🫠", setup: "나는 멀티태스킹의 달인이다.", punchline: "동시에 아무것도 하지 않으면서 모든 것을 걱정할 수 있다.", funFact: "멀티태스킹은 실제로 불가능합니다. 뇌는 태스크 스위칭을 할 뿐이며, 이로 인해 생산성이 40%까지 떨어집니다." },
  { type: "darkhumor", id: 10, emoji: "💤", setup: "수면 전문가: '매일 8시간은 자야 합니다.'", punchline: "나: '네, 근무시간 8시간 중에서요?'", funFact: "한국인의 평균 수면시간은 OECD 최하위인 7시간 22분입니다. 일본(7시간 22분)과 공동 꼴찌입니다." },
  { type: "darkhumor", id: 11, emoji: "📱", setup: "스크린타임 알림: '오늘 핸드폰 사용 시간 8시간'", punchline: "나: '겨우? 아직 점심도 안 먹었는데.'", funFact: "전 세계 평균 스크린타임은 하루 6시간 58분입니다. 일생으로 환산하면 약 17년을 화면을 보며 보냅니다." },
  { type: "darkhumor", id: 12, emoji: "🧠", setup: "IQ 테스트를 봤다.", punchline: "결과가 나왔는데 체온인 줄 알았다.", funFact: "IQ 점수는 '플린 효과'에 의해 10년마다 약 3점씩 상승해왔습니다. 하지만 1990년대 이후 일부 국가에서 하락세가 관측되고 있습니다." },
];

export const mysticals: MysticalItem[] = [
  // 점성술
  { type: "mystical", id: 1, emoji: "♈", system: "점성술", title: "양자리(3/21~4/19)의 비밀", content: "양자리는 황도 12궁의 첫 번째 별자리로, '시작'의 에너지를 상징합니다. 고대 바빌로니아에서는 양자리에 태양이 들어가는 시점(춘분)을 새해 첫날로 삼았습니다.", insight: "점성술과 관계없이, 출생 계절이 성격에 영향을 준다는 연구가 실제로 있습니다. 봄 출생자는 일조량 차이로 세로토닌 수치가 다를 수 있습니다." },
  { type: "mystical", id: 2, emoji: "♏", system: "점성술", title: "전갈자리는 왜 '가장 강렬한' 별자리인가", content: "전갈자리의 수호성은 명왕성(변환)과 화성(전쟁)입니다. 고대에는 독수리, 뱀, 불사조와도 연결되어 '죽음과 재탄생'의 상징이었습니다.", insight: "점성술의 별자리 구분은 약 2,000년 전 기준입니다. 세차운동으로 현재 실제 별자리 위치와 약 한 달 차이가 납니다." },
  { type: "mystical", id: 3, emoji: "🌙", system: "점성술", title: "달의 위상이 인간 행동에 영향을 줄까?", content: "보름달 밤에 범죄율이 높아진다는 '달 효과(Lunar Effect)'는 오래된 믿음입니다. 경찰과 응급실 직원들 사이에서 널리 퍼져 있죠.", insight: "대규모 메타분석에서 달의 위상과 범죄·사고·출산율 사이에 통계적 상관관계는 발견되지 않았습니다. 확증 편향의 대표적 사례입니다." },
  { type: "mystical", id: 4, emoji: "⬆️", system: "점성술", title: "상승궁(어센던트)이란?", content: "태어난 순간 동쪽 지평선에 떠오르고 있던 별자리가 상승궁입니다. 점성술에서 태양궁이 '본질'이라면 상승궁은 '외부에 보여주는 페르소나'라고 합니다.", insight: "같은 날 태어나도 시간대에 따라 상승궁이 달라집니다. 쌍둥이도 몇 분 차이로 다른 상승궁을 가질 수 있어, 점성술에서 성격 차이를 설명하는 데 사용됩니다." },

  // 주역(I Ching)
  { type: "mystical", id: 5, emoji: "☰", system: "주역", title: "주역의 64괘는 이진법의 원조?", content: "주역의 64괘는 음(--)과 양(—)의 6단 조합으로, 2⁶ = 64가지 패턴을 만듭니다. 라이프니츠가 이진법을 발명할 때 주역에서 영감을 받았다고 직접 밝혔습니다.", insight: "주역은 약 3,000년 전 문자이지만, 현대 컴퓨터의 기반인 이진법과 구조적으로 동일합니다. 0과 1 = 음과 양." },
  { type: "mystical", id: 6, emoji: "☯️", system: "주역", title: "음양의 실제 의미", content: "음양은 선악이 아닌 '상호 보완적 힘'입니다. 양(陽)은 원래 '산의 햇빛 비치는 면', 음(陰)은 '그늘진 면'이었습니다. 하나 없이 다른 하나는 존재할 수 없습니다.", insight: "현대 물리학의 입자-반입자, 파동-입자 이중성, 양자 중첩 등이 음양 개념과 유사하다고 물리학자 닐스 보어도 언급했습니다." },
  { type: "mystical", id: 7, emoji: "🎋", system: "주역", title: "변화의 책: 왜 점술서가 철학서가 되었나", content: "주역(易經)의 '易'은 '변화'를 뜻합니다. 원래 거북 등껍질의 금으로 점을 치던 것에서 시작했지만, 공자가 철학적 주석을 달면서 동양 사상의 근본 경전이 되었습니다.", insight: "공자는 '가죽끈이 세 번 끊어질 정도로' 주역을 읽었다고 합니다(韋編三絶). 50세 이후 주역 연구에 몰두했습니다." },

  // 타로
  { type: "mystical", id: 8, emoji: "🃏", system: "타로", title: "타로카드의 '죽음' 카드는 나쁜 카드가 아니다", content: "13번 메이저 아르카나 '죽음(Death)'은 실제 죽음이 아닌 '변환, 끝과 새로운 시작'을 상징합니다. 타로에서 가장 오해받는 카드이며, 오히려 긍정적 변화를 나타내는 경우가 많습니다.", insight: "타로의 기원은 15세기 이탈리아 카드놀이입니다. 점술 도구로 사용되기 시작한 것은 18세기 프랑스에서부터입니다." },
  { type: "mystical", id: 9, emoji: "🌟", system: "타로", title: "'바보(The Fool)'는 타로의 주인공이다", content: "메이저 아르카나 0번 '바보'는 모든 타로의 시작점입니다. 절벽 끝에서 한 발을 내딛는 모습은 '무지의 용기'와 '새로운 여정의 시작'을 뜻합니다. 바보의 여정(Fool's Journey)은 0번부터 21번까지의 성장 서사입니다.", insight: "심리학자 칼 융은 타로의 원형(archetype)을 집단 무의식의 상징으로 해석했습니다. 그의 제자들은 타로를 심리 상담 도구로 사용하기도 했습니다." },

  // 수비학(Numerology)
  { type: "mystical", id: 10, emoji: "🔢", system: "수비학", title: "왜 7은 '행운의 숫자'인가", content: "거의 모든 문화에서 7은 특별합니다. 7개의 대륙, 7개의 바다, 무지개 7색, 음계 7음, 일주일 7일. 고대인들이 맨눈으로 볼 수 있는 천체도 7개(해, 달, 수금화목토)였습니다.", insight: "심리학자 조지 밀러의 '마법의 숫자 7±2': 인간의 단기 기억 용량은 약 7개 항목입니다. 7이 특별하게 느껴지는 것은 뇌의 정보 처리 한계와 관련이 있을 수 있습니다." },
  { type: "mystical", id: 11, emoji: "🔢", system: "수비학", title: "피타고라스는 수비학의 아버지였다", content: "피타고라스는 수학자이자 신비주의자였습니다. '만물은 수(數)다'라고 선언한 그는 각 숫자에 성격과 의미를 부여했습니다. 1=독립, 2=균형, 3=창조... 이것이 서양 수비학의 시작입니다.", insight: "피타고라스 학파는 무리수(√2)의 존재를 발견한 히파소스를 익사시켰다는 전설이 있습니다. 완벽한 수의 체계가 무너지는 것을 참을 수 없었기 때문이죠." },

  // 풍수
  { type: "mystical", id: 12, emoji: "🧭", system: "풍수", title: "풍수지리의 과학적 근거", content: "풍수(風水)는 '바람과 물'로, 건물의 방향과 위치를 자연환경에 맞추는 전통 지식입니다. 남향집 선호는 일조량 확보, 배산임수는 자연재해 방어에 실제로 유리합니다.", insight: "현대 건축학에서도 자연 채광, 통풍, 지형을 고려한 설계는 거주자의 건강과 에너지 효율에 영향을 준다는 연구가 있습니다. 풍수의 일부 원칙은 환경심리학과 일맥상통합니다." },
  { type: "mystical", id: 13, emoji: "🏠", system: "풍수", title: "왜 화장실 뚜껑을 닫으라고 할까?", content: "풍수에서 화장실은 '기(氣)가 빠져나가는 곳'으로, 뚜껑을 열어두면 재물운이 빠진다고 합니다. 특히 화장실 문이 현관이나 부엌을 향하면 좋지 않다고 봅니다.", insight: "풍수와 관계없이, 변기 물을 내릴 때 뚜껑을 닫지 않으면 세균이 최대 1.8m까지 비산한다는 연구(American Journal of Infection Control)가 있습니다. 뚜껑 닫기는 위생적으로도 맞습니다." },

  // 사주/명리학
  { type: "mystical", id: 14, emoji: "📅", system: "명리학", title: "사주팔자의 구조: 왜 '8글자'인가", content: "사주(四柱)는 태어난 연·월·일·시의 네 기둥이고, 각 기둥에 천간(天干)과 지지(地支) 2글자씩, 총 8글자(팔자)입니다. 천간 10개 × 지지 12개 = 60갑자의 조합으로 운명을 해석합니다.", insight: "60갑자 주기는 약 60년입니다. 한국에서 60세 생일을 '환갑(還甲)'이라 부르는 이유가 바로 태어난 해의 간지가 다시 돌아오기 때문입니다." },
  { type: "mystical", id: 15, emoji: "🐉", system: "명리학", title: "12지신: 왜 하필 그 12마리 동물인가?", content: "12지지(子丑寅卯...)에 동물을 대응시킨 것은 한나라 시대(기원전 206~220)부터입니다. 쥐가 첫 번째인 이유에 대해, 쥐가 소의 등에 올라타 먼저 도착했다는 설화가 유명합니다.", insight: "12지신의 동물은 문화마다 다릅니다. 베트남에서는 토끼 대신 고양이, 일본에서는 돼지 대신 멧돼지를 사용합니다." },
];

export const games: GameItem[] = [
  { type: "game", id: 1, emoji: "⚡", gameType: "sequential", title: "순서대로 빠르게 누르기", description: "1→N 순서대로 최대한 빨리 탭!" },
  { type: "game", id: 2, emoji: "🎯", gameType: "reaction", title: "반응속도 테스트", description: "초록색으로 바뀌면 최대한 빨리 탭!" },
  { type: "game", id: 3, emoji: "🧠", gameType: "simon", title: "패턴 기억하기", description: "깜빡이는 순서를 기억하고 따라하세요!" },
  { type: "game", id: 4, emoji: "🌈", gameType: "stroop", title: "스트룹 테스트", description: "글씨의 색깔을 고르세요!" },
];

export const allMixedContent: MixedContent[] = [
  ...quizzes,
  ...quotes,
  ...realOrFakes,
  ...vocabs,
  ...thoughts,
  ...darkHumors,
  ...mysticals,
  ...games,
  ...allMinorContent,
  ...deductions,
  ...paintingQuizzes,
  ...novelQuizzes,
  ...hieroglyphLessons,
  ...hieroglyphQuizzes,
];
