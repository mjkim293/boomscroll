export interface PaintingQuizItem {
  type: "painting";
  id: number;
  emoji: string;
  imageDescription: string; // vivid text description of the painting
  painter: string;
  title: string;
  year: string;
  quizType: "title" | "painter" | "era" | "detail" | "story";
  question: string;
  options: string[];
  answerIndex: number;
  funFact: string;
}

export interface NovelQuizItem {
  type: "novel";
  id: number;
  emoji: string;
  quizType: "firstLine" | "character" | "plot" | "author" | "trivia";
  question: string;
  hint?: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

// ========== 명화 퀴즈 ==========
export const paintingQuizzes: PaintingQuizItem[] = [
  {
    type: "painting", id: 1, emoji: "🖼️",
    imageDescription: "왼쪽을 바라보는 여성의 반신상. 갈색 배경, 신비로운 미소, 양손을 포개고 있음. 눈썹이 없고, 멀리 구불구불한 길과 다리가 보이는 풍경.",
    painter: "레오나르도 다 빈치", title: "모나리자", year: "1503-1519",
    quizType: "detail",
    question: "모나리자에서 '없는' 것은?",
    options: ["속눈썹", "눈썹", "귀걸이", "목걸이"],
    answerIndex: 1,
    funFact: "모나리자에는 눈썹이 없습니다. 당시 피렌체 유행이었다는 설과, 수백 년간 세척으로 지워졌다는 설이 있습니다. 2007년 초고해상도 스캔에서 원래 눈썹 흔적이 발견되었습니다."
  },
  {
    type: "painting", id: 2, emoji: "🌊",
    imageDescription: "거대한 파도가 작은 배들을 집어삼키려 합니다. 파도의 끝은 손가락처럼 갈라지고, 멀리 눈 덮인 산이 보입니다.",
    painter: "가쓰시카 호쿠사이", title: "가나가와 해변의 높은 파도 아래 (신주쿠 36경)", year: "1831",
    quizType: "painter",
    question: "이 유명한 파도 그림의 작가는 70세가 넘어 그렸습니다. 누구일까요?",
    options: ["우타가와 히로시게", "가쓰시카 호쿠사이", "기타가와 우타마로", "도쿠가와 이에야스"],
    answerIndex: 1,
    funFact: "호쿠사이는 72세에 이 작품을 만들었고, '100세까지 살면 신의 경지에 이를 것'이라 했습니다. 이 판화는 약 5,000장 이상 찍혔고, 드뷔시의 '바다' 표지에도 사용되었습니다."
  },
  {
    type: "painting", id: 3, emoji: "⭐",
    imageDescription: "밤하늘에 거대한 소용돌이치는 별들과 달. 아래에는 작은 마을과 교회 첨탑. 왼쪽에 불꽃 같은 사이프러스 나무.",
    painter: "빈센트 반 고흐", title: "별이 빛나는 밤", year: "1889",
    quizType: "story",
    question: "반 고흐가 이 그림을 그린 장소는?",
    options: ["파리의 자택", "아를의 노란 집", "생레미 정신병원", "오베르의 여관"],
    answerIndex: 2,
    funFact: "반 고흐는 자해 후 생레미 정신병원에 자진 입원해 이 그림을 그렸습니다. 창문에서 본 풍경에 상상을 더한 것이며, 본인은 이 그림을 실패작이라 생각했습니다."
  },
  {
    type: "painting", id: 4, emoji: "😱",
    imageDescription: "다리 위에서 두 손으로 얼굴을 감싸고 비명을 지르는 인물. 배경은 붉은 하늘과 파란 호수, 물결치는 듯한 풍경.",
    painter: "에드바르 뭉크", title: "절규", year: "1893",
    quizType: "title",
    question: "이 그림의 원래 제목은 '비명(Skrik)'입니다. 뭉크가 말한 이 그림의 영감은?",
    options: ["악몽에서", "자연의 비명을 들었다", "전쟁의 공포에서", "연인과의 이별에서"],
    answerIndex: 1,
    funFact: "뭉크는 일기에 '자연을 관통하는 끝없는 비명을 느꼈다'고 적었습니다. 2012년 경매에서 약 1억 2천만 달러에 낙찰되어 당시 최고가를 기록했습니다."
  },
  {
    type: "painting", id: 5, emoji: "🕐",
    imageDescription: "황량한 해변 풍경에 흐물흐물 녹아내리는 시계 3개. 하나는 나뭇가지에, 하나는 테이블 가장자리에, 하나는 이상한 생물 위에.",
    painter: "살바도르 달리", title: "기억의 지속", year: "1931",
    quizType: "detail",
    question: "달리가 '녹아내리는 시계'의 영감을 받은 것은?",
    options: ["꿈에서", "녹는 카망베르 치즈에서", "시계공의 작업실에서", "아인슈타인의 상대성이론에서"],
    answerIndex: 1,
    funFact: "달리는 저녁 식사 후 녹아가는 카망베르 치즈를 보고 영감을 받았다고 합니다. 이 작품은 가로 24cm의 작은 그림이지만 초현실주의를 대표하는 아이콘이 되었습니다."
  },
  {
    type: "painting", id: 6, emoji: "💧",
    imageDescription: "수련이 떠 있는 연못. 수면에 비친 하늘과 버드나무. 경계가 모호하고 빛이 물 위에서 춤추는 듯한 인상파 화풍.",
    painter: "클로드 모네", title: "수련", year: "1906",
    quizType: "era",
    question: "모네의 '수련' 연작은 총 몇 점일까요?",
    options: ["약 50점", "약 100점", "약 250점", "약 500점"],
    answerIndex: 2,
    funFact: "모네는 생애 마지막 30년간 약 250점의 수련 그림을 그렸습니다. 말년에 백내장으로 시력을 잃어가면서도 그렸으며, 수술 후 자외선이 보이게 되어 파란빛이 강해졌습니다."
  },
  {
    type: "painting", id: 7, emoji: "👂",
    imageDescription: "파란 배경에 자화상. 머리에 붕대를 감고 파이프를 물고 있는 남자. 빨간 머리와 수염, 초록색 코트.",
    painter: "빈센트 반 고흐", title: "귀를 자른 자화상", year: "1889",
    quizType: "detail",
    question: "반 고흐가 자른 귀를 누구에게 보냈을까요?",
    options: ["동생 테오에게", "화가 고갱에게", "한 매춘부에게", "아무에게도 보내지 않았다"],
    answerIndex: 2,
    funFact: "고갱과의 격렬한 다툼 후 귀를 자른 반 고흐는 그것을 '라셸'이라는 여성에게 보냈습니다. 2016년 연구에 따르면 귀 전체가 아닌 일부만 잘랐다는 것이 정설입니다."
  },
  {
    type: "painting", id: 8, emoji: "👩‍🎨",
    imageDescription: "양쪽 눈썹이 하나로 이어진 여성의 정면 자화상. 머리에 꽃을 꽂고, 목에 가시 목걸이, 어깨에 원숭이와 고양이.",
    painter: "프리다 칼로", title: "가시 목걸이와 벌새가 있는 자화상", year: "1940",
    quizType: "painter",
    question: "일자 눈썹, 가시 목걸이, 원숭이와 함께한 이 자화상의 화가는?",
    options: ["조지아 오키프", "프리다 칼로", "타마라 드 렘피카", "메리 카사트"],
    answerIndex: 1,
    funFact: "프리다 칼로는 총 143점의 그림 중 55점이 자화상입니다. '내가 나를 그리는 이유는, 대부분의 시간을 혼자 보내기 때문이고, 내가 가장 잘 아는 주제이기 때문'이라고 말했습니다."
  },
  {
    type: "painting", id: 9, emoji: "🎭",
    imageDescription: "카페 테이블에 앉은 여성. 초록색 독주(압생트)가 담긴 잔 앞에서 멍한 눈으로 앉아 있음. 옆에 남자가 돌아앉아 있음.",
    painter: "에드가 드가", title: "압생트", year: "1876",
    quizType: "title",
    question: "카페에서 녹색 술 앞에 멍하게 앉은 여성. 19세기 파리의 고독을 담은 이 그림의 제목은?",
    options: ["카페에서", "압생트", "파리의 밤", "고독"],
    answerIndex: 1,
    funFact: "압생트는 '녹색 요정'이라 불린 독주로, 환각 성분(투존) 때문에 1915년 프랑스에서 금지되었습니다. 반 고흐도 압생트 애호가였으며, 그의 노란색 편향이 압생트 부작용이라는 설도 있습니다."
  },
  {
    type: "painting", id: 10, emoji: "🍎",
    imageDescription: "검은 중산모를 쓴 남자의 정면상. 얼굴 앞에 초록색 사과가 떠 있어 얼굴을 가리고 있음.",
    painter: "르네 마그리트", title: "사람의 아들", year: "1964",
    quizType: "story",
    question: "마그리트가 얼굴을 사과로 가린 이유는?",
    options: ["검열을 피하기 위해", "보이는 것과 숨겨진 것의 갈등을 표현", "의뢰인이 요청해서", "사과가 원죄의 상징이라서"],
    answerIndex: 1,
    funFact: "마그리트는 '보이는 모든 것은 다른 것을 숨기고 있고, 우리는 항상 숨겨진 것을 보고 싶어한다'고 말했습니다. 이 그림은 영화 '토마스 크라운 어페어'에서 유명하게 사용되었습니다."
  },
];

// ========== 소설/문학 퀴즈 ==========
export const novelQuizzes: NovelQuizItem[] = [
  {
    type: "novel", id: 1, emoji: "📖",
    quizType: "firstLine",
    question: "이 소설의 첫 문장입니다: '행복한 가정은 모두 비슷하지만, 불행한 가정은 각기 다른 이유로 불행하다.' 어떤 작품일까요?",
    options: ["제인 에어", "안나 카레니나", "오만과 편견", "폭풍의 언덕"],
    answerIndex: 1,
    explanation: "톨스토이의 '안나 카레니나'(1878)의 첫 문장입니다. 이 문장에서 '안나 카레니나 원리'라는 학술 용어가 탄생했습니다 — 성공에는 여러 조건이 모두 필요하지만 실패는 하나만 잘못되어도 된다는 개념."
  },
  {
    type: "novel", id: 2, emoji: "🐋",
    quizType: "firstLine",
    question: "'나를 이스마엘이라 불러다오(Call me Ishmael).' 세계에서 가장 유명한 첫 문장 중 하나. 어떤 소설?",
    options: ["로빈슨 크루소", "모비 딕", "보물섬", "노인과 바다"],
    answerIndex: 1,
    explanation: "허먼 멜빌의 '모비 딕'(1851). 출간 당시 완전한 실패작이었으나 멜빌 사후 70년이 지나서야 걸작으로 재평가되었습니다."
  },
  {
    type: "novel", id: 3, emoji: "🔪",
    quizType: "character",
    question: "셜록 홈즈의 유명한 대사 '초보적이지, 왓슨(Elementary, my dear Watson)'은 사실...",
    options: ["첫 번째 소설에 나온다", "마지막 소설에 나온다", "원작에는 한 번도 등장하지 않는다", "왓슨이 홈즈에게 한 말이다"],
    answerIndex: 2,
    explanation: "코난 도일의 원작 어디에도 이 대사는 없습니다! 1929년 영화에서 처음 등장한 대사가 원작인 것처럼 퍼진 것입니다. 가장 유명한 '잘못된 인용' 중 하나."
  },
  {
    type: "novel", id: 4, emoji: "🦟",
    quizType: "trivia",
    question: "카프카의 '변신'에서 그레고르 잠자가 변한 것은 '바퀴벌레'일까요?",
    options: ["맞다, 바퀴벌레다", "아니다, '거대한 해충(벌레)'이라고만 쓰여 있다", "딱정벌레라고 명시되어 있다", "어떤 곤충인지 작품 후반에 밝혀진다"],
    answerIndex: 1,
    explanation: "카프카는 'ungeheueres Ungeziefer(거대한 해충/벌레)'라고만 썼고, 구체적 종을 지정하지 않았습니다. 오히려 삽화가에게 '벌레를 절대 그리지 말라'고 지시했습니다."
  },
  {
    type: "novel", id: 5, emoji: "👦",
    quizType: "author",
    question: "'어린 왕자'를 쓴 생텍쥐페리의 직업은?",
    options: ["교사", "전투기 조종사", "외교관", "의사"],
    answerIndex: 1,
    explanation: "생텍쥐페리는 전투기 조종사였으며, 1944년 정찰 비행 중 지중해 상공에서 실종되었습니다. 2004년 마르세유 해안에서 그의 비행기 잔해가 발견되었습니다."
  },
  {
    type: "novel", id: 6, emoji: "📕",
    quizType: "trivia",
    question: "조지 오웰의 '1984'에서 빅 브라더가 실존하는 인물인지 작중에서 밝혀질까요?",
    options: ["실존 인물로 밝혀진다", "AI로 밝혀진다", "끝까지 밝혀지지 않는다", "주인공의 상상이었다"],
    answerIndex: 2,
    funFact: "빅 브라더가 실제로 존재하는지는 소설 내에서 결코 확인되지 않습니다. 오브라이언은 '빅 브라더는 존재한다'고 하지만 신뢰할 수 없는 화자입니다.",
    explanation: "빅 브라더의 실존 여부는 의도적으로 모호하게 남겨져 있습니다. 이것 자체가 전체주의의 핵심 메커니즘 — 지도자의 존재 자체가 중요한 것이 아니라 '믿게 만드는 시스템'이 핵심이라는 것."
  },
  {
    type: "novel", id: 7, emoji: "🧙",
    quizType: "trivia",
    question: "'해리 포터'에서 볼드모트의 본명 '톰 마블로 리들(Tom Marvolo Riddle)'의 비밀은?",
    options: ["실존 인물의 이름이다", "'I am Lord Voldemort'의 애너그램이다", "라틴어로 '죽음의 수수께끼'다", "J.K. 롤링의 친척 이름이다"],
    answerIndex: 1,
    explanation: "Tom Marvolo Riddle의 알파벳을 재배열하면 'I am Lord Voldemort'가 됩니다. 롤링은 이 애너그램을 먼저 만들고 이름을 역설계했다고 밝혔습니다."
  },
  {
    type: "novel", id: 8, emoji: "🎩",
    quizType: "character",
    question: "아서 코난 도일은 셜록 홈즈를 어떻게 생각했을까?",
    options: ["평생 자랑스러워했다", "죽이고 싶을 만큼 싫어했다", "무관심했다", "속편을 쓰고 싶어 안달했다"],
    answerIndex: 1,
    explanation: "도일은 홈즈 때문에 '진지한 역사 소설'이 묻힌다며 증오했고, 라이헨바흐 폭포에서 죽였습니다. 하지만 대중의 항의(검은 완장까지 찼다!)와 거액의 원고료에 부활시켰습니다."
  },
  {
    type: "novel", id: 9, emoji: "🌹",
    quizType: "firstLine",
    question: "'오래전 일이었다 — 장미 전쟁이 있던 무렵...'이 아닌, 실제로 '장미의 이름'의 첫 문장은?",
    hint: "움베르토 에코의 소설",
    options: ["'태초에 말씀이 있었다'", "'물론 그것은 원고였다'", "'수도원에 도착한 것은 11월이었다'", "'장미의 이름은 옛 이름뿐이다'"],
    answerIndex: 1,
    explanation: "에코의 소설은 '물론 그것은 원고였다'로 시작합니다. 에코는 기호학 교수였으며, 이 소설 속 미스터리의 핵심은 아리스토텔레스의 '시학' 제2권(웃음에 대한 부분)으로, 실제로 소실된 텍스트입니다."
  },
  {
    type: "novel", id: 10, emoji: "🐛",
    quizType: "plot",
    question: "무라카미 하루키의 '노르웨이의 숲'에서 제목의 유래는?",
    options: ["노르웨이의 실제 숲", "비틀즈의 'Norwegian Wood'", "주인공이 꾸는 꿈", "작가가 여행한 장소"],
    answerIndex: 1,
    explanation: "비틀즈의 곡 'Norwegian Wood (This Bird Has Flown)'에서 따왔습니다. 주인공 와타나베가 비행기에서 이 곡을 듣고 과거를 회상하는 것으로 시작합니다."
  },
];
