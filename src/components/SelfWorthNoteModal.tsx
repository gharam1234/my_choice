import React, { useState } from 'react';
import { WhatIHaveVsAmItem } from '../types';
import { Sparkles, X, RefreshCw, Heart, Coins, Check, Lightbulb } from 'lucide-react';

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
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-surface border border-outline/30 rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-6 border-b border-outline/20 flex items-center justify-between bg-gradient-to-r from-emerald-500/10 to-teal-500/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
              <Coins className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-on-surface">'What I Have' vs 'What I Am'</h2>
              <p className="text-xs text-on-surface/60">인정 중독에서 벗어나는 소유와 본질의 분리 노트</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full hover:bg-outline/10 flex items-center justify-center text-on-surface/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {/* Interactive 10,000 Won Bill Section */}
          <div className="bg-emerald-950/5 border border-emerald-500/20 rounded-3xl p-5 text-center space-y-4 relative overflow-hidden">
            <div className="flex items-center justify-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-500/10 px-3 py-1 rounded-full w-fit mx-auto">
              <Sparkles className="w-3.5 h-3.5" /> 만 원 지폐 리프레이밍 (인터랙션)
            </div>

            <p className="text-xs text-on-surface/70 leading-relaxed max-w-md mx-auto">
              지폐를 아래 버튼을 눌러 구겨보세요. 만 원 지폐가 구겨지고 짓밟혀도 **만 원의 본질적 가치**는 1원도 줄어들지 않습니다. 타인의 비난이나 성과 하락도 내 근원적 자아 가치를 다치게 할 수 없습니다.
            </p>

            {/* Bill Canvas Card */}
            <div
              onClick={handleCrumpleToggle}
              className={`w-full max-w-sm h-36 mx-auto rounded-2xl border-2 border-emerald-500/40 bg-gradient-to-r from-emerald-600 to-teal-700 text-white p-4 shadow-lg flex flex-col justify-between cursor-pointer transition-all duration-500 transform ${
                isCrumpled
                  ? 'scale-90 rotate-6 skew-x-6 blur-[0.5px] shadow-inner opacity-75'
                  : 'hover:scale-[1.02] shadow-emerald-950/20'
              }`}
            >
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold tracking-wider opacity-80">BANK OF AUTONOMY</span>
                <span className="text-lg font-black tracking-widest">10000</span>
              </div>
              <div className="text-center my-auto">
                <p className="text-sm font-semibold tracking-wide">
                  {isCrumpled ? '구겨지는 중... (가치는 변함없음)' : '내 근원적 가치는 훼손되지 않는다'}
                </p>
                <p className="text-[10px] opacity-75 mt-0.5">Click to test your unshakeable worth</p>
              </div>
              <div className="flex justify-between items-end text-[10px] font-medium opacity-80">
                <span>WHAT I AM</span>
                <span>₩10,000</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCrumpleToggle}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-500/15 hover:bg-emerald-500/25 px-4 py-2 rounded-xl transition-all"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isCrumpled ? 'animate-spin' : ''}`} />
              지폐 구겨보기 / 가치 확인하기
            </button>
          </div>

          {/* Explanation Guide */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="bg-surface border border-outline/20 rounded-2xl p-4 space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-amber-600">
                <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                What I have (가진 것 / 일시적 조건)
              </div>
              <p className="text-on-surface/70 leading-relaxed">
                직업, 성적, 재산, 타인의 평판, 내 몸의 상태 등은 단지 **내가 가지거나 경험하는 특성**일 뿐입니다.
              </p>
            </div>
            <div className="bg-surface border border-emerald-500/30 rounded-2xl p-4 space-y-1.5 bg-emerald-500/5">
              <div className="flex items-center gap-2 font-bold text-emerald-600">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                What I am (진짜 나 / 배경자)
              </div>
              <p className="text-on-surface/70 leading-relaxed">
                조건이 변해도 이 상황을 고요히 알아차리고 있는 **근원적 자율적 의식**은 언제나 완전합니다.
              </p>
            </div>
          </div>

          {/* New Item Form */}
          <form onSubmit={handleSave} className="bg-surface border border-outline/30 rounded-3xl p-5 space-y-4">
            <h3 className="text-sm font-bold text-on-surface flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-amber-500" /> 소유와 본질의 분리 기록하기
            </h3>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-on-surface/80 mb-1">
                  [What I Have] 내가 가진 조건 / 타인의 평가 / 흔들리는 상황
                </label>
                <input
                  type="text"
                  placeholder="예: 이번 업무 성과 미흡, 낮은 시험 점수, 타인의 차가운 반응"
                  value={whatIHaveInput}
                  onChange={(e) => setWhatIHaveInput(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-outline/30 bg-surface text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-emerald-700 mb-1">
                  [What I Am] 조건과 상관없이 온전히 존귀한 진짜 나
                </label>
                <input
                  type="text"
                  placeholder="예: 이 경험을 통해 배우고 성장하며 내 삶의 가치를 스스로 결정하는 온전한 자아"
                  value={whatIAmInput}
                  onChange={(e) => setWhatIAmInput(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/5 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={!whatIHaveInput.trim() || !whatIAmInput.trim()}
              className="w-full py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-all flex items-center justify-center gap-1.5 shadow-md disabled:opacity-50"
            >
              <Check className="w-4 h-4" /> 본질 분리 기록 추가하기
            </button>
          </form>

          {/* List of Saved Items */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-on-surface/70">저장된 본질 분리 노트 ({items.length})</h4>
            {items.map((item) => (
              <div key={item.id} className="bg-surface border border-outline/20 rounded-2xl p-4 space-y-2">
                <div className="flex items-start justify-between">
                  <span className="text-[10px] text-on-surface/50">{item.createdAt}</span>
                </div>
                <div className="text-xs space-y-1">
                  <div className="text-on-surface/60 line-through">
                    <strong className="text-amber-600 font-semibold text-[11px] no-underline mr-1">[Have]</strong>
                    {item.whatIHave}
                  </div>
                  <div className="text-on-surface font-semibold bg-emerald-500/10 p-2.5 rounded-xl border border-emerald-500/20 text-emerald-900">
                    <strong className="text-emerald-700 font-bold mr-1">[Am]</strong>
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
