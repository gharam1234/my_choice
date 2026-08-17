import { ChoiceEntry, AudioTrack, ReframingNote, UserStats, UserIdentity, WhatIHaveVsAmItem, AffirmationStory, SomaticActionRoutine, ABCDEJournalNote } from '../types';

export const INITIAL_ABCDE_NOTES: ABCDEJournalNote[] = [
  {
    id: 'abcde-1',
    adversity: '포트폴리오 작성을 하려고 노트북을 켰다.',
    belief: '포트폴리오가 너무 허접해. 제출해 봤자 거절당하고 남들에게 망신만 당할 거야.',
    consequence: '불안해지고 답답해서 유튜브를 보며 3시간 동안 미루고 시간을 허비함.',
    disputation: '지금 제출 준비 단계일 뿐인데 내 뇌가 거절이 두려워 100% 진짜인 것처럼 과장하고 있다. 부족한 게 있다면 수정하면 될 뿐, 내 존재 가치가 구겨지는 것은 아니다.',
    energizedStory: '타인에게 평가받기 위해 억지로 만드는 것이 아니라, 나의 성장과 내 삶의 자율성을 확립하기 위해 오늘 한 페이지를 내 힘으로 완성하기로 선택한다.',
    createdAt: '2026-08-03',
  },
];

export const INITIAL_SOMATIC_ROUTINES: SomaticActionRoutine[] = [
  {
    id: 'somatic-1',
    triggerEmotion: '💥 화/분노가 올라올 때',
    somaticAnchor: '👣 발바닥이 바닥에 닿는 느낌 & 턱/어깨 힘 10초 풀기',
    valueAction: '🤝 "존중"의 마음으로 "제가 놓친 부분이 어디인지 정확히 여쭤봐도 될까요?" 질문 1개 하기',
    coreValue: '존중 & 소통',
    createdAt: '2026-08-03',
  },
  {
    id: 'somatic-2',
    triggerEmotion: '😰 불안/걱정이 떠오를 때',
    somaticAnchor: '🫁 가슴과 배가 호흡으로 움직이는 감각 10초 관찰하기',
    valueAction: '📈 "성장"을 위해 회피하려던 핵심 포트폴리오 작업 2분만 일단 시작하기',
    coreValue: '직업적 성장',
    createdAt: '2026-08-03',
  },
  {
    id: 'somatic-3',
    triggerEmotion: '😔 자기비난("난 왜 이 모양이지?")이 들 때',
    somaticAnchor: '🫀 가슴 위에 손을 얹고 체온과 두근거림 느끼기',
    valueAction: '❤️ "연민"의 마음으로 "행동의 실수와 내 존재 가치는 별개다"라고 말해주기',
    coreValue: '자기 연민',
    createdAt: '2026-08-03',
  },
];

export const HOTLINK_IMAGES = {
  avatar1: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCIHs0liwB0CXmBadZjuAXGUUvKNGqoaJ5NylnqAlda9arAGzXrytOiNPvG906QZ8fzHWcrDjXmg7a7QW7CLM46CPV0R2mtLJ2P_7sU0-38CnLN0SB_hjeQyFAYiba_Bhz3NFc94z8DP1YVV6JK6K3Himxt6fQYg3O_LN5mAQ-Wi_kfLwk1mUqm15_gPMQ08o925VBQPHEQMRXDk4qOe8uJ32csJlyRLrBLv80Hj10WRYesLmAMYAH5',
  avatar2: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD6ArTSoT4fxYS6ifuRxR2IVxdR_ciwq66TlNE5O7ouVdgsgqFyjIyGsytyP_Je2OaaVfue44weJmWkNZQGyvk4PEMyMFWWiEW_4UxIur5PW1poHXCSB-SEag2l6ywXihnqreAnq-dJr1AFYsomDbidUcLxCw6qgtwMc1F1Xg2gvrjdlOZl4T7DkIugO9GNuJrWIPkzq5JhPOxZKou6AfA4AscKODa_XtJrDOLGFGyOBPvALPV8hjhG',
  morningBg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD6fmWNiiwOwzuxhc9xbB-kiieUgUKnVg-zQkupkgIgcfYWGUB9NirK67M1u6ri6c2XvxdZvtpBpzFLolJldh1mRZ53_9N4UGNBBma2H3FJBcgxT-JLZIH1L_iA0jcyDWRUZzkEug2mmyOhLqXbnFpNMpUa9DklbVNQhZ9oIaM7URZnERcIA81P0rppBPej_W7fTHiNHYfZde5901KTSJkIKl2yK81T1Rx0Uh5EAqMTKfhqq8lSm9mr',
};

export const INITIAL_AFFIRMATION_STORIES: AffirmationStory[] = [
  {
    id: 'story-1',
    category: '자아실현',
    step1Value: '타인의 시선이 아닌 내 내면의 진정한 성장과 자립',
    step2Reason: '외부 평가나 보상은 가변적이지만, 내가 스스로 정의한 성장은 내 존재 자체에 지속적인 의미와 평온을 주기 때문이다.',
    step3Action: '매주 주말 1시간 동안 타인의 성과와 나를 비교하지 않고, 오직 내 지난달과 현재의 성장을 기록하는 나만의 훈련을 지속한다.',
    createdAt: '2026-07-31',
    isSealed: true,
    sealedPeriod: '1년',
    sealedUntil: '2027-07-31',
    pastStory: {
      date: '2025-07-31',
      step1Value: '사회적으로 인정받는 직급과 안정적인 연봉',
      step2Reason: '남들에게 뒤처지면 내 인생이 실패한 것처럼 느꼈기 때문이다.',
      step3Action: '매일 야근하며 남들의 성과를 쫓아가려 애썼다.',
    },
  },
  {
    id: 'story-2',
    category: '가족',
    step1Value: '서로의 선택을 있는 그대로 존중하고 따뜻하게 들어주는 경청의 소통',
    step2Reason: '가족은 내 판단이나 조언을 증명하는 대상이 아니라, 무조건적인 안전지대이자 사랑의 근원이기 때문이다.',
    step3Action: '퇴근 후 가족들과 대화할 때 내 조언을 먼저 건네기보다, 온전히 상대방의 감정에 귀 기울이고 고개를 끄덕여준다.',
    createdAt: '2026-07-30',
    isSealed: true,
    sealedPeriod: '6개월',
    sealedUntil: '2027-01-30',
    pastStory: {
      date: '2025-07-30',
      step1Value: '말 잘 듣는 화목함과 내 방식대로의 돌봄',
      step2Reason: '가족들이 내 뜻대로 따라줘야 마음이 편했기 때문이다.',
      step3Action: '서로의 의견이 다르면 내 고집을 피우고 화를 냈다.',
    },
  },
  {
    id: 'story-3',
    category: '직업/일',
    step1Value: '전문성 기반의 문제 해결 능력과 주도적 기여',
    step2Reason: '일은 단순히 돈을 버는 수단이 아니라, 내 지적 능력과 창의성을 세상에 발현하는 소중한 장이기 때문이다.',
    step3Action: '매일 업무 시작 전 핵심 과제 1가지를 주도적으로 고르고 최선을 다해 완수한다.',
    createdAt: '2026-07-28',
    isSealed: false,
    sealedPeriod: '6개월',
    sealedUntil: '2027-01-28',
  },
];

export const INITIAL_USER_IDENTITY: UserIdentity = {
  coreValues: ['가족 돌봄', '경제적 자립', '성장'],
  whyReason: '사랑하는 가족의 안정을 지키고 타인의 시선이 아닌 내 삶의 주도적 성장과 자유를 확립하기 위해',
  identityStatement: '나는 [가족 돌봄과 경제적 자립, 성장]을 최우선 가치로 두고, 내 삶을 스스로 선택하고 지켜내는 사람이다.',
  updatedAt: '2026-07-31',
};

export const INITIAL_CHOICES: ChoiceEntry[] = [
  {
    id: 'choice-1',
    time: '12:30',
    title: '점심 메뉴 내 취향대로 고르기',
    note: '동료들이 모두 짜장면을 고를 때, 나는 내가 먹고 싶었던 짬뽕을 선택했다. 눈치 보지 않고 내 마음의 소리에 귀 기울인 순간.',
    iconName: 'restaurant',
  },
  {
    id: 'choice-2',
    time: '15:00',
    title: '거절하기',
    note: '무리한 업무 요청에 정중하게, 하지만 단호하게 안 된다고 말했다. 내 에너지를 지키기 위한 중요한 결정.',
    iconName: 'front_hand',
  },
  {
    id: 'choice-3',
    time: '18:45',
    title: '퇴근 후 10분 산책',
    note: '바로 집으로 가지 않고 공원을 한 바퀴 돌았다. 찬 공기를 마시며 하루의 스트레스를 털어내는 소중한 시간이었다.',
    iconName: 'directions_walk',
  },
];

export const INITIAL_REFRAMINGS: ReframingNote[] = [
  {
    id: 'reframe-1',
    originalText: '상사 눈치 보며 어쩔 수 없이 오늘도 야근하고 지옥철에 시달린다.',
    values: ['경제적 자립', '가족 돌봄'],
    whyReason: '내가 사랑하는 가족의 안정을 지키고 내 삶을 스스로 책임지기 위해',
    reframedText: '나는 내가 사랑하는 가족의 안정과 나의 경제적 자립을 위해, 오늘 이 직장 생활을 스스로 선택해서 해냈다.',
    createdAt: '2026-07-30 20:30',
    category: '직장인',
  },
  {
    id: 'reframe-2',
    originalText: '남들은 다 잘나가는데 나만 어쩔 수 없이 도서관에 갇혀 시험 공부를 해야 한다.',
    values: ['성장', '전문성'],
    whyReason: '타인의 인정이 아니라 내 지적 성장과 원하는 분야의 전문가가 되기 위해',
    reframedText: '나는 타인의 평가가 아닌 내 삶의 성장과 전문성을 구축하기 위해, 오늘 도서관에서의 시간을 주체적으로 선택했다.',
    createdAt: '2026-07-29 18:15',
    category: '수험생/취준생',
  },
];

export const INITIAL_WHAT_I_HAVE_VS_AM: WhatIHaveVsAmItem[] = [
  {
    id: 'item-1',
    whatIHave: '현재 직업, 수입 수준, 일시적인 업무 성과, 남들의 평가',
    whatIAm: '조건이 변해도 이 모든 상황을 고요히 알아차리고 내 가치를 스스로 결정하는 근원적 자아',
    createdAt: '2026-07-31',
  },
];

export const AUDIO_TRACKS: AudioTrack[] = [
  {
    id: 'track-1',
    title: '자율성 신경망 정착 가이드',
    subtitle: '신경계 이완 및 수면 통합 명상',
    durationText: '15:00',
    durationSeconds: 900,
    category: 'Autonomy Neural Guide',
    iconName: 'bedtime',
    synthPreset: 'binaural_calm',
  },
  {
    id: 'track-2',
    title: '교근·안구 이완 명상',
    subtitle: 'Deep Sleep Focus',
    durationText: '10 min',
    durationSeconds: 600,
    category: 'Deep Sleep',
    iconName: 'visibility',
    synthPreset: 'deep_sleep',
  },
  {
    id: 'track-3',
    title: '승모근 긴장 풀기',
    subtitle: 'Physical Release',
    durationText: '8 min',
    durationSeconds: 480,
    category: 'Physical Release',
    iconName: 'accessibility_new',
    synthPreset: 'physical_release',
  },
  {
    id: 'track-4',
    title: '마음 신념 지킴 명상',
    subtitle: 'Mindful Sovereignty',
    durationText: '5 min',
    durationSeconds: 300,
    category: 'Quick Calm',
    iconName: 'self_improvement',
    synthPreset: 'mindful_focus',
  },
];

export const INITIAL_USER_STATS: UserStats = {
  autonomyIndex: 75,
  indexChange: 15,
  reframingCount: 12,
  choicesCount: 28,
  weeklyTrend: [
    { day: '월', score: 62 },
    { day: '화', score: 68 },
    { day: '수', score: 65 },
    { day: '목', score: 71 },
    { day: '금', score: 75 },
    { day: '토', score: 80 },
    { day: '일', score: 82 },
  ],
};

