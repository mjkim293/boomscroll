# 💡 Boomscroll.

**Socially acceptable doomscrolling.**

[앱 열기 / Try the app](https://boomscroll.lovable.app) · [한국어](#한국어) · [English](#english)

---

## English

**You were going to scroll anyway.** Might as well learn something.

Boomscroll is a web app for people who want intellectual stimulation but aren't particularly enthusiastic about putting their phones down.

Read a science fact. Decode a hieroglyph. Fall into a thought experiment. Discover what animal you allegedly were in a past life. Finally, decide what to eat for dinner.

All in the same feed. There is no particular order to this.

### Things that somehow became features

| Feature | What it does |
| --- | --- |
| Accidental learning | Science, history, psychology, nature, technology, and language. Rabbit holes included. |
| Unsolicited intellectual challenges | Quizzes, vocabulary, real-or-fake challenges, deductions, thought experiments, art, literature, hieroglyphs, and quotes. |
| Remember that one? | Previously seen facts come back as quizzes. Get one wrong and its source card returns. Get it right and the fact leaves the quiz pool for the current session. |
| Unreasonably prestigious titles | Your title gets increasingly ridiculous as you answer correctly. Comes with no actual authority. |
| Brain-finger coordination | Reaction speed, pattern memory, sequential tapping, and Stroop mini-games. The app may occasionally pick a fight with you. |
| 24 types of questionable entertainment | Meal roulette, Magic 8 Ball, past-life animals, daily superpowers, BGM recommendations, ghost detection, excuse generators, and more. Don't ask why these are in an educational app. |
| Befriend the developer | Unlock developer trivia through affinity levels, preference quizzes, messages, and polls. Nobody asked for this, either. |
| Scrolling milestones | Get rewarded for continuing to scroll. Whether congratulations are in order is debatable. |
| Wiki rabbit holes | Open Wikipedia or Namu Wiki from supported keywords. A three-minute reminder gently suggests that you come back. |
| Assigned identity | Three generated nicknames, including the first. Use your final chance and that name is yours, at least in this browser. |
| Korean / English mode | Switch languages freely. Japanese is planned for a future update. |
| Card trash | Revisit discarded cards or remove them from the trash list. |

### Frequently Unasked Questions

**Is this a productivity app?**  
Let's not get carried away.

**Is this an educational app?**  
Technically.

**Will this cure my doomscrolling habit?**  
No promises. You might become more interesting at dinner parties, though.

**Why can I befriend the developer?**  
Why shouldn't you?

### Technical stack & current state

- **Frontend:** TypeScript / TSX, component-based interface
- **Content:** Bundled local data in `src/data/`
- **Persistence:** Browser `localStorage`
- **Hosting:** Lovable
- **Backend / authentication:** None; no API keys required for basic use.

Nicknames, language and wiki preferences, affinity, some game records, and discarded cards are stored locally. No cross-device sync; clearing browser data removes these records, and some progress resets on refresh.

Ranks, user counts, and poll results are fictional and intended for entertainment. Developer messages are stored locally and are not delivered. Some entertainment cards, affinity labels, and in-app browser text remain in Korean. Supernatural assessments are fictional, and BGM recommendations are predefined rather than AI-generated. The coffee button currently links to the general Buy Me a Coffee homepage, not a configured personal donation page.

---

Not every second of your life needs to be productive.

But if you're going to keep scrolling, you might as well make it interesting.


## 한국어

둠스크롤링을 줄이기 위해 스크롤하는 앱을 만들었습니다.

과학, 역사, 심리, 언어, 예술부터 전생과 저녁 메뉴까지. 평소에는 굳이 찾아볼 일이 없는 것들이 한 피드에 나옵니다.

사용 시간이 줄어들지는 모르겠습니다. 그 시간에 상형문자를 하나쯤 더 알게 될 수는 있습니다.

### 주요 기능

| 기능 | 설명 |
| --- | --- |
| 지식 피드 | 과학, 역사, 심리, 자연, 기술, 언어. 관심 있는 분야만 골라 볼 수 있습니다. |
| 지적 유희 | 퀴즈, 진짜/가짜, 어휘, 명언, 사고실험, 추리, 명화, 소설, 상형문자. |
| 아까 그거 | 아까 넘긴 카드가 퀴즈로 다시 나옵니다. 틀리면 원래 카드도 돌아옵니다. 맞히면 해당 세션 동안은 재출제하지 않습니다. |
| 칭호 | 정답을 맞힐수록 호칭이 길어집니다. 직급과 처우에는 변동이 없습니다. |
| 미니게임 | 반응속도, 패턴 기억, 순서 탭, 스트룹 게임. 앱과의 관계가 다소 서먹해질 수 있습니다. |
| Fun 카드 | 메뉴 룰렛, 매직 8볼, 전생 동물, 오늘의 초능력, BGM 추천, 유령 탐지기, 핑계 생성기 등 24종. |
| 개발자 호감도 | 호감도가 오르면 굳이 알 필요 없었던 정보를 더 알게 됩니다. |
| 스크롤 업적 | 일정량을 스크롤하면 축하받습니다. 둠스크롤링 방지 앱입니다. |
| 위키 탐방 | 지원하는 키워드에서 Wikipedia 또는 나무위키로 이동할 수 있습니다. 3분 후 알림이 옵니다. |
| 닉네임 | 처음 받은 이름이 마음에 들지 않으면 두 번 더 뽑을 수 있습니다. 세 번째부터는 그냥 본인입니다. |
| 한국어 / 영어 | 피드에서 언어를 전환할 수 있습니다. 일본어는 추후 추가 예정입니다. |
| 카드 휴지통 | 지나간 카드 중 버린 카드를 확인하거나 휴지통 목록에서 제거할 수 있습니다. |

### 자주 묻지 않는 질문

**생산성 앱인가요?**  
저녁 메뉴를 정하는 데는 도움이 됩니다.

**교육용 앱인가요?**  
그런 카드도 있습니다.

**순위는 실제 사용자 기준인가요?**  
아닙니다. 다소 치열한 가상의 경쟁입니다.

### 기술 스택 및 현재 버전

- **프론트엔드:** TypeScript / TSX 기반 컴포넌트 UI
- **콘텐츠:** `src/data/`에 포함된 로컬 데이터
- **저장:** 브라우저 `localStorage`
- **배포:** Lovable
- **백엔드·로그인:** 별도 서버 및 회원가입 없음. 기본 실행에 API 키 불필요.

닉네임, 언어·위키 설정, 호감도, 일부 게임 기록과 휴지통은 현재 브라우저에 저장됩니다. 기기 간 동기화는 없으며 브라우저 데이터를 삭제하면 기록도 사라집니다. 일부 진행 상태는 새로고침 시 초기화됩니다.

게임 순위, 유저 수, 투표 수치는 오락용 가상 데이터입니다. 개발자에게 보내는 메시지는 브라우저에만 저장되며 실제로 전송되지 않습니다. 영어 모드에서도 일부 카드와 UI는 한국어로 표시됩니다.

전생, 초능력, 유령 탐지는 오락용 콘텐츠입니다. BGM은 미리 준비된 추천으로 AI 음악을 생성하지 않습니다. 커피 후원 버튼은 현재 Buy Me a Coffee 일반 홈페이지로 연결됩니다.

---

