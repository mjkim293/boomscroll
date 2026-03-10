export type Category = "science" | "history" | "psychology" | "nature" | "tech" | "language";

export interface BookRecommendation {
  title: string;
  author: string;
  description: string;
  affiliateUrl?: string; // 쿠팡파트너스 등
}

export interface WikiKeywordData {
  word: string;       // display text
  wikiKey?: string;   // wiki search key (if different from word)
}

export interface Fact {
  id: number;
  category: Category;
  title: string;
  content: string;
  source?: string;
  emoji: string;
  deepDive?: string;
  sourceUrl?: string;
  sourceLabel?: string;
  book?: BookRecommendation;
  keywords?: WikiKeywordData[];
}

export const categoryLabels: Record<Category, string> = {
  science: "과학",
  history: "역사",
  psychology: "심리학",
  nature: "자연",
  tech: "기술",
  language: "언어",
};

export const categoryEmojis: Record<Category, string> = {
  science: "🔬",
  history: "📜",
  psychology: "🧠",
  nature: "🌿",
  tech: "💻",
  language: "📖",
};

export const facts: Fact[] = [
  // ===== 과학 (25개) =====
  { id: 1, category: "science", emoji: "🌡️", title: "절대영도에서는 원자도 멈출까?", content: "절대영도(0K, -273.15°C)에서도 원자는 완전히 멈추지 않습니다. 양자역학의 '영점 에너지' 때문에 최소한의 진동은 항상 존재합니다.", keywords: [{ word: "절대영도" }, { word: "영점 에너지", wikiKey: "영점 에너지" }], deepDive: "하이젠베르크의 불확정성 원리에 따르면, 위치와 운동량을 동시에 정확히 알 수 없습니다. 만약 원자가 완전히 멈추면 운동량이 정확히 0이 되어 원리에 위배됩니다. 2003년 MIT 연구팀은 보스-아인슈타인 응축체를 이용해 절대영도에 가장 가까운 온도(450피코켈빈)를 달성했지만, 원자의 양자 진동은 여전히 관측되었습니다.", sourceUrl: "https://en.wikipedia.org/wiki/Absolute_zero", sourceLabel: "절대영도 - Wikipedia", book: { title: "엘러건트 유니버스", author: "브라이언 그린", description: "양자역학과 상대성이론을 아우르는 초끈이론 입문서" } },
  { id: 2, category: "science", emoji: "⚡", title: "번개는 태양 표면보다 5배 뜨겁다", content: "번개의 온도는 약 30,000K에 달하며, 태양 표면 온도(약 5,778K)의 약 5배입니다. 지속 시간이 극히 짧아 주변 공기를 폭발적으로 팽창시키는데, 이때 나는 소리가 천둥입니다.", keywords: [{ word: "번개" }, { word: "플라스마", wikiKey: "플라스마" }], deepDive: "번개 한 줄기의 지속 시간은 약 0.0002초이며, 전류량은 약 20,000~200,000암페어에 달합니다. 지구에서는 매초 약 100개의 번개가 치고 있으며, 번개가 칠 때 생성되는 질소 산화물은 자연적 비료 역할을 합니다. NASA의 연구에 따르면 목성의 번개는 지구보다 수백 배 강력합니다.", sourceUrl: "https://en.wikipedia.org/wiki/Lightning", sourceLabel: "번개 - Wikipedia" },
  { id: 3, category: "science", emoji: "🧬", title: "인간과 바나나는 DNA의 60%가 같다", content: "인간과 바나나는 약 60%의 유전자를 공유합니다. 세포 분열, 에너지 생산 등 기본적인 생명 유지 기능을 담당하는 유전자는 식물과 동물 모두에서 비슷합니다. 침팬지와는 약 98.7%가 같습니다.", keywords: [{ word: "비교유전체학" }, { word: "DNA" }], deepDive: "공유되는 60%는 주로 '하우스키핑 유전자'입니다 — 세포 호흡, DNA 복제, 단백질 합성 등 모든 생명체에 필수적인 기능. 더 놀라운 사실: 인간과 초파리는 61%, 쥐와는 85%를 공유합니다. 1% 미만의 차이가 침팬지와 인간을 완전히 다른 종으로 만든 셈이죠.", sourceUrl: "https://en.wikipedia.org/wiki/Comparative_genomics", sourceLabel: "비교유전체학 - Wikipedia", book: { title: "이기적 유전자", author: "리처드 도킨스", description: "유전자 관점에서 본 진화론의 고전. 왜 우리는 바나나와 닮았을까?" } },
  { id: 4, category: "science", emoji: "🌌", title: "우주에서 두 금속이 닿으면 영구적으로 붙는다", content: "진공 상태인 우주에서 같은 종류의 금속 두 개가 접촉하면 영구적으로 접합됩니다. 이를 '냉간 용접(Cold Welding)'이라 합니다.", keywords: [{ word: "냉간 용접" }, { word: "제미니 계획", wikiKey: "제미니 계획" }], deepDive: "지구에서는 금속 표면의 산화막과 불순물이 방해하지만, 우주 진공에서는 원자들이 서로를 '구별'하지 못해 하나의 덩어리가 됩니다. 1965년 제미니 4호 우주비행 때 실제로 발생한 사고입니다. 현재 위성과 우주정거장에서는 다른 금속을 사용하거나 코팅으로 방지합니다.", sourceUrl: "https://en.wikipedia.org/wiki/Cold_welding", sourceLabel: "냉간 용접 - Wikipedia" },
  { id: 5, category: "science", emoji: "💎", title: "다이아몬드는 영원하지 않다", content: "다이아몬드는 열역학적으로 불안정한 탄소의 형태입니다. 상온에서 극도로 느리게 흑연으로 변환되고 있습니다. 엄밀히 말하면 연필심이 다이아몬드보다 안정적입니다.", keywords: [{ word: "다이아몬드" }, { word: "드비어스", wikiKey: "드비어스" }], deepDive: "그래핀(흑연의 단일 층)이 다이아몬드보다 열역학적으로 안정적이라는 건 사실이지만, 변환 속도가 극도로 느려 실질적으로는 '영원'과 다름없습니다. 흥미롭게도 드비어스(De Beers)의 'A Diamond is Forever' 캠페인(1947)은 20세기 가장 성공적인 마케팅으로 꼽히며, 다이아몬드 약혼반지 전통을 만들어냈습니다.", sourceUrl: "https://en.wikipedia.org/wiki/Diamond", sourceLabel: "다이아몬드 - Wikipedia", book: { title: "사피엔스", author: "유발 하라리", description: "다이아몬드 마케팅 같은 '허구의 힘'이 인류 문명을 만든 과정" } },
  { id: 6, category: "science", emoji: "🫧", title: "유리는 고체일까 액체일까?", content: "유리는 '비정질 고체(amorphous solid)'입니다. 결정 구조가 없어 액체처럼 보이지만 분자 운동이 극도로 느린 고체입니다.", keywords: [{ word: "비정질 고체" }], deepDive: "'오래된 성당의 유리창 아래가 더 두꺼운 것은 유리가 흘러내린 것'이라는 유명한 속설이 있지만 이는 거짓입니다. 당시 제조 기술의 한계로 두께가 불균일했고, 장인들이 두꺼운 쪽을 아래로 놓은 것뿐입니다. 유리가 눈에 띄게 흐르려면 우주 나이보다 긴 시간이 필요합니다.", sourceUrl: "https://en.wikipedia.org/wiki/Amorphous_solid", sourceLabel: "비정질 고체 - Wikipedia" },
  { id: 7, category: "science", emoji: "🕳️", title: "블랙홀 안에서는 시간이 멈춘다", content: "블랙홀의 사건의 지평선에 가까워질수록 외부 관측자에게는 시간이 점점 느려져 보입니다. 하지만 떨어지는 사람 자신은 아무런 이상을 느끼지 못합니다.", keywords: [{ word: "블랙홀" }, { word: "사건의 지평선" }], deepDive: "이를 '중력 시간 지연'이라 합니다. GPS 위성도 이 효과를 보정해야 합니다 — 위성의 시계는 지상보다 하루에 38마이크로초 빨리 갑니다. 보정하지 않으면 GPS 오차가 하루 11km씩 쌓입니다. 2019년 최초의 블랙홀 사진(M87*)이 이벤트 호라이즌 텔레스코프로 촬영되었습니다.", sourceUrl: "https://en.wikipedia.org/wiki/Black_hole", sourceLabel: "블랙홀 - Wikipedia", book: { title: "블랙홀 전쟁", author: "레너드 서스킨드", description: "블랙홀에 빠진 정보는 사라지는가? 호킹 vs 서스킨드의 세기의 논쟁" } },
  { id: 8, category: "science", emoji: "☀️", title: "태양빛이 지구에 도달하는 데 8분이 걸린다", content: "태양에서 나온 빛은 약 8분 20초 만에 지구에 도달합니다. 하지만 그 빛(광자)이 태양 핵에서 표면까지 나오는 데는 약 10만~17만 년이 걸립니다.", keywords: [{ word: "광자" }, { word: "랜덤워크", wikiKey: "무작위 행보" }], deepDive: "광자가 핵에서 표면까지 나오는 데 그토록 오래 걸리는 이유: 태양 내부의 극도로 높은 밀도 때문에 광자는 입자에 계속 부딪히며 랜덤워크(무작위 보행)를 합니다. 평균 1cm마다 방향이 바뀌며, 직선이면 2초면 될 거리를 10만 년에 걸쳐 빠져나옵니다.", book: { title: "코스모스", author: "칼 세이건", description: "우주와 인류의 관계를 아름답게 풀어낸 과학 에세이의 바이블" } },
  { id: 9, category: "science", emoji: "🧲", title: "냉장고 자석은 지구 중력보다 강한 힘을 쓴다", content: "전자기력은 중력보다 약 10^36배 강합니다. 작은 자석 하나가 지구 전체 질량의 중력에 맞서 종이를 들어올릴 수 있습니다.", keywords: [{ word: "전자기력" }, { word: "기본 상호작용", wikiKey: "기본 상호작용" }], deepDive: "자연의 4가지 기본 힘의 상대적 세기: 강한 핵력(1) > 전자기력(1/137) > 약한 핵력(10⁻⁶) > 중력(10⁻³⁹). 중력이 이토록 약한 이유는 물리학의 가장 큰 미스터리 중 하나이며, '계층 문제(hierarchy problem)'라고 불립니다." },
  { id: 10, category: "science", emoji: "🔬", title: "양자 얽힘은 '유령 같은 원격 작용'이다", content: "아인슈타인이 비판한 양자 얽힘. 두 입자가 아무리 멀리 떨어져 있어도 한쪽을 측정하면 다른 쪽 상태가 즉시 결정됩니다. 2022년 노벨 물리학상이 수여되었습니다.", keywords: [{ word: "양자 얽힘" }, { word: "벨 부등식", wikiKey: "벨의 부등식" }], deepDive: "아스페, 클라우저, 차일링거 3인이 벨 부등식 실험으로 수상했습니다. 핵심: 양자 얽힘이 '정보 전달'은 아닙니다. 빛보다 빠른 통신은 불가능합니다. 하지만 양자 암호통신과 양자 컴퓨터의 기반 기술로, 중국은 이미 양자 암호 통신 위성 '묵자'를 운용 중입니다.", sourceUrl: "https://en.wikipedia.org/wiki/Quantum_entanglement", sourceLabel: "양자 얽힘 - Wikipedia" },
  { id: 11, category: "science", emoji: "💀", title: "인체에는 금이 0.2mg 들어있다", content: "성인 인체에는 약 0.2mg의 금이 포함되어 있습니다. 전 세계 인류의 몸속 금을 모두 모으면 약 1.6톤이 됩니다.", keywords: [{ word: "미량원소" }] },
  { id: 12, category: "science", emoji: "🌈", title: "무지개는 사실 원형이다", content: "무지개는 실제로 완전한 원형입니다. 지상에서는 지평선이 절반을 가려 반원으로 보이지만, 비행기에서는 완전한 원형 무지개를 볼 수 있습니다.", keywords: [{ word: "무지개" }, { word: "빛의 분산", wikiKey: "분산 (광학)" }], deepDive: "무지개의 각도는 항상 42도입니다(태양과 관측자를 잇는 선 기준). 이중 무지개의 바깥 무지개는 51도이며, 색 순서가 반대입니다. 극히 드물게 3중, 4중 무지개도 관측됩니다. 이론적으로는 무한 개의 무지개가 생기지만 점점 희미해집니다." },
  { id: 13, category: "science", emoji: "⚛️", title: "원자의 99.9999%는 빈 공간이다", content: "원자 내부는 거의 텅 비어 있습니다. 만약 모든 인류의 원자에서 빈 공간을 제거하면, 전 인류가 각설탕 하나 크기에 들어갑니다.", keywords: [{ word: "원자" }, { word: "파울리 배타 원리" }], deepDive: "원자의 핵이 축구공 크기라면, 전자는 30km 밖에서 도는 모래알 크기입니다. 이 빈 공간에도 불구하고 우리가 물체를 통과하지 못하는 이유: 전자의 전자기적 반발력과 파울리 배타 원리 때문입니다. 두 전자가 같은 양자 상태를 공유할 수 없어 '막힘'이 발생합니다." },
  { id: 14, category: "science", emoji: "🧊", title: "뜨거운 물이 차가운 물보다 빨리 얼 수 있다", content: "므펨바 효과: 특정 조건에서 뜨거운 물이 차가운 물보다 빨리 얼 수 있습니다. 1963년 탄자니아 학생 므펨바가 발견했으며, 정확한 원인은 아직 완전히 규명되지 않았습니다.", keywords: [{ word: "므펨바 효과" }], deepDive: "므펨바는 아이스크림 만들기 수업에서 이 현상을 발견했습니다. 선생님은 비웃었지만, 방문 교수에게 질문해 실험으로 확인했죠. 유력한 가설: 뜨거운 물의 대류, 과냉각 차이, 용존 기체 탈출 등. 2020년 시뮬레이션 연구에서 물 분자의 수소 결합 구조 차이가 유력한 원인으로 제시되었습니다.", sourceUrl: "https://en.wikipedia.org/wiki/Mpemba_effect", sourceLabel: "므펨바 효과 - Wikipedia" },
  { id: 15, category: "science", emoji: "🔭", title: "관측 가능한 우주에는 별이 2조 개 있다", content: "2016년 연구에 따르면 관측 가능한 우주에는 약 2조(2×10¹²) 개의 은하가 있으며, 각 은하에 수천억 개의 별이 있습니다. 지구의 모래알 수(약 7.5×10¹⁸)보다 훨씬 많습니다.", keywords: [{ word: "관측 가능한 우주" }] },
  { id: 16, category: "science", emoji: "🧪", title: "물은 뜨거울 때 차가울 때보다 소리가 다르다", content: "뜨거운 물과 차가운 물을 따를 때 소리가 다릅니다. 온도에 따라 물의 점성이 변해 진동 패턴이 달라지기 때문입니다. 대부분의 사람이 소리만으로 80% 이상의 정확도로 구별할 수 있습니다.", keywords: [{ word: "점성" }] },
  { id: 17, category: "science", emoji: "🌀", title: "지구의 자전 속도는 점점 느려지고 있다", content: "달의 조석력으로 인해 지구의 자전은 100년에 약 2밀리초씩 느려지고 있습니다. 공룡 시대에는 하루가 약 23시간이었고, 수억 년 후에는 하루가 25시간이 될 것입니다.", keywords: [{ word: "조석력" }, { word: "조석 가속" }], deepDive: "반작용으로 달은 매년 3.8cm씩 지구에서 멀어지고 있습니다. 14억 년 전 산호 화석의 성장 줄무늬 분석으로 당시 1년이 420일이었음이 확인되었습니다. 먼 미래에 지구의 자전이 충분히 느려지면, 달은 더 이상 멀어지지 않고 동기화됩니다(지구-달 조석 고정).", sourceUrl: "https://en.wikipedia.org/wiki/Tidal_acceleration", sourceLabel: "조석 가속 - Wikipedia" },
  { id: 18, category: "science", emoji: "💫", title: "중성자별 한 스푼의 무게는 에베레스트와 같다", content: "중성자별은 밀도가 극도로 높아, 찻숟갈 하나 분량의 물질이 약 60억 톤에 달합니다. 이는 에베레스트 산의 무게와 비슷합니다.", keywords: [{ word: "중성자별" }] },
  { id: 19, category: "science", emoji: "🫠", title: "위산은 금속도 녹일 수 있다", content: "위에서 분비되는 염산(HCl)의 pH는 약 1~2로, 면도날도 녹일 수 있는 강한 산입니다. 위벽의 점막이 끊임없이 재생되어 자기 자신을 보호합니다.", keywords: [{ word: "염산" }, { word: "헬리코박터 파일로리" }], deepDive: "위 점막은 3~4일마다 완전히 교체됩니다. 위벽 세포는 점액과 중탄산나트륨을 분비해 자기 보호층을 만듭니다. 헬리코박터 파일로리(H. pylori)균은 이 보호층을 뚫는 유일한 세균으로, 2005년 이 발견으로 노벨 의학상이 수여되었습니다." },
  { id: 20, category: "science", emoji: "🧫", title: "바이러스는 생물도 무생물도 아니다", content: "바이러스는 자체적으로 대사 활동을 하지 못해 무생물로 분류되기도 하지만, 숙주 세포 안에서는 생물처럼 복제합니다. 생물학에서 가장 논쟁적인 분류 문제 중 하나입니다.", keywords: [{ word: "바이러스" }] },
  { id: 21, category: "science", emoji: "🌊", title: "소리는 물속에서 4배 빨리 전달된다", content: "소리의 속도는 공기 중에서 약 340m/s이지만, 물속에서는 약 1,500m/s로 약 4.4배 빠릅니다. 물의 밀도가 높아 음파의 에너지가 더 효율적으로 전달되기 때문입니다.", keywords: [{ word: "음속" }] },
  { id: 22, category: "science", emoji: "🪐", title: "토성은 물에 뜬다", content: "토성의 평균 밀도는 약 0.687g/cm³로, 물(1g/cm³)보다 가볍습니다. 이론적으로 충분히 큰 욕조가 있다면 토성은 물에 뜰 것입니다. 태양계에서 밀도가 가장 낮은 행성입니다.", keywords: [{ word: "토성" }, { word: "토성의 고리" }], deepDive: "물론 현실적으로는 불가능합니다 — 토성의 지름은 약 12만 km이고, 욕조가 그만큼 크면 자체 중력으로 붕괴합니다. 또한 토성의 고리는 주로 얼음과 암석 조각으로 이루어져 있으며, 놀랍게도 생긴 지 1억 년밖에 되지 않았다는 연구(2019)가 있습니다. 공룡들은 고리 없는 토성을 보았을 수 있습니다!" },
  { id: 23, category: "science", emoji: "🧠", title: "뇌는 자기 자신의 고통을 느끼지 못한다", content: "뇌에는 통증 수용체가 없습니다. 그래서 뇌 수술은 국소 마취만으로 환자가 깨어 있는 상태에서 할 수 있습니다. 두통은 뇌 주변의 혈관, 근육, 신경에서 오는 것입니다.", keywords: [{ word: "통각수용기", wikiKey: "통각수용기" }, { word: "각성 개두술", wikiKey: "각성 개두술" }] },
  { id: 24, category: "science", emoji: "🔋", title: "인체는 하루에 약 100와트의 에너지를 생산한다", content: "인체는 대사를 통해 하루 약 2,000kcal(약 100와트)의 에너지를 생산합니다. 이 중 약 20%는 뇌가 사용하고, 나머지는 체온 유지와 신체 기능에 쓰입니다.", keywords: [{ word: "기초대사량" }] },
  { id: 25, category: "science", emoji: "🌬️", title: "재채기의 속도는 시속 160km이다", content: "재채기 시 공기는 시속 약 160km(약 100mph)로 분출됩니다. 비말은 약 8m까지 날아갈 수 있으며, 약 4만 개의 미세한 물방울을 포함합니다." },

  // ===== 역사 (25개) =====
  { id: 26, category: "history", emoji: "🏛️", title: "고대 로마인들은 소변으로 빨래를 했다", content: "고대 로마의 세탁소에서는 소변을 세제로 사용했습니다. 소변 속 암모니아가 천연 표백제 역할을 했기 때문입니다.", deepDive: "베스파시아누스 황제는 이 소변에 세금('소변세')까지 매겼습니다. 아들이 '더럽다'고 하자 동전을 코에 대며 '돈에서 냄새가 나느냐?(Pecunia non olet)'라고 했죠. 이 말은 지금도 '돈에는 냄새가 없다'라는 속담으로 남아있습니다.", sourceUrl: "https://en.wikipedia.org/wiki/Pecunia_non_olet", sourceLabel: "Pecunia non olet - Wikipedia", book: { title: "SPQR: 로마의 역사", author: "메리 비어드", description: "로마인의 일상부터 정치까지, 고정관념을 뒤집는 로마사" } },
  { id: 27, category: "history", emoji: "🗡️", title: "클레오파트라는 피라미드보다 아이폰에 더 가깝다", content: "대피라미드(기원전 2560년)와 클레오파트라(기원전 69년)의 차이는 약 2,500년. 클레오파트라와 아이폰(2007년)의 차이는 약 2,076년입니다.", deepDive: "또 다른 충격적 시간 비교: 스테고사우루스와 티라노사우루스의 시간 차이(8천만 년)는 티라노사우루스와 인간의 시간 차이(6,600만 년)보다 큽니다. 스테고사우루스에게 티라노사우루스는 '미래 생물'이었습니다." },
  { id: 28, category: "history", emoji: "📮", title: "옥스퍼드 대학은 아즈텍 문명보다 오래됐다", content: "옥스퍼드 대학의 수업 기록은 1096년부터, 아즈텍의 수도 테노치티틀란은 1325년에 건설되었습니다.", deepDive: "비슷한 시간 착시 사례: 닌텐도가 설립된 1889년에 오토만 제국이 여전히 존재했고, 마지막 매머드가 죽은 시점(기원전 1650년)에 이집트에서는 이미 피라미드가 관광명소였습니다." },
  { id: 29, category: "history", emoji: "🦈", title: "상어는 나무보다 먼저 존재했다", content: "상어의 화석 기록은 약 4억 5천만 년 전, 최초의 나무는 약 3억 5천만 년 전에 등장했습니다. 상어는 다섯 번의 대멸종을 모두 생존했습니다.", deepDive: "상어가 5번의 대멸종을 모두 생존한 비결: 다양한 서식지 적응력, 낮은 대사량, 광범위한 식단. 하지만 현재 인간에 의해 매년 약 1억 마리가 죽고 있으며, 멸종 속도가 자연 멸종률의 10,000배에 달합니다.", sourceUrl: "https://en.wikipedia.org/wiki/Shark", sourceLabel: "상어 - Wikipedia", book: { title: "여섯 번째 대멸종", author: "엘리자베스 콜버트", description: "인간이 일으키고 있는 여섯 번째 대멸종의 현장 르포" } },
  { id: 30, category: "history", emoji: "🎭", title: "고대 그리스의 민주주의는 추첨으로 운영됐다", content: "아테네 민주주의에서 대부분의 공직자는 선거가 아닌 추첨으로 선출되었습니다. 선거는 오히려 귀족정치적이라고 여겼기 때문입니다.", deepDive: "아리스토텔레스는 '추첨은 민주적이고, 선거는 과두적이다'라고 말했습니다. 현대에도 이 아이디어가 부활하고 있습니다 — 아일랜드는 2016년 시민의회(무작위 추첨 99명)를 구성해 낙태법과 동성결혼 헌법 개정을 이끌어냈습니다." },
  { id: 31, category: "history", emoji: "🏴‍☠️", title: "해적들은 실제로 민주적이었다", content: "17~18세기 해적선은 놀랍도록 민주적으로 운영되었습니다. 선장은 투표로 선출되고, 장애를 입은 선원에게는 보상금을 지급했습니다.", deepDive: "해적 헌장(Articles of Agreement)에는 전리품 분배 규칙, 보상 체계, 분쟁 해결법이 명시되어 있었습니다. 오른쪽 팔 상실 시 600스페인 달러, 왼쪽 다리는 400달러. 미국 헌법보다 50년 앞선 '해적 민주주의'였습니다.", sourceUrl: "https://en.wikipedia.org/wiki/Pirate_code", sourceLabel: "해적 규약 - Wikipedia", book: { title: "해적의 경제학", author: "피터 리슨", description: "해적의 민주주의와 보험 제도를 경제학으로 분석한 유쾌한 책" } },
  { id: 32, category: "history", emoji: "🗽", title: "자유의 여신상은 원래 갈색이었다", content: "자유의 여신상은 구리로 만들어져 원래 반짝이는 갈색이었습니다. 약 20년에 걸쳐 산화(녹청)로 현재의 초록색이 되었습니다." },
  { id: 33, category: "history", emoji: "🏰", title: "중세 유럽인은 1년에 1~2번만 목욕했다", content: "중세 유럽에서는 목욕이 질병을 유발한다고 믿었습니다. 반면 같은 시대 이슬람 세계에서는 매일 목욕이 종교적 의무였습니다.", deepDive: "중세 유럽의 '반목욕 사상'은 흑사병 이후 더 강화되었습니다 — 열린 모공으로 병이 침투한다고 믿었거든요. 반면 이슬람 세계의 '함맘(공중목욕탕)'은 사교와 위생의 중심지였으며, 십자군이 돌아와 유럽에 목욕 문화를 일부 전파하기도 했습니다." },
  { id: 34, category: "history", emoji: "🎪", title: "고대 이집트인도 고대 이집트를 관광했다", content: "기원전 1200년경 이집트인들은 이미 1,300년 된 피라미드를 '고대 유적'으로 관광했습니다. 관광 산업은 인류 문명만큼 오래된 셈입니다." },
  { id: 35, category: "history", emoji: "📬", title: "마지막 공식 전보는 2013년에 보내졌다", content: "인도의 BSNL이 2013년 7월에 전보 서비스를 종료하며, 163년간 이어진 전보의 역사가 막을 내렸습니다." },
  { id: 36, category: "history", emoji: "🗺️", title: "바이킹은 콜럼버스보다 500년 먼저 미대륙에 도착했다", content: "1021년경 바이킹 탐험가 레이프 에릭손이 캐나다 뉴펀들랜드에 정착지를 세웠습니다.", deepDive: "2021년 네이처 논문에서 나무 나이테와 탄소연대측정으로 정확히 1021년이라는 연도가 확인되었습니다. 바이킹은 이곳을 '빈란드(포도의 땅)'라 불렀으며, 원주민과의 충돌로 몇 년 만에 떠났습니다. 콜럼버스가 '발견'했다는 서사는 유럽 중심주의의 대표적 사례입니다.", sourceUrl: "https://en.wikipedia.org/wiki/Norse_colonization_of_North_America", sourceLabel: "바이킹의 북미 진출 - Wikipedia" },
  { id: 37, category: "history", emoji: "🎓", title: "세계 최초의 대학은 여성이 설립했다", content: "859년 모로코 페즈에 세워진 알카라위인 대학은 파티마 알피흐리라는 여성이 설립했습니다. 현재까지 1,100년 이상 운영 중입니다." },
  { id: 38, category: "history", emoji: "🧨", title: "칭기즈 칸의 정복이 지구를 냉각시켰다", content: "몽골 제국은 약 4천만 명을 죽였고, 경작지가 숲으로 되돌아가면서 약 7억 톤의 CO₂가 대기에서 제거되어 측정 가능한 수준의 지구 냉각을 일으켰습니다.", deepDive: "카네기 연구소의 2011년 연구입니다. 칭기즈 칸 가문의 유전적 유산은 더 충격적입니다 — 현재 전 세계 남성의 약 0.5%(약 1,600만 명)이 칭기즈 칸의 직계 후손으로 추정됩니다. 역사상 가장 유전적으로 성공한 인물입니다.", sourceUrl: "https://en.wikipedia.org/wiki/Genghis_Khan", sourceLabel: "칭기즈 칸 - Wikipedia", book: { title: "칭기즈 칸, 잠든 유럽을 깨우다", author: "잭 웨더포드", description: "몽골 제국이 세계사를 어떻게 바꿨는지 생생하게 다룬 역사서" } },
  { id: 39, category: "history", emoji: "🍞", title: "슬라이스 빵은 1928년에야 발명되었다", content: "오토 프레더릭 로웨더가 1928년 최초의 빵 자동 슬라이스 기계를 발명했습니다. 'The best thing since sliced bread(슬라이스 빵 이후 최고)'라는 영어 관용구의 유래입니다." },
  { id: 40, category: "history", emoji: "🎵", title: "모차르트는 똥 관련 곡을 작곡했다", content: "모차르트는 'Leck mich im Arsch(내 엉덩이를 핥아라)' K.231이라는 6성부 카논을 작곡했습니다. 그의 편지에도 배설물 유머가 가득하며, 이는 당시 오스트리아 유머 문화의 일부였습니다.", deepDive: "일부 학자는 모차르트가 투렛 증후군이었을 수 있다고 추측하지만, 대부분은 당시 잘츠부르크 사교계의 '거친 유머' 전통으로 봅니다. 모차르트의 편지 원본에는 'leck mich'류 표현이 39번 등장합니다. 그의 천재성과 유치한 유머의 대비는 학자들을 매료시킵니다." },
  { id: 41, category: "history", emoji: "🏺", title: "고대 로마에는 패스트푸드점이 있었다", content: "로마의 '테르모폴리움(Thermopolium)'은 현대의 패스트푸드점과 유사했습니다. 폼페이에서만 80개 이상 발견되었으며, 따뜻한 음식과 와인을 판매했습니다.", deepDive: "2020년 폼페이에서 거의 완벽한 상태의 테르모폴리움이 발굴되었습니다. 카운터에 그려진 동물 프레스코화가 메뉴판 역할을 했으며, 오리, 염소, 생선, 달팽이 잔해가 발견되었습니다. 당시 로마 시민 대부분은 좁은 아파트(인슐라)에 살아 주방이 없었기에 외식이 일상이었습니다.", sourceUrl: "https://en.wikipedia.org/wiki/Thermopolium", sourceLabel: "테르모폴리움 - Wikipedia" },
  { id: 42, category: "history", emoji: "📜", title: "세계 최초의 소설은 일본 여성이 썼다", content: "무라사키 시키부가 약 1000년경 쓴 '겐지 이야기(源氏物語)'가 세계 최초의 장편소설로 인정받습니다. 54장에 걸쳐 일본 궁정의 사랑과 정치를 다룹니다.", book: { title: "겐지 이야기", author: "무라사키 시키부 (로열 타일러 역)", description: "천년 전 일본 궁정의 사랑과 권력. 세계 문학의 원점" } },
  { id: 43, category: "history", emoji: "🦠", title: "흑사병이 유럽 노동자의 임금을 높였다", content: "14세기 흑사병으로 유럽 인구의 1/3~1/2이 사망하면서 노동력이 극도로 부족해졌습니다. 이로 인해 생존 농민들의 임금이 급등하고, 봉건제가 약화되는 결과를 낳았습니다.", deepDive: "영국은 임금 상승을 막기 위해 '노동자 법령(1351)'을 제정했지만 실패했습니다. 이것이 1381년 와트 타일러의 농민 반란으로 이어졌습니다. 역설적으로 흑사병은 유럽 근대화의 촉매가 되었으며, 르네상스의 경제적 배경을 만들었습니다.", sourceUrl: "https://en.wikipedia.org/wiki/Black_Death", sourceLabel: "흑사병 - Wikipedia" },
  { id: 44, category: "history", emoji: "🌶️", title: "향신료가 유럽 역사를 바꿨다", content: "중세 유럽에서 후추 1파운드는 농노의 1년 임금과 맞먹었습니다. 향신료 무역의 이익이 너무 커서 대항해시대가 열렸고, 결국 식민지 시대로 이어졌습니다.", deepDive: "왜 그토록 비쌌을까? 향신료는 부패한 고기의 맛을 가리는 것이 아니라(이건 속설), 부의 상징이자 약재였습니다. 육두구(nutmeg)는 한때 금보다 비쌌고, 네덜란드는 맨해튼(뉴암스테르담)을 영국에 양도하면서 대신 육두구 산지인 작은 섬(런 섬)을 받았습니다.", book: { title: "향신료 전쟁", author: "마이클 크론도르", description: "후추와 육두구가 어떻게 세계 지도를 바꿨는지" } },
  { id: 45, category: "history", emoji: "🏗️", title: "에펠탑은 원래 20년 후 철거될 예정이었다", content: "에펠탑은 1889년 파리 만국박람회를 위해 건설되었으며, 20년 후 철거 계획이었습니다. 무선 전신 안테나로 활용되면서 살아남았고, 현재 연간 700만 명이 방문하는 세계 최다 방문 유료 건축물입니다." },
  { id: 46, category: "history", emoji: "🎲", title: "고대 로마에서는 왼손잡이가 불길했다", content: "'sinister(불길한)'라는 영어 단어는 라틴어로 '왼쪽'을 뜻합니다. 반면 'dexter(능숙한)'는 '오른쪽'입니다. 이 편견은 20세기까지 이어져 왼손잡이 아이들이 오른손 사용을 강요받았습니다." },
  { id: 47, category: "history", emoji: "📱", title: "팩스는 전화보다 먼저 발명되었다", content: "팩스 기술(알렉산더 베인의 전기 시계 기반)은 1843년에 특허를 받았지만, 전화는 1876년에야 발명되었습니다. 팩스가 전화보다 33년 앞섭니다." },
  { id: 48, category: "history", emoji: "🗿", title: "이스터섬 모아이 석상은 '걸어서' 이동했다", content: "2011년 연구에서 모아이 석상을 밧줄로 좌우로 흔들며 '걸리게' 하는 방식으로 운반이 가능함이 입증되었습니다. 현지 전설의 '석상이 걸어갔다'는 말이 사실이었을 수 있습니다." },
  { id: 49, category: "history", emoji: "🍕", title: "피자 마르게리타는 이탈리아 왕비의 이름이다", content: "1889년 나폴리의 피자 장인 라파엘레 에스포시토가 마르게리타 왕비를 위해 토마토(빨강), 모짜렐라(흰색), 바질(초록)로 이탈리아 국기를 표현한 피자를 만들었습니다." },
  { id: 50, category: "history", emoji: "🧊", title: "타이타닉의 빙산 경고는 6번 무시되었다", content: "타이타닉호는 충돌 전 최소 6건의 빙산 경고를 수신했지만, 무선 통신사가 승객들의 개인 전보 처리에 바빠 무시했습니다. 최고 속도로 항해 중이었습니다." },

  // ===== 심리학 (25개) =====
  { id: 51, category: "psychology", emoji: "👁️", title: "우리 뇌는 얼굴이 아닌 곳에서도 얼굴을 본다", content: "파레이돌리아(Pareidolia)는 무작위 패턴에서 얼굴을 인식하는 현상입니다. 생존을 위해 빠르게 위협을 감지하도록 진화한 뇌의 특성입니다." },
  { id: 52, category: "psychology", emoji: "🎵", title: "음악을 들으면 소름이 돋는 사람은 특별한 뇌를 가졌다", content: "음악으로 소름(frisson)이 돋는 사람은 약 50%뿐입니다. 청각 피질과 감정 처리 영역을 연결하는 신경 섬유가 더 밀집되어 있습니다." },
  { id: 53, category: "psychology", emoji: "😴", title: "잠들기 직전의 '추락하는 느낌'의 정체", content: "'입면 경련(Hypnic Jerk)': 뇌가 잠드는 과정에서 근육의 이완을 '떨어지는 것'으로 잘못 해석하여 반사적으로 근육을 수축시킵니다. 전체 인구의 약 70%가 경험합니다." },
  { id: 54, category: "psychology", emoji: "🔴", title: "빨간색 옷을 입으면 더 매력적으로 보인다", content: "로체스터 대학 연구에 따르면 빨간색 옷이 매력도 평가를 유의미하게 높입니다. 빨간색이 건강한 혈류와 생식 능력의 신호로 작용하기 때문입니다." },
  { id: 55, category: "psychology", emoji: "🪞", title: "거울을 오래 보면 자기 얼굴이 변형되어 보인다", content: "어두운 방에서 거울을 10분 이상 응시하면 '트록슬러 효과'가 발생하여 자신의 얼굴이 변형되어 보입니다." },
  { id: 56, category: "psychology", emoji: "🎯", title: "선택지가 많을수록 오히려 선택을 못한다", content: "'선택의 역설': 24종류 잼을 진열했을 때보다 6종류만 진열했을 때 구매율이 10배 높았습니다." },
  { id: 57, category: "psychology", emoji: "⏰", title: "마감 직전에 생산성이 폭발하는 이유", content: "파킨슨의 법칙: '일은 주어진 시간만큼 늘어난다'. 마감이 가까워지면 노르에피네프린이 분비되어 집중력이 급격히 높아집니다." },
  { id: 58, category: "psychology", emoji: "🍪", title: "의지력은 근육처럼 피로해진다", content: "자아 고갈(Ego Depletion): 판사의 가석방 결정 연구에서 오전에는 65%가 가석방되지만 오후에는 거의 0%로 떨어졌습니다." },
  { id: 59, category: "psychology", emoji: "🎭", title: "가면을 쓰면 실제로 행동이 변한다", content: "탈개인화: 익명성이 보장되면 평소와 다른 행동을 합니다. 핼러윈 연구에서 가면을 쓴 아이들이 사탕을 더 많이 가져갔습니다." },
  { id: 60, category: "psychology", emoji: "🧸", title: "향수병은 원래 질병으로 분류되었다", content: "노스탤지어(Nostalgia)는 17세기 스위스 의사가 명명한 '의학 질환'이었습니다. 현재는 오히려 정신 건강에 긍정적이라는 연구가 많습니다." },
  { id: 61, category: "psychology", emoji: "🤥", title: "거짓말을 많이 하면 뇌가 둔감해진다", content: "UCL 연구: 작은 거짓말을 반복할수록 편도체 반응이 줄어들어 점점 큰 거짓말로 이어지는 신경학적 근거가 됩니다." },
  { id: 62, category: "psychology", emoji: "💤", title: "잠을 안 자면 술 취한 것과 같아진다", content: "17시간 이상 깨어 있으면 혈중알코올농도 0.05%와 동일한 인지 저하가 발생합니다. 24시간 수면 부족은 0.1%와 같습니다." },
  { id: 63, category: "psychology", emoji: "🎨", title: "파란색 방에서 사람들은 더 창의적이 된다", content: "UBC 연구에 따르면 파란색 환경은 창의적 사고를, 빨간색 환경은 세부 주의를 요하는 과제의 수행을 높였습니다. 색이 인지 기능에 직접 영향을 줍니다." },
  { id: 64, category: "psychology", emoji: "🧩", title: "단순 노출 효과: 자주 보면 좋아진다", content: "자열트 효과(Mere Exposure Effect): 사람들은 반복적으로 노출된 것을 더 좋아하게 됩니다. 광고가 반복적으로 노출되는 이유, 자주 보는 사람에게 호감이 생기는 이유입니다." },
  { id: 65, category: "psychology", emoji: "🚪", title: "문을 지나가면 기억이 리셋된다", content: "'문턱 효과(Doorway Effect)': 다른 방에 가서 무엇을 하려 했는지 잊는 현상. 뇌가 장소 변화를 '사건의 경계'로 인식하여 작업 기억을 갱신하기 때문입니다." },
  { id: 66, category: "psychology", emoji: "🎪", title: "바넘 효과: 점술이 맞는 것처럼 느껴지는 이유", content: "바넘 효과: 모호하고 일반적인 성격 묘사를 자신에게만 해당하는 것으로 받아들이는 경향. '당신은 가끔 자신감이 넘치지만 때로는 불안합니다'—누구에게나 해당되죠." },
  { id: 67, category: "psychology", emoji: "🏆", title: "은메달리스트가 동메달리스트보다 불행하다", content: "1992년 올림픽 연구에서 동메달리스트가 은메달리스트보다 더 행복했습니다. 은메달은 '금을 놓쳤다', 동메달은 '메달 없이 끝날 뻔했다'로 비교 대상이 다르기 때문입니다." },
  { id: 68, category: "psychology", emoji: "👥", title: "구경꾼이 많을수록 아무도 돕지 않는다", content: "'방관자 효과(Bystander Effect)': 1964년 키티 제노비스 사건 이후 연구된 현상. 많은 사람이 목격할수록 '누군가 도와주겠지'라는 책임 분산이 발생합니다." },
  { id: 69, category: "psychology", emoji: "📊", title: "사람들은 자신이 평균 이상이라고 믿는다", content: "'평균 이상 효과(Lake Wobegon Effect)': 운전자의 93%가 자신이 평균 이상의 운전 실력이라고 응답했습니다. 능력이 부족할수록 자기 과대평가가 심합니다(더닝-크루거 효과)." },
  { id: 70, category: "psychology", emoji: "🧠", title: "뇌는 부정적 정보를 5배 강하게 기억한다", content: "'부정성 편향(Negativity Bias)': 뇌는 부정적 경험을 긍정적 경험보다 약 5배 강하게 처리합니다. 1개의 부정적 리뷰를 상쇄하려면 약 5개의 긍정적 리뷰가 필요합니다." },
  { id: 71, category: "psychology", emoji: "📱", title: "스마트폰이 옆에 있기만 해도 인지력이 떨어진다", content: "텍사스 대학 연구: 스마트폰이 보이는 곳에 있기만 해도(사용하지 않아도) 인지 능력이 저하됩니다. 뇌가 '보지 않으려는 노력'에 자원을 소모하기 때문입니다." },
  { id: 72, category: "psychology", emoji: "🎵", title: "귀에 맴도는 노래는 '미완성'이기 때문이다", content: "'이어웜(Earworm)': 뇌가 완결되지 않은 패턴을 완성하려는 '자이가르닉 효과' 때문에 노래가 계속 맴돕니다. 곡을 끝까지 들으면 멈추는 경우가 많습니다." },
  { id: 73, category: "psychology", emoji: "🍽️", title: "큰 접시에 담으면 더 많이 먹는다", content: "코넬 대학의 '끝없는 수프 그릇' 실험: 자동으로 수프가 채워지는 그릇의 참가자들은 73% 더 많이 먹었지만, 더 배부르다고 느끼지 않았습니다." },
  { id: 74, category: "psychology", emoji: "😊", title: "억지로 웃어도 기분이 좋아진다", content: "안면 피드백 가설: 볼펜을 이빨로 물어(웃는 표정) 만화를 보면 손으로 물었을 때보다 더 재미있다고 평가했습니다. 표정이 감정을 역으로 유도합니다." },
  { id: 75, category: "psychology", emoji: "🛒", title: "앵커링 효과: 처음 본 숫자에 지배당한다", content: "무작위 숫자를 먼저 보여준 후 아프리카 국가의 UN 가입 비율을 물으면, 높은 숫자를 본 그룹이 높은 답을 했습니다. 첫 정보가 기준점(앵커)이 됩니다." },

  // ===== 자연 (25개) =====
  { id: 76, category: "nature", emoji: "🐙", title: "문어는 심장이 3개, 피는 파란색", content: "문어는 심장이 3개입니다. 혈액이 파란 이유는 구리 기반의 헤모시아닌 때문입니다." },
  { id: 77, category: "nature", emoji: "🌊", title: "바다는 우주보다 덜 탐사되었다", content: "인류는 달 표면의 100%를 매핑했지만, 지구 해저의 약 80%는 아직 미탐사 상태입니다." },
  { id: 78, category: "nature", emoji: "🍯", title: "꿀은 3,000년이 지나도 상하지 않는다", content: "이집트 피라미드에서 발견된 3,000년 된 꿀이 여전히 먹을 수 있는 상태였습니다." },
  { id: 79, category: "nature", emoji: "🦐", title: "갯가재는 총알보다 빠르게 펀치한다", content: "갯가재의 펀치 속도는 시속 80km로 캐비테이션 기포를 만들어 약 4,400°C의 열과 빛을 발생시킵니다." },
  { id: 80, category: "nature", emoji: "🐋", title: "고래의 심장 박동은 분당 2회까지 내려간다", content: "대왕고래는 잠수할 때 심박수가 분당 2회까지 떨어집니다. 심장은 골프 카트만 한 크기입니다." },
  { id: 81, category: "nature", emoji: "🦠", title: "인체의 세균은 인간 세포보다 많다", content: "인체에는 약 38조 개의 세균이 살고 있으며, 이는 인간 세포 수(약 30조 개)보다 많습니다." },
  { id: 82, category: "nature", emoji: "🐜", title: "지구상 모든 개미의 총 무게는 약 8천만 톤", content: "약 20경 마리의 개미가 존재하며 총 약 8천만 톤으로, 인류 총 무게의 약 1/5입니다." },
  { id: 83, category: "nature", emoji: "🌳", title: "지구에서 가장 큰 생물은 버섯이다", content: "오리건주의 꿀버섯은 면적이 약 9.6km²로 여의도의 약 3.3배. 나이는 약 2,400~8,650년입니다." },
  { id: 84, category: "nature", emoji: "🐬", title: "돌고래는 한쪽 눈만 감고 잔다", content: "돌고래는 뇌의 절반만 번갈아 잠들게 하는 '반구 수면'을 합니다. 수면 중에도 호흡을 위해 수면으로 올라올 수 있습니다." },
  { id: 85, category: "nature", emoji: "🦎", title: "도마뱀붙이의 발은 분자 간 힘으로 붙는다", content: "게코의 발바닥 미세한 털이 반데르발스 힘으로 매끄러운 표면에 붙습니다. NASA가 이를 모방한 '게코 테이프'를 개발했습니다." },
  { id: 86, category: "nature", emoji: "🐦‍⬛", title: "까마귀는 얼굴을 기억하고 원한을 품는다", content: "까마귀는 나쁜 경험을 준 사람의 얼굴을 최소 5년간 기억하고, 그 정보를 다른 까마귀에게 전달합니다." },
  { id: 87, category: "nature", emoji: "🌺", title: "식물도 고통을 '소리'로 표현한다", content: "스트레스를 받은 식물은 20~100kHz의 초음파 클릭 소리를 냅니다. 인간은 못 듣지만 일부 곤충은 감지할 수 있습니다." },
  { id: 88, category: "nature", emoji: "🐢", title: "거북이는 엉덩이로 숨을 쉴 수 있다", content: "일부 민물거북은 총배설강을 통해 수중에서 산소를 흡수합니다. 겨울잠 동안 수면으로 올라가지 않고도 생존할 수 있게 해줍니다." },
  { id: 89, category: "nature", emoji: "🦑", title: "대왕오징어의 눈은 농구공만 하다", content: "대왕오징어의 눈은 지름 약 27cm로 동물계 최대입니다. 심해의 극소량의 빛을 감지하기 위해 진화한 결과입니다." },
  { id: 90, category: "nature", emoji: "🐝", title: "꿀벌은 춤으로 대화한다", content: "꿀벌의 '8자 춤(Waggle Dance)'은 꿀이 있는 방향과 거리를 정확히 전달합니다. 카를 폰 프리슈가 이를 해독하여 1973년 노벨상을 수상했습니다." },
  { id: 91, category: "nature", emoji: "🐘", title: "코끼리는 인간처럼 죽은 동료를 애도한다", content: "코끼리는 죽은 동료의 뼈를 코로 만지고, 몇 시간씩 곁에 머물며, 때로는 흙과 나뭇잎으로 시신을 덮기도 합니다. 수년 후에도 같은 장소를 방문합니다." },
  { id: 92, category: "nature", emoji: "🍄", title: "균류는 인터넷처럼 연결되어 있다", content: "'우드 와이드 웹(Wood Wide Web)': 균사 네트워크가 숲의 나무들을 연결하여 영양분과 화학 신호를 교환합니다. 어미 나무가 묘목에게 양분을 보내기도 합니다." },
  { id: 93, category: "nature", emoji: "🦈", title: "상어는 지구 자기장을 감지할 수 있다", content: "상어의 로렌치니 기관은 전기장을 감지하며, 이를 통해 지구 자기장을 나침반처럼 사용합니다. 심장 박동의 미세한 전기 신호로 숨은 먹이도 찾아냅니다." },
  { id: 94, category: "nature", emoji: "🌿", title: "대나무는 하루에 91cm까지 자랄 수 있다", content: "대나무는 세계에서 가장 빠르게 자라는 식물입니다. 일부 종은 하루 91cm, 시간당 약 4cm씩 자랍니다. 이 성장 속도는 실시간으로 눈으로 관찰할 수 있습니다." },
  { id: 95, category: "nature", emoji: "🐈", title: "고양이의 골골이 소리는 뼈를 치유한다", content: "고양이의 골골(purring) 소리 주파수(25~50Hz)는 뼈 밀도를 높이고 통증을 줄이는 효과가 있습니다. 이 때문에 고양이는 골절 후 다른 동물보다 빠르게 회복합니다." },
  { id: 96, category: "nature", emoji: "🐠", title: "흰동가리는 성별을 바꿀 수 있다", content: "니모로 유명한 흰동가리는 순차적 자웅동체입니다. 무리의 암컷 리더가 죽으면 가장 큰 수컷이 암컷으로 변합니다. 즉, 니모의 아빠는 엄마가 됐을 것입니다." },
  { id: 97, category: "nature", emoji: "🕷️", title: "거미줄은 같은 두께의 강철보다 강하다", content: "거미줄의 인장 강도는 같은 두께의 강철보다 약 5배 강합니다. 거미줄로 연필 두께의 밧줄을 만들면 보잉 747을 멈출 수 있다는 계산이 있습니다." },
  { id: 98, category: "nature", emoji: "🦩", title: "플라밍고는 원래 회색이다", content: "플라밍고는 태어날 때 회색입니다. 먹이인 새우와 조류의 베타카로틴이 깃털을 분홍색으로 만듭니다. 동물원에서 색소를 먹이지 않으면 색이 바래집니다." },
  { id: 99, category: "nature", emoji: "🦥", title: "나무늘보의 몸에는 생태계가 존재한다", content: "나무늘보의 털에는 고유종 나방, 균류, 조류가 살고 있어 하나의 이동식 생태계입니다. 털에서 자라는 녹조류는 위장 효과를 제공하고, 영양분도 공급합니다." },
  { id: 100, category: "nature", emoji: "🐺", title: "늑대가 옐로스톤의 강줄기를 바꿨다", content: "1995년 옐로스톤에 늑대를 재도입하자, 사슴이 줄고 → 식물이 자라고 → 강둑이 안정되면서 강의 흐름이 변했습니다. '영양 폭포(Trophic Cascade)'의 대표 사례입니다." },

  // ===== 기술 (25개) =====
  { id: 101, category: "tech", emoji: "📡", title: "인터넷의 99%는 해저 케이블로 전송된다", content: "전 세계 인터넷 트래픽의 약 99%는 해저 광섬유 케이블로 전송됩니다. 총 길이는 약 150만km입니다." },
  { id: 102, category: "tech", emoji: "🎮", title: "닌텐도는 오스만 제국이 있을 때 설립되었다", content: "닌텐도는 1889년에 화투 제조 회사로 설립되었습니다. 에펠탑이 세워진 해와 같은 해입니다." },
  { id: 103, category: "tech", emoji: "📱", title: "스마트폰은 아폴로 11호보다 10만 배 강력하다", content: "1969년 달 착륙 컴퓨터의 메모리는 약 74KB였습니다. 현대 스마트폰은 AGC보다 약 10만 배 이상 강력합니다." },
  { id: 104, category: "tech", emoji: "🔑", title: "세계 최초의 비밀번호는 1961년에 만들어졌다", content: "MIT의 CTSS 시스템에서 최초의 컴퓨터 비밀번호가 구현되었고, 같은 해에 최초의 비밀번호 유출 사건도 발생했습니다." },
  { id: 105, category: "tech", emoji: "🤖", title: "최초의 컴퓨터 버그는 진짜 벌레였다", content: "1947년 하버드 마크 II에서 나방이 릴레이에 끼어 오작동을 일으켰습니다. '버그'와 '디버깅'의 어원입니다." },
  { id: 106, category: "tech", emoji: "📧", title: "첫 이메일의 내용은 아무도 기억하지 못한다", content: "1971년 레이 톰린슨이 최초의 이메일을 보냈지만 본인도 내용을 기억하지 못합니다. '@' 기호는 '사람 이름에 들어가지 않는 기호'여서 선택했습니다." },
  { id: 107, category: "tech", emoji: "💾", title: "전 세계 데이터의 90%는 최근 2년 내 생성됐다", content: "2025년 기준 전 세계 데이터 총량은 약 175제타바이트. 1분마다 유튜브에 500시간, 인스타그램에 65,000장의 사진이 올라옵니다." },
  { id: 108, category: "tech", emoji: "🛰️", title: "GPS는 상대성 이론 없이 작동 불가", content: "GPS 위성의 38마이크로초 보정이 없으면 하루에 약 10km의 오차가 발생합니다." },
  { id: 109, category: "tech", emoji: "🖨️", title: "3D 프린터는 인공 장기를 만들 수 있다", content: "2019년 텔아비브 대학에서 환자의 세포로 만든 세계 최초의 3D 프린팅 심장을 공개했습니다." },
  { id: 110, category: "tech", emoji: "🔋", title: "세계에서 가장 오래 작동 중인 배터리는 184년째", content: "옥스퍼드 대학의 '옥스퍼드 전기 종'은 1840년부터 작동 중입니다. 배터리를 분해하면 기록이 깨지므로 아무도 열어보지 않습니다." },
  { id: 111, category: "tech", emoji: "🌐", title: "위키피디아 전체를 출력하면 약 7,473권", content: "영어 위키피디아를 책으로 출력하면 약 7,473권, 약 410만 페이지입니다. 매일 약 17,000건의 편집이 이루어집니다." },
  { id: 112, category: "tech", emoji: "🖥️", title: "최초의 1GB 하드디스크는 냉장고만 했다", content: "1980년 IBM 3380의 무게는 약 250kg, 가격은 약 $40,000(현재 가치 약 $140,000)이었습니다. 현재 1TB 마이크로SD 카드는 손톱 크기입니다." },
  { id: 113, category: "tech", emoji: "📞", title: "전 세계 전화번호가 부족해지고 있다", content: "전화번호 체계는 원래 수억 명 규모를 상정했지만, 스마트폰, IoT 기기의 폭증으로 많은 국가에서 번호가 부족해지고 있습니다. 한국도 010 번호 포화가 예상됩니다." },
  { id: 114, category: "tech", emoji: "🔒", title: "양자 컴퓨터는 현재 암호를 모두 깰 수 있다", content: "충분히 큰 양자 컴퓨터는 RSA 암호를 쇼어 알고리즘으로 깰 수 있습니다. 이에 대비한 '포스트 양자 암호학'이 활발히 연구 중이며, NIST가 2024년 표준을 발표했습니다." },
  { id: 115, category: "tech", emoji: "🎬", title: "넷플릭스는 원래 DVD 우편 배달 서비스였다", content: "1997년 창업한 넷플릭스의 원래 모델은 DVD를 우편으로 배달하는 것이었습니다. 스트리밍 서비스는 2007년에야 시작되었고, 2023년 DVD 사업을 완전히 종료했습니다." },
  { id: 116, category: "tech", emoji: "🎵", title: "Spotify는 해적질을 막기 위해 만들어졌다", content: "Spotify 창업자 다니엘 에크는 '해적판보다 더 좋은 서비스를 만들면 사람들이 합법적으로 음악을 듣게 될 것'이라는 아이디어로 시작했습니다." },
  { id: 117, category: "tech", emoji: "🏠", title: "아마존은 원래 책만 파는 사이트였다", content: "제프 베조스가 1994년 차고에서 시작한 아마존은 온라인 서점이었습니다. 이름 후보에는 'Relentless.com'도 있었는데, 이 도메인을 지금 쳐도 아마존으로 연결됩니다." },
  { id: 118, category: "tech", emoji: "🐦", title: "트위터의 원래 이름은 'twttr'이었다", content: "2006년 잭 도시가 만든 트위터의 초기 이름은 모음을 뺀 'twttr'이었습니다. 첫 트윗은 '방금 내 twttr을 설정 중(just setting up my twttr)'이었고, 2021년 NFT로 290만 달러에 판매되었습니다." },
  { id: 119, category: "tech", emoji: "🎮", title: "테트리스는 소련에서 만들어졌다", content: "1984년 소련 과학자 알렉세이 파지트노프가 만든 테트리스는 역사상 가장 많이 팔린 게임(약 5억 카피)입니다. 냉전 시대 저작권 분쟁의 중심이었습니다." },
  { id: 120, category: "tech", emoji: "📸", title: "인스타그램은 출시 2시간 만에 서버가 다운됐다", content: "2010년 10월 6일 출시된 인스타그램은 2시간 만에 서버가 다운될 정도로 인기를 끌었습니다. 24시간 만에 25,000명이 가입했고, 2년 후 페이스북이 10억 달러에 인수했습니다." },
  { id: 121, category: "tech", emoji: "🔊", title: "알렉사의 이름은 고대 도서관에서 따왔다", content: "아마존의 AI 비서 알렉사는 고대 이집트의 알렉산드리아 도서관에서 이름을 따왔습니다. '모든 지식의 저장소'라는 의미를 담고 있습니다." },
  { id: 122, category: "tech", emoji: "🕹️", title: "최초의 비디오 게임은 1958년에 만들어졌다", content: "브룩헤이븐 국립연구소의 물리학자 윌리엄 히긴보섬이 오실로스코프로 'Tennis for Two'를 만들었습니다. 이것이 최초의 비디오 게임이며, 퐁(Pong)보다 14년 앞섭니다." },
  { id: 123, category: "tech", emoji: "🤳", title: "'셀카'라는 단어는 호주에서 시작됐다", content: "2002년 한 호주인이 온라인 포럼에 자신의 부상 사진을 올리며 'sorry about the focus, it was a selfie'라고 쓴 것이 'selfie'의 최초 기록입니다. 2013년 옥스퍼드 올해의 단어로 선정되었습니다." },
  { id: 124, category: "tech", emoji: "🦾", title: "인공 피부가 촉감을 느낄 수 있다", content: "스탠퍼드 연구팀이 개발한 인공 피부는 압력, 온도, 습도를 감지하여 신경 신호로 변환합니다. 의수 착용자가 물체의 부드러움과 단단함을 구별할 수 있게 되었습니다." },
  { id: 125, category: "tech", emoji: "🧬", title: "DNA에 데이터를 저장할 수 있다", content: "1그램의 DNA에 약 215PB(페타바이트)의 데이터를 저장할 수 있습니다. 전 세계의 모든 데이터를 구두상자 크기의 DNA에 담을 수 있는 셈입니다. 수천 년간 보존도 가능합니다." },

  // ===== 언어 (25개) =====
  { id: 126, category: "language", emoji: "🗣️", title: "'OK'는 세계에서 가장 많이 쓰이는 단어", content: "OK의 기원은 1839년 보스턴 신문에서 'Oll Korrect'의 약자로 처음 사용된 것입니다." },
  { id: 127, category: "language", emoji: "✍️", title: "한글은 세계에서 가장 과학적인 문자 체계", content: "한글은 1443년 세종대왕이 발음 기관의 모양을 본떠 만들었습니다. ㄱ은 혀가 목구멍을 막는 모양입니다." },
  { id: 128, category: "language", emoji: "🔤", title: "영어의 가장 흔한 글자는 'E'가 아닐 수도 있다", content: "소설가 어니스트 빈센트 라이트는 'E' 없이 소설 전체를 쓴 'Gadsby'를 집필했습니다." },
  { id: 129, category: "language", emoji: "📚", title: "세계에서 가장 긴 단어는 189,819글자", content: "타이틴 단백질의 화학명은 189,819글자로 발음하는 데 약 3.5시간이 걸립니다." },
  { id: 130, category: "language", emoji: "🇯🇵", title: "일본어에는 '파란'과 '초록'의 구분이 모호하다", content: "일본어에서 '青(아오)'는 파란색과 초록색을 모두 포함했습니다. '사피어-워프 가설'의 대표적 사례입니다." },
  { id: 131, category: "language", emoji: "🏷️", title: "가장 많은 뜻을 가진 영어 단어는 'run'", content: "옥스퍼드 영어사전에서 'run'은 645개 이상의 의미를 가집니다. 'set'은 430개로 2위입니다." },
  { id: 132, category: "language", emoji: "🔁", title: "'buffalo' 8개로 올바른 문장이 된다", content: "'Buffalo buffalo Buffalo buffalo buffalo buffalo Buffalo buffalo'는 문법적으로 완벽한 영어 문장입니다." },
  { id: 133, category: "language", emoji: "🤫", title: "세상에서 가장 짧은 완전한 문장은 'Go'", content: "'Go!'는 주어(you, 생략)와 동사를 갖춘 완전한 문장입니다. 가장 긴 문장은 프루스트의 823단어짜리 문장입니다." },
  { id: 134, category: "language", emoji: "💬", title: "이모지는 일본어에서 왔다", content: "이모지(emoji)는 일본어 '絵文字(에모지, 그림문자)'에서 왔습니다. 1999년 176개로 시작해 현재 3,600개 이상입니다." },
  { id: 135, category: "language", emoji: "🔤", title: "알파벳 순서는 3,000년간 거의 안 변했다", content: "페니키아 문자의 순서 'aleph, beth, gimel...'이 현대 'A, B, C...'로 거의 그대로 이어졌습니다." },
  { id: 136, category: "language", emoji: "🗺️", title: "2주에 1개씩 언어가 사라지고 있다", content: "현재 약 7,000개의 언어가 존재하지만 약 2주에 하나씩 소멸하고 있습니다. 일부 언어는 화자가 단 1명입니다." },
  { id: 137, category: "language", emoji: "🔠", title: "'Typewriter'는 키보드 한 줄로 칠 수 있다", content: "'typewriter'는 QWERTY 키보드의 맨 윗줄(QWERTYUIOP)만으로 칠 수 있는 가장 긴 영어 단어 중 하나입니다." },
  { id: 138, category: "language", emoji: "📝", title: "셰익스피어가 만든 영어 단어는 1,700개 이상", content: "셰익스피어는 'lonely', 'generous', 'assassination', 'bedroom', 'eyeball' 등 1,700개 이상의 영어 단어를 처음 사용했거나 만들었습니다." },
  { id: 139, category: "language", emoji: "🧮", title: "중국어에는 알파벳이 없다", content: "중국어는 알파벳 체계가 아닌 표의문자 체계입니다. 약 50,000개의 한자가 존재하며, 일상에서는 약 3,000~5,000개가 사용됩니다. 각 글자가 의미 단위입니다." },
  { id: 140, category: "language", emoji: "🔊", title: "세계에서 가장 많은 모음을 가진 언어는?", content: "가봉의 !Xóõ 언어는 100개 이상의 음소를 가지며 세계에서 가장 많은 소리를 사용합니다. 클릭음(혀를 차는 소리)만 수십 가지입니다." },
  { id: 141, category: "language", emoji: "🆎", title: "한국어의 '아'와 '어'는 외국인에게 같은 소리다", content: "한국어의 모음 구별은 세계적으로 상당히 정밀한 편입니다. 'ㅓ'와 'ㅗ', 'ㅐ'와 'ㅔ' 구분은 많은 외국인 학습자가 어려워하는 부분입니다." },
  { id: 142, category: "language", emoji: "🖋️", title: "아라비아 숫자는 사실 인도에서 왔다", content: "우리가 사용하는 1,2,3...은 '아라비아 숫자'라 불리지만 실제 기원은 인도입니다. 아랍 상인들이 유럽에 전파했기 때문에 그렇게 불리게 되었습니다." },
  { id: 143, category: "language", emoji: "🔤", title: "로마 숫자에는 0이 없다", content: "로마 숫자 체계(I, V, X, L, C, D, M)에는 0을 나타내는 기호가 없습니다. 0의 개념은 인도에서 발명되어 7세기에 아랍을 거쳐 유럽에 전해졌습니다." },
  { id: 144, category: "language", emoji: "💡", title: "'유레카'는 나체로 달리며 외친 말이다", content: "아르키메데스가 목욕 중 부력의 원리를 발견하고 너무 기뻐 옷도 입지 않은 채 거리로 뛰어나가 '유레카!(발견했다!)'를 외쳤다는 유명한 일화입니다." },
  { id: 145, category: "language", emoji: "🌐", title: "에스페란토는 인공적으로 만든 국제어이다", content: "1887년 폴란드의 안과의사 자멘호프가 세계 평화를 위해 만든 언어입니다. 현재 약 200만 명이 사용하며, 구글 번역에도 포함되어 있습니다." },
  { id: 146, category: "language", emoji: "📖", title: "'Goodbye'는 'God be with ye'의 축약형이다", content: "영어의 'Goodbye'는 16세기의 'God be with ye(신이 함께하기를)'가 축약된 것입니다. 비슷하게 '안녕히 가세요'도 '편안히(安寧) 가시라'는 축복의 의미입니다." },
  { id: 147, category: "language", emoji: "🎭", title: "'salary'는 소금에서 왔다", content: "'salary(급여)'는 라틴어 'salarium(소금 수당)'에서 유래했습니다. 고대 로마 군인들이 소금으로 급여를 받았다는 설에서 비롯되었습니다." },
  { id: 148, category: "language", emoji: "🌍", title: "파푸아뉴기니에는 800개 이상의 언어가 있다", content: "파푸아뉴기니는 인구 약 900만 명에 800개 이상의 언어가 존재하는, 언어 다양성이 세계 최고인 나라입니다. 산악 지형이 부족 간 교류를 막아 언어가 독립적으로 발전했습니다." },
  { id: 149, category: "language", emoji: "✨", title: "히브리어는 2,000년 만에 부활한 유일한 언어다", content: "히브리어는 기원후 약 200년부터 일상어로 사라졌지만, 19세기 말 엘리에제르 벤 예후다의 노력으로 일상 언어로 부활했습니다. 현재 이스라엘의 공용어입니다." },
  { id: 150, category: "language", emoji: "🔢", title: "한국어의 숫자 체계는 2가지이다", content: "한국어는 고유어 수(하나, 둘, 셋)와 한자어 수(일, 이, 삼) 두 가지 체계를 사용합니다. 시간을 말할 때 시는 고유어, 분은 한자어를 쓰는 등 용도가 다릅니다." },
];
