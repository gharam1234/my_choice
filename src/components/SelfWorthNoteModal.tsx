import React, { useState } from 'react';
import { WhatIHaveVsAmItem } from '../types';
import { Sparkles, X, RefreshCw, Coins, Check, Lightbulb } from 'lucide-react';

interface SelfWorthNoteModalProps {
  items: WhatIHaveVsAmItem[];
  onAddItem: (item: WhatIHaveVsAmItem) => void;
  onClose: () => void;
}

export const SelfWorthNoteModal: React.FC<SelfWorthNoteModalProps> = ({
  items,
  onAddItem,
  onClose,
}) => {
  const [isCrumpled, setIsCrumpled] = useState(false);
  const [whatIHaveInput, setWhatIHaveInput] = useState('');
  const [whatIAmInput, setWhatIAmInput] = useState('');

  const handleCrumpleToggle = () => {
    setIsCrumpled(true);
    setTimeout(() => {
      setIsCrumpled(false);
    }, 1800);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!whatIHaveInput.trim() || !whatIAmInput.trim()) return;

    const newItem: WhatIHaveVsAmItem = {
      id: `item-${Date.now()}`,
      whatIHave: whatIHaveInput.trim(),
      whatIAm: whatIAmInput.trim(),
      createdAt: new Date().toLocaleDateString('ko-KR'),
    };

    onAddItem(newItem);
    setWhatIHaveInput('');
    setWhatIAmInput('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 font-sans" style={{ background: 'var(--color-scrim)' }}>
      <div className="bg-paper border border-outline w-full max-w-2xl flex flex-col max-h-[90vh] overflow-hidden" style={{ borderRadius: '4px', boxShadow: 'var(--shadow-page)' }}>
        {/* Header */}
        <div className="p-6 border-b border-outline flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 flex items-center justify-center bg-paper-deep border border-outline" style={{ borderRadius: '2px' }}>
              <Coins className="w-6 h-6 text-ink" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-ink font-serif">&lsquo;What I Have&rsquo; vs &lsquo;What I Am&rsquo;</h2>
              <p className="text-xs text-ink-soft italic">인정 중독에서 벗어나는 소유와 본질의 분리 노트</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center text-ink-soft hover:bg-paper-deep cursor-pointer"
            style={{ borderRadius: '50%' }}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-7">
          {/* Interactive Bill */}
          <div className="bg-paper-deep border border-outline p-5 text-center space-y-4 relative overflow-hidden" style={{ borderRadius: '2px' }}>
            <div className="flex items-center justify-center gap-2 text-xs font-bold tracking-wider uppercase text-ink bg-paper border border-outline px-3 py-1 w-fit mx-auto">
              <Sparkles className="w-3.5 h-3.5" /> 만 원 지폐 리프레이밍
            </div>

            <p className="text-xs text-ink-soft leading-relaxed max-w-md mx-auto">
              지폐를 아래 버튼을 눌러 구겨보세요. 만 원 지폐가 구겨지고 짓밟혀도 <strong className="text-ink">만 원의 본질적 가치</strong>는 1원도 줄어들지 않습니다. 타인의 비난이나 성과 하락도 내 근원적 자아 가치를 다치게 할 수 없습니다.
            </p>

            <div
              onClick={handleCrumpleToggle}
              className={`w-full max-w-sm h-36 mx-auto border-2 border-ink bg-paper text-ink p-4 flex flex-col justify-between cursor-pointer transition-all duration-500 ${
                isCrumpled
                  ? 'scale-95 rotate-3 skew-x-2 opacity-70'
                  : 'hover:scale-[1.01]'
              }`}
              style={{ borderRadius: '4px' }}
            >
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-bold tracking-widest uppercase opacity-60">Bank of Autonomy</span>
                <span className="text-2xl font-mono font-black tracking-wider">10000</span>
              </div>
              <div className="text-center my-auto">
                <p className="text-sm font-semibold tracking-wide font-serif">
                  {isCrumpled ? '구겨지는 중… (가치는 변함없음)' : '내 근원적 가치는 훼손되지 않는다'}
                </p>
                <p className="text-[10px] opacity-60 mt-0.5 tracking-wider uppercase">Click to test your unshakeable worth</p>
              </div>
              <div className="flex justify-between items-end text-[10px] font-medium opacity-60 tracking-wider uppercase">
                <span>What I Am</span>
                <span className="font-mono">₩10,000</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCrumpleToggle}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink bg-paper border border-outline hover:bg-paper-deep px-4 py-2 transition-colors cursor-pointer"
              style={{ borderRadius: '2px' }}
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isCrumpled ? 'animate-spin' : ''}`} />
              지폐 구겨보기 / 가치 확인하기
            </button>
          </div>

          {/* Two-column Guide */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="bg-paper border border-outline p-4 space-y-2" style={{ borderRadius: '2px' }}>
              <div className="flex items-center gap-2 font-bold text-ink-soft tracking-wider uppercase text-[10px]">
                <span className="w-2 h-2 bg-ink-soft" style={{ borderRadius: '50%' }}></span>
                What I Have — 가진 것
              </div>
              <p className="text-ink leading-relaxed">
                직업, 성적, 재산, 타인의 평판, 내 몸의 상태 등은 단지 <strong>내가 가지거나 경험하는 특성</strong>일 뿐입니다.
              </p>
            </div>
            <div className="bg-paper-deep border-2 border-ink p-4 space-y-2" style={{ borderRadius: '2px' }}>
              <div className="flex items-center gap-2 font-bold text-ink tracking-wider uppercase text-[10px]">
                <span className="w-2 h-2 bg-ink" style={{ borderRadius: '50%' }}></span>
                What I Am — 진짜 나
              </div>
              <p className="text-ink leading-relaxed">
                조건이 변해도 이 상황을 고요히 알아차리고 있는 <strong>근원적 자율적 의식</strong>은 언제나 완전합니다.
              </p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSave} className="bg-paper border border-outline p-5 space-y-4" style={{ borderRadius: '2px' }}>
            <h3 className="text-sm font-bold text-ink flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-ink-soft" /> 소유와 본질의 분리 기록
            </h3>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold tracking-wider uppercase text-ink-soft mb-2">
                  [Have] — 가진 조건 / 흔들리는 상황
                </label>
                <input
                  type="text"
                  placeholder="예: 이번 업무 성과 미흡, 낮은 시험 점수, 타인의 차가운 반응"
                  value={whatIHaveInput}
                  onChange={(e) => setWhatIHaveInput(e.target.value)}
                  className="w-full px-4 py-2.5 border border-outline bg-transparent text-xs focus:outline-none focus:border-ink placeholder:text-ink-soft/60"
                  style={{ borderRadius: '2px' }}
                />
              </div>

              <div>
                <label className="block text-xs font-bold tracking-wider uppercase text-ink mb-2">
                  [Am] — 조건과 상관없이 온전히 존귀한 진짜 나
                </label>
                <input
                  type="text"
                  placeholder="예: 이 경험을 통해 배우고 성장하며 내 삶의 가치를 스스로 결정하는 온전한 자아"
                  value={whatIAmInput}
                  onChange={(e) => setWhatIAmInput(e.target.value)}
                  className="w-full px-4 py-2.5 border-2 border-ink bg-paper-deep text-xs focus:outline-none focus:border-ink placeholder:text-ink-soft/60"
                  style={{ borderRadius: '2px' }}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={!whatIHaveInput.trim() || !whatIAmInput.trim()}
              className="w-full py-2.5 bg-ink text-paper text-xs font-semibold flex items-center justify-center gap-1.5 disabled:opacity-30 transition-colors cursor-pointer hover:bg-on-paper-container"
              style={{ borderRadius: '2px' }}
            >
              <Check className="w-4 h-4" /> 본질 분리 기록 추가
            </button>
          </form>

          {/* Saved Items */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold tracking-wider uppercase text-ink-soft">저장된 본질 분리 노트 ({items.length})</h4>
            {items.map((item) => (
              <div key={item.id} className="bg-paper border border-outline p-4 space-y-2.5" style={{ borderRadius: '2px' }}>
                <div className="flex items-start justify-between">
                  <span className="text-[10px] text-ink-soft font-mono">{item.createdAt}</span>
                </div>
                <div className="text-xs space-y-2">
                  <div className="text-ink-soft line-through leading-relaxed">
                    <strong className="text-ink-soft font-bold text-[10px] tracking-wider uppercase no-underline mr-2 not-italic">[Have]</strong>
                    {item.whatIHave}
                  </div>
                  <div className="text-ink font-semibold leading-relaxed bg-paper-deep p-3 border-l-2 border-ink">
                    <strong className="text-ink font-bold text-[10px] tracking-wider uppercase mr-2">[Am]</strong>
                    {item.whatIAm}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
