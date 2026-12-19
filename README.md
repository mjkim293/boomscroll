# 💡 Boomscroll.

**Socially acceptable doomscrolling.**

[앱 열기 / Try the app](https://boomscroll.lovable.app) · [한국어](#한국어) · [English](#english)

---

## 한국어

### 스크롤은 계속. 내용은 조금 다르게.

손가락은 계속 내리고 싶은데, 타임라인의 소음에는 지쳤다면?

Boomscroll은 무의미한 둠스크롤링을 **호기심, 지적 유희, 그리고 가끔은 완전히 쓸데없는 웃음**으로 바꿔보려는 웹 앱입니다. 과학 상식 하나, 사고실험 하나, 뜬금없는 식사 메뉴 룰렛 하나. 생각할 거리와 쉬어갈 거리가 같은 피드에 섞여 있습니다.

공부하러 오는 곳은 아닙니다. 그냥 넘기다가 “잠깐, 이건 좀 재밌는데?” 하는 곳입니다.

### 주요 기능

| 기능 | 설명 |
| --- | --- |
| 지식 피드 | 과학·역사·심리·자연·기술·언어 카드를 카테고리별로 탐색 |
| 다양한 지적 유희 | 퀴즈, 진짜/가짜, 어휘, 명언, 사고실험, 추리, 명화·소설, 상형문자 콘텐츠 |
| 아까 그거 기억나요? | 지나간 지식이 퀴즈로 다시 등장. 틀리면 관련 카드를 다시 노출하고, 맞춘 내용은 해당 세션의 재출제 대상에서 제외 |
| 길어지는 호칭 | 정답을 맞힐수록 점점 과장되는 유저 호칭 |
| 감각 미니게임 | 반응속도, 패턴 기억, 순서 탭, 스트룹 게임과 장난스러운 도발 |
| 24종 Fun 카드 | 메뉴 룰렛, 매직 8볼, 전생 동물, 오늘의 초능력, BGM 추천, 유령 탐지기, 핑계 생성기 등 |
| 개발자와 친해지기 | 호감도 단계에 따라 개발자 TMI 해금, 취향 퀴즈와 메시지·투표 코너 |
| 스크롤 마일스톤 | 피드 중간에 등장하는 유머러스한 성취 카드 |
| 키워드 위키 | 지원되는 키워드에서 Wikipedia / 나무위키 선택, 앱 내 열람과 3분 알림 |
| 어처구니없는 닉네임 | 처음 포함 총 3번 자동 생성. 마지막 기회를 쓰면 강제 확정 |
| 한국어 / 영어 모드 | 우측 언어 버튼으로 전환. 일본어는 향후 추가 예정 |
| 카드 휴지통 | 넘겨서 버린 카드 목록 확인 및 휴지통에서 제거 |

### 현재 버전에 관한 안내

- 별도 회원가입이나 앱 서버 없이 실행되는 프론트엔드 앱입니다. 콘텐츠는 `src/data/`에 포함되어 있으며 기본 실행에 API 키가 필요하지 않습니다.
- 닉네임, 언어·위키 설정, 호감도, 일부 게임 기록과 휴지통 등은 브라우저의 `localStorage`에 저장됩니다. 기기 간 동기화는 없으며 브라우저 데이터를 지우면 해당 기록도 사라집니다. 일부 진행 상태는 새로고침 시 초기화됩니다.
- 미니게임의 순위·유저 수와 Fun 카드 투표 수치는 **유머를 위한 가상 데이터**입니다. 실제 사용자 통계가 아닙니다.
- 개발자에게 보내는 메시지는 현재 브라우저에만 저장되며, 개발자에게 실제 전송되지 않습니다.
- 영어 콘텐츠와 언어 전환이 포함되어 있지만, 일부 Fun 카드·호감도·앱 내 브라우저 문구는 한국어로 남아 있습니다.
- 초능력, 전생, 유령 탐지 등은 실제 분석 기능이 아닌 오락용 콘텐츠입니다. BGM은 준비된 추천 결과를 보여주며 AI 음악을 생성하지 않습니다.
- 커피 후원 버튼은 현재 Buy Me a Coffee 기본 주소를 가리킵니다. 실제 후원을 받으려면 `src/components/SupportCard.tsx`의 주소를 개발자 개인 페이지로 변경해야 합니다.

### 로컬 실행

저장소를 복제하거나 내려받은 뒤, 프로젝트 폴더에서 실행합니다. [Bun](https://bun.sh)이 필요합니다.

```sh
bun install
bun run dev
```

브라우저에서 **http://localhost:8080**을 엽니다.

| 명령 | 용도 |
| --- | --- |
| `bun run dev` | 개발 서버 |
| `bun run build` | 배포용 파일 생성 (`dist/`) |
| `bun run preview` | 생성한 배포 파일 로컬 확인 |
| `bun run test --maxWorkers=2` | Vitest 테스트 실행 |
| `bun run lint` | ESLint 검사 |

### 기술 스택

React 18 · TypeScript · Vite 5 · React Router 6 · Tailwind CSS 3 · shadcn/ui · Radix UI · Lucide · TanStack Query · Vitest

### 프로젝트 구조

```text
src/
├── components/   # 피드 카드, 미니게임, 설정, UI
├── contexts/     # 언어와 위키 출처 설정
├── data/         # 한국어·영어 콘텐츠
├── hooks/        # 호감도, 퀴즈 재등장, Fun 카드, 휴지통
├── lib/          # 공통 유틸리티와 가상 랭킹
├── pages/        # 피드, 휴지통, 404 화면
└── test/         # 테스트와 테스트 설정
public/           # 전구 파비콘 등 정적 파일
```

### 배포 및 기여

`bun run build` 후 생성되는 `dist/`를 정적 웹 호스팅에 배포할 수 있습니다. React Router를 사용하므로 `/trash` 같은 경로를 직접 열 때도 `index.html`을 제공하는 SPA fallback 설정이 필요합니다.

버그, 콘텐츠 오류, 번역 개선, 재미있는 카드 아이디어는 이 저장소의 Issues 또는 Pull Request로 제안해 주세요. 지적 유희의 톤을 지켜주세요. 가르치기보다는 호기심을 자극하는 방향을 좋아합니다.

---

## English

### Keep scrolling. Change what you scroll through.

Still want to scroll, but tired of the noise in your timeline?

Boomscroll is a web app that aims to turn mindless doomscrolling into **curiosity, intellectual play, and the occasional gloriously pointless laugh**. A science fact, a thought experiment, an unexpected meal roulette. Things to think about and things to relax with, all in the same feed.

Not a classroom. Just a place to scroll until something makes you go, “Wait, that's actually interesting.”

### Features

| Feature | Description |
| --- | --- |
| Knowledge feed | Browse science, history, psychology, nature, technology, and language cards by category |
| Intellectual playground | Quizzes, real-or-fake challenges, vocabulary, quotes, thought experiments, deductions, art, literature, and hieroglyphs |
| Remember that one? | Previously seen facts return as quizzes. Wrong answers queue the related card again; correct answers remove that fact from quiz eligibility for the current session |
| Ever-growing titles | Your user title gets increasingly exaggerated as you answer correctly |
| Sensory mini-games | Reaction speed, pattern memory, sequential tapping, and Stroop challenges with playful taunts |
| 24 Fun card types | Meal roulette, Magic 8 Ball, past-life animals, daily superpowers, BGM recommendations, ghost detection, excuse generators, and more |
| Befriend the developer | Affinity levels unlock developer trivia, alongside preference quizzes, messages, and playful polls |
| Scrolling milestones | Humorous achievement cards sprinkled through the feed |
| Keyword wiki links | Choose Wikipedia or Namu Wiki for supported keywords, with an in-app viewer and a three-minute reminder |
| Absurd nicknames | Three generated names total, including the first. Use the final chance and that name becomes yours automatically |
| Korean / English mode | Switch with the language button on the right. Japanese is planned for a future update |
| Card trash | View discarded cards and remove them from the trash list |

### Current version notes

- This is a frontend app with no separate account system or app server. Content is bundled in `src/data/`; no API keys are required for basic local use.
- Nicknames, language and wiki preferences, affinity, some game records, and trash are stored in browser `localStorage`. There is no cross-device sync. Clearing browser data removes these records; some progress resets on refresh.
- Game ranks, user counts, and Fun card poll numbers are **fictional, for entertainment**—not live user statistics.
- Developer messages are currently saved only in the browser. They are not actually delivered to the developer.
- English content and language switching are included, but some Fun cards, affinity labels, and in-app browser text remain in Korean.
- Superpowers, past lives, and ghost detection are entertainment, not real analysis. BGM cards show predefined recommendations rather than generating AI music.
- The coffee support button currently links to the generic Buy Me a Coffee homepage. To accept donations, replace the URL in `src/components/SupportCard.tsx` with the developer's personal page.

### Run locally

Clone or download this repository, then run the following in the project directory. Requires [Bun](https://bun.sh).

```sh
bun install
bun run dev
```

Open **http://localhost:8080** in your browser.

| Command | Purpose |
| --- | --- |
| `bun run dev` | Start the development server |
| `bun run build` | Generate production files in `dist/` |
| `bun run preview` | Preview the production output locally |
| `bun run test --maxWorkers=2` | Run Vitest tests |
| `bun run lint` | Run ESLint |

### Tech stack

React 18 · TypeScript · Vite 5 · React Router 6 · Tailwind CSS 3 · shadcn/ui · Radix UI · Lucide · TanStack Query · Vitest

### Project structure

```text
src/
├── components/   # Feed cards, mini-games, settings, UI
├── contexts/     # Language and wiki source preferences
├── data/         # Korean and English content
├── hooks/        # Affinity, returning quizzes, Fun cards, trash
├── lib/          # Shared utilities and fictional rankings
├── pages/        # Feed, trash, and 404 screens
└── test/         # Tests and test setup
public/           # Static files, including the lightbulb favicon
```

### Deployment and contributions

Run `bun run build` and deploy the generated `dist/` directory to a static web host. Because the app uses React Router, configure an SPA fallback to `index.html` so direct visits to paths such as `/trash` work.

Bug reports, factual corrections, translation improvements, and ridiculous card ideas are welcome through this repository's Issues or Pull Requests. Keep the tone playful: spark curiosity rather than lecture.
