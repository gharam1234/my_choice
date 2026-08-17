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
      className="fixed inset-0 z-50 bg-ink flex flex-col justify-between overflow-hidden font-sans text-paper"
    >
      {/* Background Image — 종이 결 안의 정직한 한 장면 (오버레이 톤 다운) */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-25 scale-105"
        style={{ backgroundImage: `url('${HOTLINK_IMAGES.morningBg}')` }}
      />
      <div className="absolute inset-0 bg-ink/85 z-10" />

      {/* Content Container */}
      <div className="relative z-20 flex-1 flex flex-col justify-between p-6 md:p-10 max-w-4xl mx-auto w-full h-full">
        {/* Header / Indicator */}
        <header className="flex justify-between items-center w-full pt-4">
          <div className="flex items-center gap-2">
            <Sun className="w-5 h-5 text-status-on" />
            <span className="text-xs text-paper tracking-widest uppercase font-semibold opacity-80">
              Morning Choice
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex gap-1.5">
              <div className="w-8 h-px bg-paper"></div>
              <div className="w-2 h-px bg-paper opacity-30"></div>
              <div className="w-2 h-px bg-paper opacity-30"></div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-paper/10 text-paper/70 hover:text-paper transition-colors cursor-pointer"
              style={{ borderRadius: '50%' }}
              aria-label="Close"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </header>

        {/* Main Affirmation */}
        <main className="flex-1 flex flex-col justify-center items-start w-full py-12">
          <span className="inline-block px-3 py-1 bg-paper/10 text-paper text-xs tracking-wider uppercase font-bold mb-6 border border-paper/20">
            오늘의 확언
          </span>
          <h1 className="text-3xl md:text-5xl font-semibold leading-tight mb-6 max-w-2xl font-serif">
            &ldquo;오늘 하루도 타인의 기대가 아닌, 나의 가치를 위해 자율적으로 행동하겠다.&rdquo;
          </h1>
          <p className="text-lg md:text-xl text-paper/80 max-w-xl leading-relaxed">
            나만의 호흡으로, 나의 속도에 맞춰 이 하루를 채워갑니다. 당신의 선택이 모여 단단한 자아가 됩니다.
          </p>
        </main>

        {/* CTA Action */}
        <footer className="w-full pb-8 flex justify-center">
          <button
            id="start-day-with-choice-btn"
            onClick={onClose}
            className="w-full md:w-auto px-8 py-4 bg-paper text-ink flex items-center justify-center gap-3 transition-all duration-300 cursor-pointer hover:bg-paper-deep group"
            style={{ borderRadius: '999px' }}
          >
            <span className="text-base font-semibold">나의 선택으로 하루 시작하기</span>
            <ArrowRight className="w-5 h-5 text-ink group-hover:translate-x-1 transition-transform" />
          </button>
        </footer>
      </div>
    </div>
  );
};
