export interface HieroglyphLearnItem {
  type: "hieroglyph";
  id: number;
  mode: "learn"; // teach hieroglyphs
  emoji: string;
  title: string;
  glyphs: { symbol: string; sound: string; meaning: string }[];
  funFact: string;
}

export interface HieroglyphQuizItem {
  type: "hieroglyphQuiz";
  id: number;
  mode: "quiz";
  emoji: string;
  /** hieroglyph symbols to decode */
  hieroglyphs: string;
  hint: string;
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
  /** breakdown of each glyph */
  breakdown: { symbol: string; value: string }[];
}

// Unicode Egyptian Hieroglyphs (U+13000–U+1342F) + some well-known ones
// Using emoji/symbol representations for broad device support

export const hieroglyphLessons: HieroglyphLearnItem[] = [
  {
    type: "hieroglyph", id: 1, mode: "learn", emoji: "𓂀",
    title: "이집트 알파벳 기초: 새와 동물",
    glyphs: [
      { symbol: "𓅃", sound: "A (아)", meaning: "독수리 — 숨을 쉬는 소리" },
      { symbol: "𓅱", sound: "W/U (우)", meaning: "메추라기 병아리" },
      { symbol: "𓃀", sound: "B (브)", meaning: "다리 — 발의 'ㅂ' 소리" },
      { symbol: "𓇋", sound: "I/Y (이)", meaning: "갈대 — 습지의 식물" },
    ],
    funFact: "이집트 상형문자는 약 700개의 기호가 있지만, 알파벳처럼 쓰이는 '1음절 기호'는 약 24개뿐입니다. 나머지는 2-3음절이거나 뜻을 나타내는 '결정사(determinative)'입니다."
  },
  {
    type: "hieroglyph", id: 2, mode: "learn", emoji: "𓊝",
    title: "이집트 알파벳: 몸의 부위들",
    glyphs: [
      { symbol: "𓂋", sound: "R (르)", meaning: "입 — 'ㄹ' 소리" },
      { symbol: "𓂝", sound: "ˤ (아인)", meaning: "팔 — 목 깊은 곳의 소리" },
      { symbol: "𓄿", sound: "3 (알레프)", meaning: "독수리 — 성문 파열음" },
      { symbol: "𓂧", sound: "D (드)", meaning: "손 — 'ㄷ' 소리" },
    ],
    funFact: "상형문자에는 모음이 표기되지 않습니다! 'Cleopatra'는 자음만 쓰면 'KLPTR'가 됩니다. 고대 이집트어의 실제 발음은 영원히 미스터리입니다."
  },
  {
    type: "hieroglyph", id: 3, mode: "learn", emoji: "𓋹",
    title: "유명한 상형문자 기호들",
    glyphs: [
      { symbol: "𓋹", sound: "ankh", meaning: "앙크 — '생명'의 상징, 십자가의 원형이라는 설" },
      { symbol: "𓂀", sound: "wedjat", meaning: "호루스의 눈 — 보호와 치유, 분수의 기원" },
      { symbol: "𓆣", sound: "kheper", meaning: "스카라베(쇠똥구리) — '존재하다', 재생의 상징" },
      { symbol: "𓇳", sound: "Ra", meaning: "태양 — 태양신 라, 원 안에 점" },
    ],
    funFact: "호루스의 눈(𓂀)의 각 조각은 분수를 나타냅니다: 1/2, 1/4, 1/8, 1/16, 1/32, 1/64. 합하면 63/64로, 나머지 1/64는 '마법이 채운다'고 믿었습니다."
  },
  {
    type: "hieroglyph", id: 4, mode: "learn", emoji: "𓊖",
    title: "숫자를 상형문자로 쓰기",
    glyphs: [
      { symbol: "𓏺", sound: "1", meaning: "막대기 하나 = 1" },
      { symbol: "𓎆", sound: "10", meaning: "발꿈치 뼈 모양 = 10" },
      { symbol: "𓍢", sound: "100", meaning: "밧줄 고리 = 100" },
      { symbol: "𓆼", sound: "1,000", meaning: "연꽃 = 1,000" },
    ],
    funFact: "이집트인은 100만까지 표현할 수 있었습니다! 1,000,000은 두 팔을 들어올린 신 '헤흐(𓁨)' 기호로, '무한'을 의미하기도 했습니다. 피라미드 건설 인력·자재 계산에 사용."
  },
  {
    type: "hieroglyph", id: 5, mode: "learn", emoji: "👑",
    title: "파라오의 이름은 이렇게 쓴다",
    glyphs: [
      { symbol: "𓇓", sound: "nesu-bit", meaning: "'상하 이집트의 왕' — 파라오 칭호" },
      { symbol: "𓉐", sound: "per-aa", meaning: "'큰 집' = 파라오(Pharaoh)의 어원" },
      { symbol: "𓊹", sound: "netjer", meaning: "'신' — 깃발 모양" },
      { symbol: "𓎟", sound: "neb", meaning: "'주인/모든 것' — 바구니 모양" },
    ],
    funFact: "파라오의 이름은 '카르투슈(cartouche)'라는 타원형 테두리 안에 썼습니다. 이 테두리는 '밧줄'을 의미하며 '영원한 보호'를 상징합니다. 나폴레옹의 학자들이 로제타석 해독의 열쇠로 사용했습니다."
  },
];

export const hieroglyphQuizzes: HieroglyphQuizItem[] = [
  {
    type: "hieroglyphQuiz", id: 1, mode: "quiz", emoji: "𓂀",
    hieroglyphs: "𓇳 𓂋 𓂝",
    hint: "태양 + 입 + 팔",
    question: "이 상형문자 조합이 나타내는 이집트의 신은?",
    options: ["오시리스", "라(Ra)", "아누비스", "호루스"],
    answerIndex: 1,
    explanation: "𓇳(태양=Ra) + 𓂋(입=R) + 𓂝(팔=ˤ). 태양신 '라'를 나타냅니다. 이집트 최고신으로 매일 하늘을 가로질러 항해한다고 믿었습니다.",
    breakdown: [
      { symbol: "𓇳", value: "태양 = Ra" },
      { symbol: "𓂋", value: "입 = R (보강)" },
      { symbol: "𓂝", value: "팔 = 결정사(신)" },
    ]
  },
  {
    type: "hieroglyphQuiz", id: 2, mode: "quiz", emoji: "🐍",
    hieroglyphs: "𓆣 𓅃 𓂋",
    hint: "쇠똥구리 + 독수리 + 입",
    question: "쇠똥구리(𓆣)가 들어간 이 단어의 뜻은?",
    options: ["죽음", "탄생/존재하다", "전쟁", "음식"],
    answerIndex: 1,
    explanation: "𓆣(스카라베)는 'kheper' = '존재하다, 되다'. 쇠똥구리가 똥을 굴리는 모습이 태양이 하늘을 구르는 것과 닮아 '재생'과 '탄생'의 상징이 되었습니다.",
    breakdown: [
      { symbol: "𓆣", value: "스카라베 = kheper(존재하다)" },
      { symbol: "𓅃", value: "독수리 = A" },
      { symbol: "𓂋", value: "입 = R (음가 보강)" },
    ]
  },
  {
    type: "hieroglyphQuiz", id: 3, mode: "quiz", emoji: "💧",
    hieroglyphs: "𓈖 𓇋 𓂋 𓏺",
    hint: "물결 + 갈대 + 입 + 1",
    question: "물결(𓈖) 기호는 'N' 소리입니다. 이 조합은 무엇을 의미할까요?",
    options: ["나일강", "비", "호수", "바다"],
    answerIndex: 0,
    explanation: "𓈖(N) + 𓇋(I) + 𓂋(R) = NIR, 나일강의 고대 이집트 이름에 가까운 발음입니다. 이집트인들은 나일을 'Iteru(강)'이라 불렀고, '나일'은 그리스어에서 온 이름입니다.",
    breakdown: [
      { symbol: "𓈖", value: "물결 = N" },
      { symbol: "𓇋", value: "갈대 = I" },
      { symbol: "𓂋", value: "입 = R" },
      { symbol: "𓏺", value: "1 = 결정사" },
    ]
  },
  {
    type: "hieroglyphQuiz", id: 4, mode: "quiz", emoji: "🏛️",
    hieroglyphs: "𓉐 𓂋 𓂝 𓇳",
    hint: "집 + 입 + 팔 + 태양",
    question: "'큰 집(𓉐)'으로 시작하는 이 단어는 우리가 잘 아는 어떤 칭호?",
    options: ["피라미드", "파라오", "미라", "스핑크스"],
    answerIndex: 1,
    explanation: "𓉐(per = 집) + 𓂝(aa = 큰) = Per-aa = '큰 집'. 이것이 영어 'Pharaoh(파라오)'의 어원입니다! 원래 왕궁을 가리키는 말이 왕 자체를 가리키게 된 것.",
    breakdown: [
      { symbol: "𓉐", value: "집 = per" },
      { symbol: "𓂋", value: "입 = R (음가)" },
      { symbol: "𓂝", value: "팔 = aa(큰)" },
      { symbol: "𓇳", value: "태양 = 결정사(왕권)" },
    ]
  },
  {
    type: "hieroglyphQuiz", id: 5, mode: "quiz", emoji: "🐱",
    hieroglyphs: "𓅓 𓇋 𓅱",
    hint: "올빼미 + 갈대 + 메추라기",
    question: "올빼미(𓅓)는 'M' 소리입니다. M + I + W = ?",
    options: ["고양이(미우)", "올빼미", "쥐", "사자"],
    answerIndex: 0,
    explanation: "M(𓅓) + I(𓇋) + W(𓅱) = MIW = '미우', 고양이! 이집트어로 고양이는 실제 울음소리를 본떠 지었습니다. 고양이는 바스테트 여신의 화신으로 신성하게 여겨졌습니다.",
    breakdown: [
      { symbol: "𓅓", value: "올빼미 = M" },
      { symbol: "𓇋", value: "갈대 = I" },
      { symbol: "𓅱", value: "메추라기 = W" },
    ]
  },
  {
    type: "hieroglyphQuiz", id: 6, mode: "quiz", emoji: "𓋹",
    hieroglyphs: "𓋹 𓈖 𓂧",
    hint: "앙크 + 물결 + 손",
    question: "생명의 상징 앙크(𓋹)로 시작하는 이 조합의 뜻은?",
    options: ["죽음", "영원한 생명", "거울", "선물"],
    answerIndex: 1,
    explanation: "𓋹(ankh=생명) + 𓈖(N) + 𓂧(D) = ANKHND, '영원히 살다'의 의미. 앙크는 이집트에서 가장 강력한 부적으로, 신들이 파라오의 코에 앙크를 대어 '생명의 숨결'을 불어넣는 벽화가 많습니다.",
    breakdown: [
      { symbol: "𓋹", value: "앙크 = ankh(생명)" },
      { symbol: "𓈖", value: "물결 = N" },
      { symbol: "𓂧", value: "손 = D (영원)" },
    ]
  },
  {
    type: "hieroglyphQuiz", id: 7, mode: "quiz", emoji: "📐",
    hieroglyphs: "𓍢 𓎆 𓎆 𓏺 𓏺 𓏺",
    hint: "숫자 기호들의 조합입니다",
    question: "이 숫자 상형문자의 합은?",
    options: ["23", "123", "213", "321"],
    answerIndex: 1,
    explanation: "𓍢(100) + 𓎆𓎆(10×2=20) + 𓏺𓏺𓏺(1×3=3) = 123. 이집트 숫자는 10진법이었고, 각 자릿수를 해당 기호의 반복으로 표현했습니다.",
    breakdown: [
      { symbol: "𓍢", value: "밧줄 = 100" },
      { symbol: "𓎆𓎆", value: "발꿈치 ×2 = 20" },
      { symbol: "𓏺𓏺𓏺", value: "막대 ×3 = 3" },
    ]
  },
  {
    type: "hieroglyphQuiz", id: 8, mode: "quiz", emoji: "☀️",
    hieroglyphs: "𓇋 𓏏 𓈖",
    hint: "갈대 + 빵 + 물결",
    question: "갈대(I) + 빵(T) + 물결(N) = ITN. 이것은 아크나텐이 숭배한?",
    options: ["달", "아텐(태양 원반)", "별", "불"],
    answerIndex: 1,
    explanation: "ITN = 아텐(Aten), 태양의 원반. 파라오 아크나텐은 모든 신을 폐지하고 아텐만 숭배하는 인류 최초의 일신교를 시도했습니다. 그의 아들이 투탕카멘(투탕카'아텐'에서 개명).",
    breakdown: [
      { symbol: "𓇋", value: "갈대 = I" },
      { symbol: "𓏏", value: "빵 = T" },
      { symbol: "𓈖", value: "물결 = N" },
    ]
  },
];
