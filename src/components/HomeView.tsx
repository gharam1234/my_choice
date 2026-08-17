import React, { useState } from 'react';
import { Lock, Key, RefreshCw, Touchpad, Sparkles, ShieldCheck, Coins, ArrowRight, MessageSquareQuote } from 'lucide-react';
import { UserStats, UserIdentity } from '../types';

interface HomeViewProps {
  stats: UserStats;
  userIdentity?: UserIdentity;
  onStartEmergencyReframing: () => void;
  onOpenIdentitySetup: () => void;
  onOpenSelfWorthNote: () => void;
  onOpenABCDEModal?: () => void;
  onFetchNewInsight?: () => void;
  isLoadingInsight?: boolean;
}

export const HomeView: React.FC<HomeViewProps> = ({
  stats,
  userIdentity,
  onStartEmergencyReframing,
  onOpenIdentitySetup,
  onOpenSelfWorthNote,
  onOpenABCDEModal,
  onFetchNewInsight,
  isLoadingInsight = false,
}) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const circumference = 264;
  const dashOffset = circumference - (circumference * stats.autonomyIndex) / 100;

  return (
    <div className="flex-grow flex flex-col w-full max-w-[1040px] mx-auto px-5 md:px-10 gap-6 pb-12 pt-4 relative z-10 font-sans">

      {/* === User Core Identity Statement Banner === */}
      {userIdentity && (
        <section className="rounded-[4px] p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-paper-deep border border-outline">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 flex items-center justify-center shrink-0 bg-paper border border-outline">
              <ShieldCheck className="w-7 h-7 text-ink" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="inline-block py-0.5 px-2.5 text-[10px] font-bold tracking-wider uppercase bg-paper border border-outline text-ink-soft">
                  Self-Identity
                </span>
                <span className="text-[10px] text-ink-soft italic">Saying is Believing</span>
              </div>
              <p className="text-base md:text-lg font-bold text-ink leading-snug font-serif">
                &ldquo;{userIdentity.identityStatement}&rdquo;
              </p>
              {userIdentity.whyReason && (
                <p className="text-xs mt-1.5 text-ink-soft">
                  이유 — {userIdentity.whyReason}
                </p>
              )}
            </div>
          </div>
          <button
            onClick={onOpenIdentitySetup}
            className="px-4 py-2 text-xs font-semibold transition-all duration-300 shrink-0 bg-paper text-ink border border-outline"
            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--color-paper-container)'; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--color-paper)'; }}
          >
            정체성 수정
          </button>
        </section>
      )}

      {/* === Top Section: Hero & Autonomy Index === */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-5">

        {/* Hero Card */}
        <div
          className="md:col-span-8 rounded-[4px] p-8 flex flex-col justify-center relative bg-paper-deep border border-outline transition-all duration-300"
          onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--color-ink-soft)'; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--color-outline)'; }}
        >
          <div className="flex items-center justify-between mb-5">
            <span className="inline-block py-1 px-3 text-[10px] font-bold tracking-widest uppercase bg-paper text-ink-soft border border-outline">
              Daily Insight
            </span>

            {onFetchNewInsight && (
              <button
                onClick={onFetchNewInsight}
                disabled={isLoadingInsight}
                title="새로운 인사이트 불러오기"
                className="p-1.5 flex items-center gap-1 text-xs transition-all duration-300 text-ink-soft"
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = 'var(--color-ink)'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = 'var(--color-ink-soft)'; }}
              >
                <Sparkles className={`w-3.5 h-3.5 ${isLoadingInsight ? 'animate-spin' : ''}`} />
                <span className="hidden sm:inline">AI 인사이트</span>
              </button>
            )}
          </div>

          <h2 className="text-2xl md:text-3xl font-bold leading-tight mb-4 max-w-lg text-ink font-serif">
            &ldquo;어쩔 수 없는 상황 속에서도<br />선택의 주권은 나에게 있다&rdquo;
          </h2>
          <p className="text-base max-w-md leading-relaxed text-ink-soft">
            우리는 항상 상황을 통제할 순 없지만, 그 상황에 어떻게 반응할지는 온전히 우리의 몫입니다.
          </p>
        </div>

        {/* Autonomy Index Card */}
        <div className="md:col-span-4 rounded-[4px] p-8 flex flex-col items-center justify-center text-center bg-paper-deep border border-outline">
          <h3 className="text-xs font-bold tracking-widest uppercase mb-5 text-ink-soft">
            오늘의 자율성 지수
          </h3>

          <div className="relative w-36 h-36 flex items-center justify-center mb-3">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
              {/* 배경 트랙 — 종이의 1px 라인 */}
              <circle
                cx="50" cy="50" r="42"
                fill="none"
                stroke="var(--color-outline)"
                strokeWidth="6"
              />
              {/* 진행 링 — 잉크 단색 */}
              <circle
                cx="50" cy="50" r="42"
                fill="none"
                stroke="var(--color-ink)"
                strokeWidth="6"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                strokeLinecap="round"
                transform="rotate(-90 50 50)"
                style={{ transition: 'stroke-dashoffset 1.2s cubic-bezier(0.2, 0.7, 0.2, 1)' }}
              />
            </svg>
            <div className="flex flex-col items-center">
              <span className="text-3xl font-bold text-ink font-mono">{stats.autonomyIndex}%</span>
              <span className="text-xs font-semibold mt-1 text-status-on">안정적</span>
            </div>
          </div>

          <p className="text-xs text-ink-soft max-w-[180px]">
            어제보다 주도적인 선택이 <span className="text-ink font-bold">{stats.indexChange}%</span> 증가했습니다.
          </p>
        </div>
      </section>

      {/* === What I Have vs What I Am === */}
      <section className="rounded-[4px] p-6 flex flex-col sm:flex-row items-center justify-between gap-4 bg-paper-deep border border-outline">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 flex items-center justify-center shrink-0 bg-paper border border-outline">
            <Coins className="w-5 h-5 text-ink" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-ink">인정 중독 탈피: ‘What I Have’ vs ‘What I Am’</h4>
            <p className="text-xs mt-1 text-ink-soft max-w-md">
              지폐가 구겨져도 가치가 변하지 않듯, 직업·성과 등의 조건과 온전한 근원적 자아를 분리하세요.
            </p>
          </div>
        </div>
        <button
          onClick={onOpenSelfWorthNote}
          className="px-5 py-2.5 text-xs font-semibold flex items-center gap-2 shrink-0 transition-all duration-300 bg-paper text-ink border border-outline"
          onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--color-paper-container)'; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--color-paper)'; }}
        >
          <span>본질 분리 노트 작성</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>

      {/* === ABCDE Dispute Shortcut === */}
      {onOpenABCDEModal && (
        <section className="rounded-[4px] p-6 flex flex-col sm:flex-row items-center justify-between gap-4 bg-paper-deep border border-outline">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 flex items-center justify-center shrink-0 bg-paper border border-outline">
              <MessageSquareQuote className="w-6 h-6 text-ink" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="inline-block py-0.5 px-2.5 text-[10px] font-bold tracking-wider uppercase bg-paper text-ink-soft border border-outline">
                  mPFC Disputation
                </span>
              </div>
              <h4 className="text-sm font-bold text-ink">부정적 스토리 해체 &amp; AI 반박</h4>
              <p className="text-xs mt-1 text-ink-soft max-w-md">
                뇌가 자의적으로 지어낸 자동적 부정 소설(Belief)을 객관 해체하고, 맞춤형 반박 질문을 추천받으세요.
              </p>
            </div>
          </div>
          <button
            onClick={onOpenABCDEModal}
            className="px-5 py-2.5 text-xs font-semibold flex items-center gap-2 shrink-0 transition-all duration-300 bg-paper-container text-ink border border-outline cursor-pointer"
            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--color-paper-deep)'; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--color-paper-container)'; }}
          >
            <Sparkles className="w-4 h-4 text-ink" />
            <span>AI 반박 일기 쓰기</span>
          </button>
        </section>
      )}

      {/* === Reframing Interactive Flip Card === */}
      <section className="flex flex-col gap-3">
        <div className="flex items-baseline justify-between">
          <h3 className="text-xl font-bold text-ink font-serif">생각의 전환</h3>
          <span className="text-xs flex items-center gap-1.5 text-ink-soft">
            <Touchpad className="w-4 h-4 text-ink-soft" /> 탭하여 전환하기
          </span>
        </div>

        <div
          id="flip-card-container"
          onClick={() => setIsFlipped(!isFlipped)}
          className="w-full h-64 md:h-72 cursor-pointer perspective-1000 group"
        >
          <div
            className={`w-full h-full relative transition-transform duration-700 transform-style-3d ${
              isFlipped ? 'rotate-y-180' : ''
            }`}
          >
            {/* Front: Passive */}
            <div className="absolute inset-0 backface-hidden rounded-[4px] p-8 md:p-12 flex flex-col items-center justify-center text-center bg-paper border border-outline transition-all duration-300 group-hover:border-ink-soft">
              <div className="w-16 h-16 flex items-center justify-center mb-5 bg-paper-deep border border-outline group-hover:scale-105 transition-transform duration-300">
                <Lock className="w-8 h-8 text-ink-soft" />
              </div>
              <p className="text-xl md:text-2xl font-medium max-w-md leading-relaxed text-ink font-serif">
                &ldquo;어쩔 수 없이 해야 한다&rdquo;
              </p>
              <div className="mt-5 text-[10px] tracking-widest uppercase font-bold text-ink-soft">
                수동적 사고
              </div>
            </div>

            {/* Back: Autonomous */}
            <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-[4px] p-8 md:p-12 flex flex-col items-center justify-center text-center bg-paper-deep border border-outline">
              <div className="w-16 h-16 flex items-center justify-center mb-5 bg-ink border border-ink group-hover:scale-105 transition-transform duration-300">
                <Key className="w-8 h-8 text-paper" />
              </div>
              <p className="text-xl md:text-2xl font-semibold max-w-md leading-relaxed text-ink font-serif">
                &ldquo;내가 선택해서 하는 일이다&rdquo;
              </p>
              <div className="mt-5 text-[10px] tracking-widest uppercase font-bold text-ink">
                주도적 사고
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* === FAB: 긴급 리프레이밍 (페이지 1차 액션) === */}
      <section className="flex justify-center mt-2 relative z-20">
        <button
          id="emergency-reframe-btn"
          onClick={onStartEmergencyReframing}
          className="px-8 py-4 flex items-center gap-3 cursor-pointer group bg-ink text-paper border border-ink transition-all duration-300"
          style={{ fontSize: '15px', fontWeight: 500, letterSpacing: '0.025em' }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--color-on-paper-container)'; (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--color-on-paper-container)'; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--color-ink)'; (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--color-ink)'; }}
        >
          <RefreshCw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-700" />
          <span>긴급 리프레이밍 시작</span>
        </button>
      </section>
    </div>
  );
};
