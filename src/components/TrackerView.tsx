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
        return <Utensils className="w-5 h-5 text-primary" />;
      case 'front_hand':
        return <Hand className="w-5 h-5 text-primary" />;
      case 'directions_walk':
        return <Footprints className="w-5 h-5 text-primary" />;
      case 'coffee':
        return <Coffee className="w-5 h-5 text-primary" />;
      case 'book':
        return <BookOpen className="w-5 h-5 text-primary" />;
      case 'favorite':
        return <Heart className="w-5 h-5 text-primary" />;
      default:
        return <CheckCircle2 className="w-5 h-5 text-primary" />;
    }
  };

  return (
    <div className="flex-grow w-full max-w-[1040px] mx-auto px-5 md:px-10 pt-4 pb-24">
      {/* Header */}
      <header className="mb-10 mt-4">
        <h1 className="text-3xl md:text-4xl text-on-background font-bold mb-2">오늘 나의 소소한 선택들</h1>
        <p className="text-base text-on-surface-variant">작은 선택들이 모여 나를 만듭니다.</p>
      </header>

      {/* Timeline Section */}
      <section className="relative">
        <div className="flex flex-col gap-8">
          {choices.map((item, index) => {
            const isLast = index === choices.length - 1;
            return (
              <div key={item.id} className="relative flex gap-6 group">
                {/* Timeline Line */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center border-4 border-background shadow-sm">
                    {renderIcon(item.iconName)}
                  </div>
                  {!isLast && (
                    <div className="w-0.5 bg-surface-variant flex-grow my-1 min-h-[40px]" />
                  )}
                </div>

                {/* Card Content */}
                <div className="flex-grow pt-1 pb-4">
                  <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-[0_8px_30px_rgb(30,27,75,0.04)] border border-surface-variant/40 transition-all hover:-translate-y-1 hover:shadow-md duration-300">
                    <div className="flex justify-between items-start mb-2 gap-4">
                      <h3 className="text-xl font-semibold text-on-surface leading-tight">
                        {item.title}
                      </h3>
                      <span className="text-xs font-medium text-outline px-3 py-1 bg-surface rounded-full flex-shrink-0">
                        {item.time}
                      </span>
                    </div>
                    <p className="text-base text-on-surface-variant mt-3 leading-relaxed">
                      {item.note}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Floating Action Button */}
      <div className="fixed bottom-24 right-6 z-40 md:right-12 md:bottom-10">
        <button
          id="add-choice-fab-btn"
          onClick={onOpenAddModal}
          className="w-14 h-14 md:w-16 md:h-16 bg-primary rounded-full flex items-center justify-center text-on-primary shadow-2xl hover:scale-105 hover:bg-primary-container transition-all duration-300 cursor-pointer group"
          aria-label="선택 기록 추가"
        >
          <Plus className="w-7 h-7 text-on-primary group-hover:rotate-90 transition-transform duration-300" />
        </button>
      </div>
    </div>
  );
};
