import React from 'react';
import { UserStats } from '../types';
import { X, TrendingUp, Award, HeartHandshake } from 'lucide-react';

interface InsightsModalProps {
  stats: UserStats;
  onClose: () => void;
}

export const InsightsModal: React.FC<InsightsModalProps> = ({ stats, onClose }) => {
  const maxScore = 100;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 font-sans" style={{ background: 'var(--color-scrim)' }}>
      <div className="bg-paper border border-outline max-w-xl w-full p-6 md:p-8 flex flex-col gap-6 relative max-h-[90vh] overflow-y-auto" style={{ borderRadius: '4px', boxShadow: 'var(--shadow-page)' }}>
        {/* Modal Header */}
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Award className="w-6 h-6 text-ink" />
            <h2 className="text-2xl font-bold text-ink font-serif">자율성 리포트</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-paper-deep text-ink-soft cursor-pointer"
            style={{ borderRadius: '50%' }}
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Highlight Stats Cards */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { value: stats.autonomyIndex, suffix: '%', label: '오늘의 자율성' },
            { value: stats.choicesCount, suffix: '회', label: '소소한 선택' },
            { value: stats.reframingCount, suffix: '회', label: '생각의 전환' },
          ].map((stat) => (
            <div key={stat.label} className="bg-paper-deep border border-outline p-4 flex flex-col items-center text-center" style={{ borderRadius: '2px' }}>
              <span className="text-2xl font-bold text-ink font-mono">{stat.value}{stat.suffix}</span>
              <span className="text-xs text-ink-soft font-medium mt-1">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Weekly Trend Chart */}
        <div className="bg-paper-deep border border-outline p-5" style={{ borderRadius: '2px' }}>
          <div className="flex justify-between items-center mb-5">
            <h3 className="text-base font-bold text-ink flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-ink" />
              주간 자율성 추이
            </h3>
            <span className="text-xs text-status-on font-semibold bg-paper border border-outline px-2.5 py-0.5">
              +{stats.indexChange}% 상승
            </span>
          </div>

          {/* Bar Chart */}
          <div className="flex items-end justify-between gap-2 h-36 pt-6 px-2">
            {stats.weeklyTrend.map((item, index) => {
              const heightPct = (item.score / maxScore) * 100;
              const isToday = index === stats.weeklyTrend.length - 1;

              return (
                <div key={item.day} className="flex-1 flex flex-col items-center gap-2 group">
                  <span className="text-[10px] text-ink-soft opacity-0 group-hover:opacity-100 transition-opacity font-mono font-semibold">
                    {item.score}%
                  </span>
                  <div className="w-full max-w-[28px] bg-outline-variant h-28 relative overflow-hidden flex items-end">
                    <div
                      className={`w-full transition-all duration-700 ${
                        isToday ? 'bg-ink' : 'bg-ink-soft group-hover:bg-ink'
                      }`}
                      style={{ height: `${heightPct}%` }}
                    />
                  </div>
                  <span
                    className={`text-xs font-mono ${
                      isToday ? 'text-ink font-bold' : 'text-ink-soft'
                    }`}
                  >
                    {item.day}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Psychological Insight */}
        <div className="bg-paper-deep border-l-2 border-ink p-5" style={{ borderRadius: '2px' }}>
          <div className="flex items-start gap-3">
            <HeartHandshake className="w-6 h-6 text-ink flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-bold text-ink mb-1.5 font-serif">
                스스로 선택할 때, 삶의 단단함이 커집니다
              </h4>
              <p className="text-xs text-ink-soft leading-relaxed">
                타인의 기대에 끌려다니지 않고, 점심 메뉴 하나, 정중한 거절 한 마디를 통해 나의 주권을 선언할 때 마음의 자율 신경계는 안정적 반응을 보입니다.
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-end mt-2">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-ink text-paper text-sm font-semibold cursor-pointer hover:bg-on-paper-container"
            style={{ borderRadius: '999px' }}
          >
            확인
          </button>
        </div>
      </div>
    </div>
  );
};
