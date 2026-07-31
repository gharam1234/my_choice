import React from 'react';
import { UserStats } from '../types';
import { X, TrendingUp, Award, CheckCircle2, HeartHandshake } from 'lucide-react';

interface InsightsModalProps {
  stats: UserStats;
  onClose: () => void;
}

export const InsightsModal: React.FC<InsightsModalProps> = ({ stats, onClose }) => {
  const maxScore = 100;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-surface-container-lowest rounded-[28px] max-w-xl w-full p-6 md:p-8 shadow-2xl border border-surface-variant/40 flex flex-col gap-6 relative max-h-[90vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Award className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold text-primary">자율성 분석 & 리포트</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-surface-container-low text-on-surface-variant cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Highlight Stats Cards */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-surface-container-low p-4 rounded-2xl flex flex-col items-center text-center">
            <span className="text-2xl font-bold text-primary">{stats.autonomyIndex}%</span>
            <span className="text-xs text-on-surface-variant font-medium mt-1">오늘의 자율성</span>
          </div>

          <div className="bg-surface-container-low p-4 rounded-2xl flex flex-col items-center text-center">
            <span className="text-2xl font-bold text-primary">{stats.choicesCount}회</span>
            <span className="text-xs text-on-surface-variant font-medium mt-1">소소한 선택</span>
          </div>

          <div className="bg-surface-container-low p-4 rounded-2xl flex flex-col items-center text-center">
            <span className="text-2xl font-bold text-primary">{stats.reframingCount}회</span>
            <span className="text-xs text-on-surface-variant font-medium mt-1">생각의 전환</span>
          </div>
        </div>

        {/* Weekly Trend Chart */}
        <div className="bg-surface rounded-2xl p-5 border border-surface-variant/40">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-base font-bold text-primary flex items-center gap-1.5">
              <TrendingUp className="w-4.5 h-4.5 text-primary" />
              주간 자율성 지수 추이
            </h3>
            <span className="text-xs text-tertiary-container font-semibold bg-tertiary-fixed/30 px-2.5 py-0.5 rounded-full">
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
                  <span className="text-[10px] text-outline opacity-0 group-hover:opacity-100 transition-opacity font-semibold">
                    {item.score}%
                  </span>
                  <div className="w-full max-w-[28px] bg-surface-variant rounded-t-lg h-28 relative overflow-hidden flex items-end">
                    <div
                      className={`w-full rounded-t-lg transition-all duration-700 ${
                        isToday ? 'bg-primary' : 'bg-primary-container/60 hover:bg-primary'
                      }`}
                      style={{ height: `${heightPct}%` }}
                    />
                  </div>
                  <span
                    className={`text-xs font-semibold ${
                      isToday ? 'text-primary font-bold' : 'text-on-surface-variant'
                    }`}
                  >
                    {item.day}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Psychological Insight Message */}
        <div className="bg-primary-container/20 rounded-2xl p-5 border border-primary-fixed-dim/10">
          <div className="flex items-start gap-3">
            <HeartHandshake className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-bold text-primary mb-1">
                스스로 선택할 때 삶의 단단함이 커집니다
              </h4>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                타인의 기대에 끌려다니지 않고, 점심 메뉴 하나, 정중한 거절 한 마디를 통해 나의 주권을 선언할 때 마음의 자율 신경계는 안정적 반응을 보입니다.
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-end mt-2">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-primary text-on-primary rounded-full text-sm font-medium hover:bg-primary-container transition-colors cursor-pointer"
          >
            확인
          </button>
        </div>
      </div>
    </div>
  );
};
