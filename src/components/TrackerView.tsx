import React from 'react';
import { ChoiceEntry } from '../types';
import { Utensils, Hand, Footprints, Coffee, BookOpen, Heart, Plus, CheckCircle2 } from 'lucide-react';

interface TrackerViewProps {
  choices: ChoiceEntry[];
  onOpenAddModal: () => void;
}

export const TrackerView: React.FC<TrackerViewProps> = ({ choices, onOpenAddModal }) => {
  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'restaurant':
        return <Utensils className="w-5 h-5 text-ink" />;
      case 'front_hand':
        return <Hand className="w-5 h-5 text-ink" />;
      case 'directions_walk':
        return <Footprints className="w-5 h-5 text-ink" />;
      case 'coffee':
        return <Coffee className="w-5 h-5 text-ink" />;
      case 'book':
        return <BookOpen className="w-5 h-5 text-ink" />;
      case 'favorite':
        return <Heart className="w-5 h-5 text-ink" />;
      default:
        return <CheckCircle2 className="w-5 h-5 text-ink" />;
    }
  };

  return (
    <div className="flex-grow w-full max-w-[1040px] mx-auto px-5 md:px-10 pt-4 pb-24 font-sans">
      {/* Header */}
      <header className="mb-10 mt-4">
        <h1 className="text-3xl md:text-4xl font-bold mb-2 text-ink font-serif">오늘 나의 소소한 선택들</h1>
        <p className="text-base text-ink-soft">작은 선택들이 모여 나를 만듭니다.</p>
      </header>

      {/* Timeline Section */}
      <section className="relative">
        <div className="flex flex-col gap-8">
          {choices.map((item, index) => {
            const isLast = index === choices.length - 1;
            return (
              <div key={item.id} className="relative flex gap-6 group">
                {/* Timeline Marker */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-12 h-12 flex items-center justify-center bg-paper border border-outline" style={{ borderRadius: '50%' }}>
                    {renderIcon(item.iconName)}
                  </div>
                  {!isLast && (
                    <div className="w-px bg-outline-variant flex-grow my-1 min-h-[40px]" />
                  )}
                </div>

                {/* Card Content */}
                <div className="flex-grow pt-1 pb-4">
                  <div className="bg-paper border border-outline p-6 transition-all duration-300 hover:border-ink-soft hover:-translate-y-0.5" style={{ borderRadius: '2px' }}>
                    <div className="flex justify-between items-start mb-2 gap-4">
                      <h3 className="text-xl font-semibold text-ink leading-tight">
                        {item.title}
                      </h3>
                      <span className="text-xs font-mono font-medium text-ink-soft px-3 py-1 bg-paper-deep border border-outline flex-shrink-0">
                        {item.time}
                      </span>
                    </div>
                    <p className="text-base text-ink-soft mt-3 leading-relaxed">
                      {item.note}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* FAB — 선택 기록 추가 (이 페이지의 1차 액션) */}
      <div className="fixed bottom-24 right-6 z-40 md:right-12 md:bottom-10">
        <button
          id="add-choice-fab-btn"
          onClick={onOpenAddModal}
          className="w-14 h-14 md:w-16 md:h-16 bg-ink flex items-center justify-center text-paper border border-ink transition-all duration-300 cursor-pointer hover:bg-on-paper-container"
          aria-label="선택 기록 추가"
          style={{ borderRadius: '50%' }}
        >
          <Plus className="w-7 h-7 text-paper" />
        </button>
      </div>
    </div>
  );
};
