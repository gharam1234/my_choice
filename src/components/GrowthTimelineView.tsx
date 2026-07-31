import React, { useState } from 'react';
import { AffirmationStory } from '../types';
import { History, Lock, Unlock, Calendar, Sparkles, ShieldCheck, HeartHandshake, ArrowRight, UserCheck } from 'lucide-react';

interface GrowthTimelineViewProps {
  stories: AffirmationStory[];
}

export const GrowthTimelineView: React.FC<GrowthTimelineViewProps> = ({ stories }) => {
  const [filterCategory, setFilterCategory] = useState<string>('전체');

  const filteredStories =
    filterCategory === '전체'
      ? stories
      : stories.filter((s) => s.category === filterCategory);

  return (
    <div className="flex-grow flex flex-col items-center justify-start pt-4 pb-20 px-5 md:px-10 max-w-4xl mx-auto w-full">
      {/* Timeline Header Banner */}
      <div className="w-full bg-gradient-to-br from-emerald-900/15 via-surface to-teal-900/10 border border-emerald-700/20 rounded-3xl p-6 shadow-sm mb-8 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-bold text-sm">
            <History className="w-5 h-5" />
            <span>03. 프라이빗 성장 타임라인 (Growth Timeline)</span>
          </div>
          <span className="text-[10px] bg-emerald-700/10 text-emerald-800 font-bold px-2.5 py-1 rounded-full border border-emerald-700/20">
            타인과의 비교 100% 제거
          </span>
        </div>

        <h2 className="text-xl md:text-2xl font-bold text-on-surface">
          "오늘의 나 vs 내일의 나" - 내 서사의 성장을 돌아보는 시간
        </h2>
        <p className="text-xs text-on-surface/70 leading-relaxed max-w-2xl">
          결핍을 채우려는 시도는 불안을 초래합니다. 외부의 시선이나 남과의 비교를 내려놓고, 6개월~1년 전 과거의 내 생각과 현재 내 가치관이 어떻게 깊어졌는지 확인하세요.
        </p>
      </div>

      {/* Category Filter Chips */}
      <div className="w-full flex flex-wrap gap-2 mb-6">
        {['전체', '자아실현', '가족', '직업/일', '건강', '행복'].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              filterCategory === cat
                ? 'bg-emerald-700 text-white shadow-sm'
                : 'bg-surface border border-outline/20 text-on-surface/70 hover:border-emerald-700/40'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Story List */}
      <div className="w-full space-y-6">
        {filteredStories.length === 0 ? (
          <div className="bg-surface border border-outline/20 rounded-3xl p-10 text-center text-on-surface/50 text-xs">
            아직 저장된 서사 노트가 없습니다. 훈련 스튜디오에서 첫 어퍼메이션을 작성해 보세요.
          </div>
        ) : (
          filteredStories.map((story) => (
            <div
              key={story.id}
              className="bg-surface border border-outline/30 rounded-3xl p-6 md:p-8 shadow-sm space-y-5 relative overflow-hidden"
            >
              {/* Card Top Info Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline/10 pb-4">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-emerald-800 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                    {story.category}
                  </span>
                  <span className="text-xs text-on-surface/50 font-medium">작성일: {story.createdAt}</span>
                </div>

                <div className="flex items-center gap-2">
                  {story.isSealed ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
                      <Lock className="w-3.5 h-3.5" /> 타임캡슐 봉인 중 ({story.sealedPeriod} / ~{story.sealedUntil})
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                      <Unlock className="w-3.5 h-3.5" /> 타임캡슐 개봉 완료
                    </span>
                  )}
                </div>
              </div>

              {/* 1:1 Parallel Comparison View (Past vs Present) */}
              {story.pastStory ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800">
                    <UserCheck className="w-4 h-4 text-emerald-700" />
                    <span>'과거의 나' vs '현재의 나' 서사 1:1 병렬 비교</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    {/* Left: Past Story (1 year ago) */}
                    <div className="bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-2 opacity-85">
                      <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 border-b border-slate-200 dark:border-slate-800 pb-1.5">
                        <span>🗓️ 과거의 나 ({story.pastStory.date})</span>
                        <span>[이전 프레임]</span>
                      </div>
                      <div>
                        <strong className="text-slate-700 dark:text-slate-300">가치: </strong>
                        <span className="text-slate-600 dark:text-slate-400">{story.pastStory.step1Value}</span>
                      </div>
                      <div>
                        <strong className="text-slate-700 dark:text-slate-300">이유: </strong>
                        <span className="text-slate-600 dark:text-slate-400">{story.pastStory.step2Reason}</span>
                      </div>
                    </div>

                    {/* Right: Current Story (Now) */}
                    <div className="bg-emerald-500/10 border-2 border-emerald-600/30 rounded-2xl p-4 space-y-2 shadow-inner">
                      <div className="flex items-center justify-between text-[11px] font-bold text-emerald-800 border-b border-emerald-600/20 pb-1.5">
                        <span>✨ 현재의 나 ({story.createdAt})</span>
                        <span>[성장한 서사]</span>
                      </div>
                      <div>
                        <strong className="text-emerald-900 font-bold">가치: </strong>
                        <span className="text-emerald-800 font-semibold">{story.step1Value}</span>
                      </div>
                      <div>
                        <strong className="text-emerald-900 font-bold">이유: </strong>
                        <span className="text-emerald-800 font-medium">{story.step2Reason}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                /* Single Story Detail View */
                <div className="space-y-3 text-xs">
                  <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-2xl p-4 space-y-2">
                    <div>
                      <strong className="text-emerald-800 font-bold text-sm block mb-1">Step 1. 가치 정의:</strong>
                      <p className="text-on-surface text-sm font-semibold">{story.step1Value}</p>
                    </div>
                    <div className="pt-2 border-t border-emerald-500/10">
                      <strong className="text-emerald-800 font-bold text-xs block mb-1">Step 2. 가치 이유:</strong>
                      <p className="text-on-surface/80 leading-relaxed">{story.step2Reason}</p>
                    </div>
                    <div className="pt-2 border-t border-emerald-500/10">
                      <strong className="text-emerald-800 font-bold text-xs block mb-1">Step 3. 실현 행동 계획:</strong>
                      <p className="text-emerald-900 font-medium bg-emerald-500/10 p-3 rounded-xl">
                        {story.step3Action}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};
