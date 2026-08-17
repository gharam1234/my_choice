# My Choice — Design Constitution

> 한 화면 한 결정. 자기 주도성을 회복하는 멘탈 노트.

이 문서는 모든 컴포넌트가 따라야 할 **단 하나의 미적 결정**과 그에 따른 토큰이다.
AI 슬롭(보라 글로우, 다크코스모스, 글래스모피즘, 글자 그라데이션, 둥둥 떠다니는 오브)을 의도적으로 배제한다.

---

## 1. 미적 방향 — Quiet Modernism × 손글씨 에세이 노트

**한 마디 정의**
> "일본/한국 미니멀리즘 작가의 책상 위, 차가운 잉크로 한 줄 적어 둔 노트."

**참고 레퍼런스**
- `Calm` 앱의 리딩 모드 (텍스트가 전면, 색은 배경)
- `lettering-daily`, `kinfolk` 매거진 (여백, 세리프, 절제된 사진)
- `Headspace` 일기 모드 (큰 카드, 단일 컬러, 그림자 거의 없음)
- 한국 에세이스트의 손글씨 한 줄 (`"오늘도 나는 내가 선택했다"`)

**명시적으로 거부하는 것 (Anti-slop)**
- ❌ 보라→인디고 글로우 그라데이션
- ❌ 네온 그림자 / 링 펄스
- ❌ 글래스모피즘 (backdrop-blur 카드)
- ❌ 영구 다크모스처 (검정 배경 + 형광 텍스트)
- ❌ 둥둥 떠다니는 그라데이션 오브
- ❌ `gradient-primary-text` (가짜 그라데이션 본문)
- ❌ Lucide 1개 아이콘 + 둥근 모서리 카드 = 카드 시그니처
- ❌ 보더 `1px solid rgba(255,255,255,0.06)` 모든 곳에

**핵심 어휘**
- 정직한 직선 (line), 살짝 둥근 모서리는 사진·도장 정도만
- 페이퍼 결을 띈 베이스, 잉크 텍스트
- 한 화면 한 메시지. 한 줄이 한 문단을 이긴다.

---

## 2. 토큰 (Tokens — 절대 잠금)

### 색상 — 4색 팔레트

```
--color-paper:        #F7F4EE   /* 베이스 라이트 — 따뜻한 미색 종이 */
--color-paper-deep:   #EFEADF   /* 종이 배경의 음영 (카드/패널) */
--color-ink:          #1B1A17   /* 본문 — 잉크 같은 짙은 갈색 */
--color-ink-soft:     #5C5852   /* 보조 텍스트 */
--color-rule:         #D9D2C2   /* 1px 가로선·구분선 */
--color-accent:       #7A4A2B   /* 차분한 탄 (茶) — 행동 1개에만 사용 */
--color-accent-soft:  #C8916B   /* 액센트의 명도 변형 */
--color-status-on:    #4A6B4A   /* 진행·완료 — 짙은 잎색 */
--color-status-off:   #B8B0A0   /* 비활성 — 옅은 모래색 */
```

- **다크 모드는 만들지 않는다.** 종이 결은 빛 아래서만 의미가 있다. 다크모드는 종이를 뒤집은 것과 같다.
- `accent`는 **화면당 1번만** 등장. 강조가 흔해지면 강조가 죽는다.
- HEX는 변형 없이 그대로 쓴다. 오버레이용 흰색 검정 rgba도 피한다 — `paper`/`paper-deep`로 계층을 만든다.

### 폰트 — 1쌍 페어링, Inter 없음

```
--font-display: "함석한옥 (Spoqa Han Sans) 같은 차분한 산스 대체"
               /* 후보: Pretendard Variable + weight 700만 헤딩 */
--font-serif:   "Noto Serif KR"   /* 본문 헤딩 — 세리프 무게, Calm 스타일 */
--font-mono:    "IBM Plex Mono KR"  /* 데이터·시각·숫자만 */
```

- **본문 = 세리프 (`Noto Serif KR`)**. 가독성 + 따뜻함.
- **헤딩 = 세리프 굵은 변** (Noto Serif KR weight 700 또는 Black)
- 보조 정보(메타·라벨)는 작은 산스 `Pretendard` 11px, 자간 +0.04em
- 숫자(자율성 지수, 통계)는 `IBM Plex Mono KR` — 데이터는 모노다움
- `Inter`, `Poppins`, `Space Grotesk`, `Geist` **절대 금지** (AI 슬롭 1순위 폰트)

### 간격 — 8px 그리드 + 여백 우선

```
--space-1: 4px
--space-2: 8px
--space-3: 12px
--space-4: 16px   /* 최소 카드 패딩 */
--space-6: 24px
--space-8: 32px   /* 카드 사이 표준 */
--space-12: 48px  /* 섹션 분리 */
--space-16: 64px  /* 페이지 상단 여백 (사이냇? NO, 차분한 브레스) */
```

- 한 화면에 위 여백 24px + 아래 여백 24px 기본
- **여백이 부족하면 콘텐츠가 산만해진다. 줄이지 않는다.**

### 모서리 — 정직한 직선, 살짝 둥근 정도

```
--radius-card:   4px   /* 거의 직선. 종이 모서리 */
--radius-tag:    999px /* 작은 도장형 라벨만 사용 */
--radius-photo:  0px   /* 사진은 네모. 종이에 붙인 것처럼 */
```

### 그림자 — 거의 없음

```
--shadow-lift: 0 1px 0 var(--color-rule)   /* 종이에 그림자 대신 1px 선 */
--shadow-page: 0 8px 24px rgba(27,26,23,0.06) /* 모달만 약하게 */
```

- 카드 호버 = `border` 진해짐 + 미세한 `translateY(-1px)`. 글로우 ✗
- 보더 = `1px solid var(--color-rule)`만. `rgba` 알파 보더 ✗

---

## 3. 컴포넌트 원칙

### 카드
- 기본: **보더리스**. 배경 `--color-paper-deep` + 위 1px 라인 또는 단순 분리.
- 호버: 보더 색 `--color-rule` → `--color-ink-soft`로 천천히 (250ms ease-out). 그림자 ✗
- 둥근 모서리 4px만. 사진/도장이 아니면 16px 이상 금지.
- 카드 안에 카드 — Cardocalypse ✗

### 버튼
- 1차: 종이 위에 잉크. 배경 `paper`, 보더 `1px solid ink`, 텍스트 `ink`. 호버 시 배경 `ink` + 텍스트 `paper`로 반전. transition 180ms.
- 2차(액센트): `--color-accent` 배경, `paper` 텍스트. 한 화면에 1개만.
- 아이콘만 단추: 32px 정사각형, 보더 없음. 호버 시 미세하게 `--color-paper-deep` 배경.
- **그라데이션 버튼 ✗. 둥근 알약(pill) 버튼 ✗ — 현재 `.btn-neon` 전체 대체 필요.**

### 입력
- input: 보더 없음. 하단 라인만 `1px solid var(--color-rule)` → 포커스 시 `2px solid var(--color-ink)`.
- placeholder: `ink-soft`. 진하게 만들지 않는다.
- 키보드 전용 ring: `outline: 2px solid var(--color-accent)`, offset 2px.

### 모션
- 진입: `opacity 0 → 1` + `translateY(4px → 0)`, 240ms `cubic-bezier(0.2, 0.7, 0.2, 1)`.
- stagger 30ms. (모든 요소 같은 fade-in ✗)
- 호버/포커스: 180ms `ease-out`.
- 트랜지션 ease 기본. **snap ✗.** 그림자/Glow로 강조 ✗.

### 아이콘
- Lucide 16px (채우기) 또는 20px (액션)
- 카드 위에 1개 큰 아이콘 = **AI 시그니처 패턴**. 쓰지 않는다. 아이콘은 액션 옆 또는 메타 정보 옆에만.
- 색: 항상 `ink` 또는 `ink-soft`. 액센트 사용 안 함.

### 모달
- 배경 오버레이: `rgba(27,26,23,0.5)` (잉크 50%)
- 모달 카드: `paper` 배경, `radius-card 4px`, `--shadow-page`
- 내용 max-width 480px, 좌우 패딩 24px

---

## 4. 콘텐츠 우선 — 결정 우선 순서

코드 작성 전에 이 순서를 따른다. AI 슬롭을 만드는 진짜 원인은 "결정 부재"다.

1. **이 화면에서 사용자가 원하는 결정은 한 개다.** 적어라. (예: "오늘의 부정적 신념을 한 줄로 적는다")
2. **그 결정에 필요한 한 줄 가이드**만 쓴다. 그 외는 모두 부수.
3. **그 후 화면을 그린다.** 카드가 먼저 ✗.

예: `Notes` 화면 = "오늘 부정적 자동사고 한 줄 적기 → 자동 반박 받기". 더 없다.

### 마이크로카피 규칙
- 마침표로 문장 끝내지 않는다 (한글 의문은 `?`로만)
- 한 줄 35자 이내. 넘으면 줄바꿈.
- 명령문보다 제안문: "적어볼까요" > "적으세요"
- 이모지 사용처: 액센트 1번 또는 메타 정보 표시 1번. **남발 ✗.**

---

## 5. 작업 흐름 — 새로운 화면·컴포넌트를 만들기 전

다음을 적어 답으로 제출한다. 답이 흐리면 시작하지 않는다.

```
A) 이 화면의 사용자는 누구인가 (한 명).
B) 이 화면에서 사용자가 원하는 결정은 무엇인가 (한 문장).
C) 그 결정을 내리는 데 필요한 정보는 정확히 무엇인가 (불필요한 것은 제외).
D) 그 결정의 결과는 어떻게 보여지는가 (다음 화면 또는 메시지).
E) 실패/로딩/빈 상태는 어떤 결을 띠는가.
```

끝나면 `index.css`의 토큰을 import한 컴포넌트만 작성한다. 토큰 외 색·그림자·그라데이션은 절대 인라인으로 넣지 않는다.

---

## 6. 금지어 / 퇴거 대상

다음 단어가 코드에 나타나면 즉시 대체한다.

| 단어/패턴 | 왜 안 되는가 | 대체 |
|---|---|---|
| `gradient-primary`, `gradient-*-text` | v0/Cursor/AI 슬롭 1순위 | 단색 잉크 + weight/spacing 강조 |
| `glow-primary`, `glow-secondary`, `ring-glow` | 네온 = AI | 1px 라인 또는 제거 |
| `glass*` 클래스 | 글래스모피즘은 2020 트렌드 끝 | 종이 `paper-deep` 배경 |
| `cosmos-orb-*` | 둥둥 떠다니는 그라데이션 오브 | 라인 + 흰 여백 |
| `backdrop-blur` | 글래스모피즘의 트리거 | 사용 안 함 |
| `Inter`, `Poppins`, `Space Grotesk`, `Geist` | AI 슬롭 폰트 1순위 | `Noto Serif KR` + `Pretendard` |
| `1px solid rgba(255,255,255,0.06)` | 다크모스 보더 패턴 | `1px solid var(--color-rule)` |
| `w-12 h-12 rounded-2xl` + Lucide 1개 | 카드 위 큰 아이콘 패턴 | 액션 옆 16px 또는 사용 안 함 |
| 영구 다크모드 (`#07070f`) | 다크 코스모스 | 따뜻한 종이 `#F7F4EE` |
| `bg-indigo-500/20` 등 Tailwind 인디고 클래스 | 보라 슬롭의 진입점 | `paper-deep` 또는 `accent` |

---

## 7. 한 줄 자가 점검

PR 또는 작업 종료 전에 코드/PR 본문 마지막에 한 줄로 답한다.

> "이 화면은 종이 위에 잉크로 적었다. 보라도 없고 글로우도 없다. 한 화면에 결정은 한 개다."

답할 수 없으면 그건 PR을 닫아라.

---

## 부록: 토큰 → 기존 코드 매핑

| 현재 위치 | 교체 |
|---|---|
| `--color-background: #07070f` → `--color-paper: #F7F4EE` | `index.css:36` |
| `--color-on-background: #e2e4f0` → `--color-ink: #1B1A17` | `index.css:37` |
| `--color-primary: #818cf8` → `--color-accent: #7A4A2B` | `index.css:7` |
| `--font-sans: "Inter"...` → `--font-serif: "Noto Serif KR"...` | `index.css:59` |
| `.glass*` 클래스 전부 | 제거. 카드 = `paper-deep` |
| `.glow-*`, `.ring-glow` | 제거 |
| `cosmos-orb-1/2/3` | 제거 |
| `.gradient-primary-text`, `.btn-neon` | 단색 잉크 + 반전 호버 버튼으로 대체 |
| `App.tsx:109-111` cosmos orb | 제거 |
| Header 우측 5개 둥근 알약 버튼 | 종이 위 작은 버튼 1~2개로 응축 |
| Hero 카드의 우상단 `radial-gradient` orb | 제거 |

다음 단계: 위 매핑대로 `index.css`와 `App.tsx`부터 토큰 잠금. 한 번에 한 파일.
