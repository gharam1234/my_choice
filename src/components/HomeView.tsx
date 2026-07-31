import React, { useState } from 'react';
import { Lock, Key, RefreshCw, Touchpad, Sparkles, ShieldCheck, Coins, ArrowRight } from 'lucide-react';
import { UserStats, UserIdentity } from '../types';

interface HomeViewProps {
  stats: UserStats;
  userIdentity?: UserIdentity;
  onStartEmergencyReframing: () => void;
  onOpenIdentitySetup: () => void;
  onOpenSelfWorthNote: () => void;
  onFetchNewInsight?: () => void;
  isLoadingInsight?: boolean;
}

export const HomeView: React.FC<HomeViewProps> = ({
  stats,
  userIdentity,
  onStartEmergencyReframing,
  onOpenIdentitySetup,
  onOpenSelfWorthNote,
  onFetchNewInsight,
  isLoadingInsight = false,
}) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="flex-grow flex flex-col w-full max-w-[1040px] mx-auto px-5 md:px-10 gap-8 pb-12 pt-4">
      {/* User Core Identity Statement Banner */}
      {userIdentity && (
        <section className="bg-gradient-to-r from-primary/15 via-primary/5 to-emerald-500/10 border border-primary/20 rounded-[24px] p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-primary text-on-primary flex items-center justify-center shrink-0 shadow-md">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[11px] font-bold text-primary bg-primary/10 px-2.5 py-0.5 rounded-full border border-primary/20">
                  나의 명사형 정체성 (Self-Identity)
                </span>
                <span className="text-[10px] text-on-surface/50">Saying is Believing</span>
              </div>
              <p className="text-base md:text-lg font-bold text-on-surface leading-snug">
                "{userIdentity.identityStatement}"
              </p>
              {userIdentity.whyReason && (
                <p className="text-xs text-on-surface/70 mt-1">
                  💡 이유: {userIdentity.whyReason}
                </p>
              )}
            </div>
          </div>

          <button
            onClick={onOpenIdentitySetup}
            className="px-4 py-2 rounded-xl bg-surface border border-outline/30 text-xs font-bold text-primary hover:bg-primary/5 transition-colors shrink-0 shadow-sm"
          >
            정체성 수정
          </button>
        </section>
      )}

      {/* Top Section: Hero & Autonomy Index (Bento Grid) */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-5">
        {/* Hero Card (8 cols) */}
        <div className="md:col-span-8 bg-surface-container-lowest rounded-[24px] p-8 shadow-[0_4px_24px_rgba(30,27,75,0.04)] flex flex-col justify-center relative overflow-hidden group border border-surface-variant/30">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-fixed opacity-20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 group-hover:opacity-30 transition-opacity duration-700 pointer-events-none" />

          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <span className="inline-block py-1 px-3 rounded-full bg-surface-container text-primary font-medium text-xs">
                Daily Insight
              </span>

              {onFetchNewInsight && (
                <button
                  onClick={onFetchNewInsight}
                  disabled={isLoadingInsight}
                  title="새로운 인사이트 불러오기"
                  className="p-1.5 rounded-full hover:bg-surface-container-low text-primary/60 hover:text-primary transition-colors flex items-center gap-1 text-xs"
                >
                  <Sparkles className={`w-3.5 h-3.5 ${isLoadingInsight ? 'animate-spin' : ''}`} />
                  <span className="hidden sm:inline">AI 인사이트</span>
                </button>
              )}
            </div>

            <h2 className="text-2xl md:text-3xl text-primary font-bold leading-tight mb-3 max-w-lg">
              "어쩔 수 없는 상황 속에서도 선택의 주권은 나에게 있다"
            </h2>
            <p className="text-base text-on-surface-variant max-w-md leading-relaxed">
              우리는 항상 상황을 통제할 순 없지만, 그 상황에 어떻게 반응할지는 온전히 우리의 몫입니다.
            </p>
          </div>
        </div>

        {/* Autonomy Index Card (4 cols) */}
        <div className="md:col-span-4 bg-surface-container-lowest rounded-[24px] p-8 shadow-[0_4px_24px_rgba(30,27,75,0.04)] flex flex-col items-center justify-center text-center border border-surface-variant/30">
          <h3 className="text-base font-medium text-on-surface-variant mb-4">오늘의 자율성 지수</h3>

          <div className="relative w-36 h-36 flex items-center justify-center mb-3">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
              {/* Background track */}
              <circle
                className="text-surface-variant"
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="currentColor"
                strokeWidth="7"
              />
              {/* Progress ring */}
              <circle
                className="text-tertiary-container transition-all duration-1000 ease-out"
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="currentColor"
                strokeWidth="7"
                strokeDasharray="264"
                strokeDashoffset={264 - (264 * stats.autonomyIndex) / 100}
                strokeLinecap="round"
                transform="rotate(-90 50 50)"
              />
            </svg>

            <div className="flex flex-col items-center z-10">
              <span className="text-3xl text-primary font-bold">{stats.autonomyIndex}%</span>
              <span className="text-xs font-semibold text-tertiary-container mt-0.5">안정적</span>
            </div>
          </div>

          <p className="text-xs text-on-surface-variant max-w-[200px]">
            어제보다 주도적인 선택이 {stats.indexChange}% 증가했습니다.
          </p>
        </div>
      </section>

      {/* Auxiliary Note Shortcut (What I Have vs What I Am) */}
      <section className="bg-gradient-to-r from-emerald-600/10 via-surface to-teal-500/10 border border-emerald-500/30 rounded-[24px] p-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-emerald-600/10 text-emerald-700 flex items-center justify-center shrink-0">
            <Coins className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-base font-bold text-on-surface">인정 중독 탈피: 'What I Have' vs 'What I Am'</h4>
            <p className="text-xs text-on-surface/70">
              지폐가 구겨져도 가치가 변하지 않듯, 직업·성과 등의 조건과 온전한 근원적 자아를 분리하세요.
            </p>
          </div>
        </div>

        <button
          onClick={onOpenSelfWorthNote}
          className="px-5 py-2.5 rounded-xl bg-emerald-700 text-white text-xs font-bold hover:bg-emerald-800 transition-colors flex items-center gap-1.5 shrink-0 shadow-md"
        >
          <span>본질 분리 노트 작성</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>

      {/* Reframing Interactive Card */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-primary">생각의 전환</h3>
          <span className="text-xs text-on-surface-variant flex items-center gap-1 font-medium">
            <Touchpad className="w-4 h-4 text-primary" /> 탭하여 전환하기
          </span>
        </div>

        {/* Interactive Flip Card */}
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
            {/* Front: Passive State */}
            <div className="absolute inset-0 backface-hidden bg-surface-variant rounded-[24px] p-8 md:p-12 shadow-[0_4px_24px_rgba(30,27,75,0.04)] flex flex-col items-center justify-center text-center border border-transparent hover:border-outline-variant transition-colors">
              <Lock className="w-10 h-10 text-outline mb-3 opacity-60 group-hover:scale-110 transition-transform" />
              <p className="text-xl md:text-2xl text-on-surface-variant opacity-90 font-medium max-w-md leading-relaxed">
                "어쩔 수 없이 해야 한다"
              </p>
              <div className="mt-6 text-xs text-outline tracking-widest uppercase font-semibold">
                수동적 사고
              </div>
            </div>

            {/* Back: Autonomous State */}
            <div className="absolute inset-0 backface-hidden rotate-y-180 bg-primary-container rounded-[24px] p-8 md:p-12 shadow-[0_8px_32px_rgba(30,27,75,0.08)] flex flex-col items-center justify-center text-center border border-primary-fixed">
              <Key className="w-10 h-10 text-tertiary-fixed mb-3 group-hover:scale-110 transition-transform" />
              <p className="text-xl md:text-2xl text-on-primary-container font-semibold max-w-md leading-relaxed">
                "내가 선택해서 하는 일이다"
              </p>
              <div className="mt-6 text-xs text-primary-fixed tracking-widest uppercase font-semibold">
                주도적 사고
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Action Button (FAB) Area */}
      <section className="flex justify-center mt-2 relative z-20">
        <button
          id="emergency-reframe-btn"
          onClick={onStartEmergencyReframing}
          className="bg-primary hover:bg-primary-container text-on-primary rounded-full px-8 py-4 shadow-xl flex items-center gap-3 transition-all duration-300 hover:scale-105 active:scale-95 group cursor-pointer"
        >
          <RefreshCw className="w-5 h-5 text-tertiary-fixed group-hover:rotate-180 transition-transform duration-700" />
          <span className="text-base font-medium tracking-wide">긴급 리프레이밍 시작</span>
        </button>
      </section>
    </div>
  );
};
