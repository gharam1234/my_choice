import React, { useState } from 'react';
import { AffirmationStory } from '../types';
import { History, Lock, Unlock, Sparkles, UserCheck } from 'lucide-react';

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
    <div className="flex-grow flex flex-col items-center justify-start pt-4 pb-20 px-5 md:px-10 max-w-4xl mx-auto w-full font-sans">
      {/* Timeline Header Banner */}
      <div className="w-full bg-paper-deep border border-outline p-6 mb-10 space-y-3" style={{ borderRadius: '2px' }}>
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2 text-ink font-bold text-sm">
            <History className="w-5 h-5" />
            <span className="tracking-wide">03. 성장 타임라인 (Growth Timeline)</span>
          </div>
          <span className="text-[10px] tracking-widest uppercase font-bold px-2.5 py-1 bg-paper text-ink border border-outline">
            외부 비교 0%
          </span>
        </div>

        <h2 className="text-xl md:text-2xl font-bold text-ink font-serif">
          &ldquo;과거의 나 vs 현재의 나&rdquo; — 내 서사의 성장을 돌아보는 시간
        </h2>
        <p className="text-xs text-ink-soft leading-relaxed max-w-2xl">
          외부의 시선이나 남과의 비교를 내려놓고, 6개월~1년 전 과거의 내 생각과 현재 내 가치관이 어떻게 깊어졌는지 확인하세요.
        </p>
      </div>

      {/* Category Filter Chips */}
      <div className="w-full flex flex-wrap gap-2 mb-7">
        {['전체', '자아실현', '가족', '직업/일', '건강', '행복'].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            className={`px-4 py-2 text-xs font-semibold transition-colors cursor-pointer border ${
              filterCategory === cat
                ? 'bg-ink text-paper border-ink'
                : 'bg-paper text-ink border-outline hover:bg-paper-deep'
            }`}
            style={{ borderRadius: '999px' }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Story List */}
      <div className="w-full space-y-7">
        {filteredStories.length === 0 ? (
          <div className="bg-paper border border-outline p-12 text-center text-ink-soft text-sm italic">
            아직 저장된 서사 노트가 없습니다. 훈련 스튜디오에서 첫 어퍼메이션을 작성해 보세요.
          </div>
        ) : (
          filteredStories.map((story) => (
            <div
              key={story.id}
              className="bg-paper border border-outline p-6 md:p-8 space-y-5"
              style={{ borderRadius: '2px' }}
            >
              {/* Card Top Info Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant pb-4">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="text-xs font-bold px-3 py-1 bg-paper-deep text-ink border border-outline">
                    {story.category}
                  </span>
                  <span className="text-xs text-ink-soft font-mono">작성일 — {story.createdAt}</span>
                </div>

                <div className="flex items-center gap-2">
                  {story.isSealed ? (
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-ink-soft bg-paper-deep px-3 py-1 border border-outline">
                      <Lock className="w-3.5 h-3.5" /> 봉인 중 ({story.sealedPeriod} · ~{story.sealedUntil})
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-status-on bg-paper px-3 py-1 border border-outline">
                      <Unlock className="w-3.5 h-3.5" /> 타임캡슐 개봉 완료
                    </span>
                  )}
                </div>
              </div>

              {/* 1:1 Parallel Comparison View (Past vs Present) */}
              {story.pastStory ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-ink">
                    <UserCheck className="w-4 h-4 text-ink" />
                    <span>&lsquo;과거의 나&rsquo; vs &lsquo;현재의 나&rsquo; 서사 1:1 병렬 비교</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    {/* Left: Past — 옅은 잉크 (paper-deep 배경 + 잉크-소프트 본문) */}
                    <div className="bg-paper-deep border border-outline p-4 space-y-3" style={{ borderRadius: '2px' }}>
                      <div className="flex items-center justify-between text-[11px] tracking-widest uppercase font-bold text-ink-soft border-b border-outline-variant pb-2">
                        <span>🗓 과거의 나 ({story.pastStory.date})</span>
                        <span>이전 프레임</span>
                      </div>
                      <div>
                        <strong className="text-ink-soft font-bold">가치 — </strong>
                        <span className="text-ink-soft">{story.pastStory.step1Value}</span>
                      </div>
                      <div>
                        <strong className="text-ink-soft font-bold">이유 — </strong>
                        <span className="text-ink-soft">{story.pastStory.step2Reason}</span>
                      </div>
                    </div>

                    {/* Right: Present — 1차 강조 (잉크 border-2 종이 위) */}
                    <div className="bg-paper border-2 border-ink p-4 space-y-3" style={{ borderRadius: '2px' }}>
                      <div className="flex items-center justify-between text-[11px] tracking-widest uppercase font-bold text-ink border-b border-ink pb-2">
                        <span>✨ 현재의 나 ({story.createdAt})</span>
                        <span>성장한 서사</span>
                      </div>
                      <div>
                        <strong className="text-ink font-bold">가치 — </strong>
                        <span className="text-ink font-semibold">{story.step1Value}</span>
                      </div>
                      <div>
                        <strong className="text-ink font-bold">이유 — </strong>
                        <span className="text-ink">{story.step2Reason}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                /* Single Story Detail View */
                <div className="space-y-3 text-xs">
                  <div className="bg-paper-deep border border-outline p-5 space-y-3" style={{ borderRadius: '2px' }}>
                    <div>
                      <strong className="text-ink-soft font-bold text-xs tracking-wider uppercase block mb-1.5">Step 1. 가치 정의</strong>
                      <p className="text-ink text-sm font-semibold font-serif">{story.step1Value}</p>
                    </div>
                    <div className="pt-3 border-t border-outline">
                      <strong className="text-ink-soft font-bold text-xs tracking-wider uppercase block mb-1.5">Step 2. 가치 이유</strong>
                      <p className="text-ink leading-relaxed">{story.step2Reason}</p>
                    </div>
                    <div className="pt-3 border-t border-outline">
                      <strong className="text-ink-soft font-bold text-xs tracking-wider uppercase block mb-1.5">Step 3. 실현 행동 계획</strong>
                      <p className="text-ink font-medium leading-relaxed bg-paper p-4 border-l-2 border-ink" style={{ borderRadius: '0' }}>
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
