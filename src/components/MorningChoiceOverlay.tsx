import React from 'react';
import { HOTLINK_IMAGES } from '../data/mockData';
import { Sun, ArrowRight, X } from 'lucide-react';

interface MorningChoiceOverlayProps {
  onClose: () => void;
}

export const MorningChoiceOverlay: React.FC<MorningChoiceOverlayProps> = ({ onClose }) => {
  return (
    <div
      id="morning-choice-overlay"
      className="fixed inset-0 z-50 bg-primary text-surface-container-lowest flex flex-col justify-between overflow-hidden animate-fadeIn"
    >
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay z-0 scale-105 transition-transform duration-1000"
        style={{ backgroundImage: `url('${HOTLINK_IMAGES.morningBg}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-transparent z-10" />

      {/* Content Container */}
      <div className="relative z-20 flex-1 flex flex-col justify-between p-6 md:p-10 max-w-4xl mx-auto w-full h-full">
        {/* Header / Indicator */}
        <header className="flex justify-between items-center w-full pt-4">
          <div className="flex items-center gap-2">
            <Sun className="w-5 h-5 text-inverse-primary" />
            <span className="text-xs text-inverse-primary tracking-widest uppercase font-semibold">
              Morning Choice
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex gap-1.5">
              <div className="w-8 h-1 bg-inverse-primary rounded-full"></div>
              <div className="w-2 h-1 bg-primary-fixed-dim/30 rounded-full"></div>
              <div className="w-2 h-1 bg-primary-fixed-dim/30 rounded-full"></div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-white/10 text-white/70 hover:text-white transition-colors"
              aria-label="Close"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </header>

        {/* Main Affirmation */}
        <main className="flex-1 flex flex-col justify-center items-start w-full py-12">
          <span className="inline-block px-3 py-1 bg-white/10 text-amber-200 text-xs rounded-full mb-6 font-medium tracking-wide border border-amber-200/20">
            오늘의 확언
          </span>
          <h1 className="text-3xl md:text-5xl text-white font-semibold leading-tight md:leading-tight mb-6 max-w-2xl drop-shadow-sm">
            "오늘 하루도 타인의 기대가 아닌 나의 가치를 위해 자율적으로 행동하겠다."
          </h1>
          <p className="text-lg md:text-xl text-inverse-primary max-w-xl leading-relaxed font-normal opacity-90">
            나만의 호흡으로, 나의 속도에 맞춰 이 하루를 채워갑니다. 당신의 선택이 모여 단단한 자아가 됩니다.
          </p>
        </main>

        {/* CTA Action */}
        <footer className="w-full pb-8 flex justify-center">
          <button
            id="start-day-with-choice-btn"
            onClick={onClose}
            className="w-full md:w-auto px-8 py-4 bg-surface-container-lowest text-primary rounded-full flex items-center justify-center gap-3 hover:bg-surface-container-low transition-all duration-300 shadow-xl hover:scale-[1.02] active:scale-[0.98] group cursor-pointer"
          >
            <span className="text-base font-semibold">나의 선택으로 하루 시작하기</span>
            <ArrowRight className="w-5 h-5 text-primary group-hover:translate-x-1 transition-transform" />
          </button>
        </footer>
      </div>
    </div>
  );
};
