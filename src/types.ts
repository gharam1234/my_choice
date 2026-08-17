export type TabType = 'home' | 'notes' | 'studio' | 'timeline' | 'tracker' | 'meditation';

export type AffirmationCategory = '자아실현' | '가족' | '직업/일' | '건강' | '행복';

export interface SomaticActionRoutine {
  id: string;
  triggerEmotion: string; // e.g. "화/분노가 올라올 때"
  somaticAnchor: string;  // e.g. "발바닥 닿는 느낌 & 턱/어깨 힘 풀기"
  valueAction: string;    // e.g. "존중의 마음으로 확인 질문 1개 하기"
  coreValue: string;      // e.g. "존중", "성장", "가족의 안정"
  createdAt: string;
}

export interface ABCDEJournalNote {
  id: string;
  adversity: string;       // A: 사건 (객관적 사실)
  belief: string;          // B: 내 안의 부정적 소설/믿음
  consequence: string;     // C: 결과 (감정 및 회피 행동)
  disputation: string;     // D: 반박 질문 및 인식 전환
  energizedStory: string;  // E: 주도적인 새로운 자율 스토리
  createdAt: string;
}

export interface AffirmationStory {
  id: string;
  category: AffirmationCategory;
  step1Value: string; // Step 1: 가치 정의
  step2Reason: string; // Step 2: 가치 이유
  step3Action: string; // Step 3: 실현 및 행동 계획
  createdAt: string;
  isSealed: boolean;
  sealedPeriod: '6개월' | '1년';
  sealedUntil: string;
  pastStory?: {
    date: string;
    step1Value: string;
    step2Reason: string;
    step3Action: string;
  };
}

export interface ValueConflict {
  domainA: string; // e.g. "직업적 성공"
  domainB: string; // e.g. "가족과의 시간"
  priorityStandard: '행복' | '자아실현';
  resolutionNotes: string;
}

export interface UserIdentity {
  coreValues: string[]; // Max 3 items e.g. ['가족', '경제적 자립', '성장']
  whyReason: string; // Why these values matter
  identityStatement: string; // Saying is Believing sentence
  updatedAt: string;
}

export interface ChoiceEntry {
  id: string;
  time: string; // e.g. "12:30"
  title: string;
  note: string;
  iconName: 'restaurant' | 'front_hand' | 'directions_walk' | 'coffee' | 'book' | 'self_improvement' | 'check_circle' | 'favorite';
}

export interface ReframingNote {
  id: string;
  originalText: string;
  values: string[];
  whyReason?: string; // Why this value matters in this situation
  reframedText: string;
  createdAt: string;
  category?: '직장인' | '수험생/취준생' | '가족/돌봄' | '일상';
}

export interface AudioTrack {
  id: string;
  title: string;
  subtitle: string;
  durationText: string;
  durationSeconds: number;
  category: string;
  iconName: string;
  synthPreset: 'binaural_calm' | 'deep_sleep' | 'physical_release' | 'mindful_focus';
}

export interface UserStats {
  autonomyIndex: number; // e.g., 75
  indexChange: number; // e.g., +15
  reframingCount: number;
  choicesCount: number;
  weeklyTrend: { day: string; score: number }[];
}

export interface WhatIHaveVsAmItem {
  id: string;
  whatIHave: string; // e.g. "직업, 성적, 타인의 평판, 실패 경험"
  whatIAm: string; // e.g. "이를 알아차리고 언제나 온전히 빛나는 자율적 의식"
  createdAt: string;
}
