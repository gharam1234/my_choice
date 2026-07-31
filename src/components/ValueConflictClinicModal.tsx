import React, { useState } from 'react';
import { Scale, Sparkles, Check, X, ArrowRight, HeartHandshake, ShieldCheck } from 'lucide-react';
import { ValueConflict } from '../types';

interface ValueConflictClinicModalProps {
  onSaveConflict: (conflict: ValueConflict) => void;
  onClose: () => void;
}

export const ValueConflictClinicModal: React.FC<ValueConflictClinicModalProps> = ({
  onSaveConflict,
  onClose,
}) => {
  const [domainA, setDomainA] = useState('직업적 성공 / 빠른 성과');
  const [domainB, setDomainB] = useState('가족과의 시간 / 마음의 평온');
  const [priorityStandard, setPriorityStandard] = useState<'행복' | '자아실현'>('행복');
  const [resolutionNotes, setResolutionNotes] = useState(
    '궁극적인 행복을 위해 직업적 성과는 주 40시간 집중으로 다하고, 주말과 저녁은 가족 및 나 자신과의 평온한 시간으로 명확히 구분하여 존중한다.'
  );

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!domainA.trim() || !domainB.trim()) return;

    onSaveConflict({
      domainA: domainA.trim(),
      domainB: domainB.trim(),
      priorityStandard,
      resolutionNotes: resolutionNotes.trim(),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-surface border border-outline/30 rounded-3xl w-full max-w-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-6 border-b border-outline/20 flex items-center justify-between bg-gradient-to-r from-emerald-900/10 via-surface to-teal-900/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-700/15 text-emerald-800 flex items-center justify-center">
              <Scale className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-on-surface">가치 충돌 클리닉 (Value Conflict Resolution)</h2>
              <p className="text-xs text-on-surface/60">행복과 자아실현을 기준으로 상충 가치 균형 잡기</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full hover:bg-outline/10 flex items-center justify-center text-on-surface/60 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSave} className="p-6 overflow-y-auto flex-1 space-y-5">
          <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-4 flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
            <div className="text-xs text-emerald-900/90 leading-relaxed">
              <strong>가치 충돌 해소 메커니즘:</strong> 두 영역의 요구가 충돌할 때 무기력감을 느낍니다. 뇌과학적으로 최상위 가치인 **'행복'** 또는 **'자아실현'**을 기준으로 가치 우선순위를 재설정하면 모순이 해소됩니다.
            </div>
          </div>

          {/* Conflict Domains Input */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-on-surface/80 mb-1">
                충돌하는 가치 A
              </label>
              <input
                type="text"
                value={domainA}
                onChange={(e) => setDomainA(e.target.value)}
                placeholder="예: 직업적 성과, 야근"
                className="w-full p-3 rounded-xl border border-outline/30 bg-surface text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600/40"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-on-surface/80 mb-1">
                충돌하는 가치 B
              </label>
              <input
                type="text"
                value={domainB}
                onChange={(e) => setDomainB(e.target.value)}
                placeholder="예: 가족과의 시간, 건강"
                className="w-full p-3 rounded-xl border border-outline/30 bg-surface text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600/40"
              />
            </div>
          </div>

          {/* Priority Standard Selector */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-emerald-800">
              조정의 최상위 기준 선택
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPriorityStandard('행복')}
                className={`p-3.5 rounded-2xl border text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  priorityStandard === '행복'
                    ? 'bg-emerald-700 text-white border-emerald-700 shadow-md'
                    : 'bg-surface border-outline/30 text-on-surface/70 hover:border-emerald-600/50'
                }`}
              >
                <HeartHandshake className="w-4 h-4" />
                <span>#5 궁극적 행복 기준</span>
              </button>
              <button
                type="button"
                onClick={() => setPriorityStandard('자아실현')}
                className={`p-3.5 rounded-2xl border text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  priorityStandard === '자아실현'
                    ? 'bg-emerald-700 text-white border-emerald-700 shadow-md'
                    : 'bg-surface border-outline/30 text-on-surface/70 hover:border-emerald-600/50'
                }`}
              >
                <ShieldCheck className="w-4 h-4" />
                <span>#1 자아실현 기준</span>
              </button>
            </div>
          </div>

          {/* Resolution Notes */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-on-surface/80">
              최종 상충 가치 조정 결론 및 실천 지침
            </label>
            <textarea
              rows={4}
              value={resolutionNotes}
              onChange={(e) => setResolutionNotes(e.target.value)}
              placeholder="예: 궁극적인 행복을 위해 평일 근무시간에는 일에 몰입하고, 퇴근 후에는 가족과의 시간에 온전히 현존한다."
              className="w-full p-4 rounded-2xl border border-outline/30 bg-surface text-xs focus:outline-none focus:ring-2 focus:ring-emerald-600/40 leading-relaxed"
            />
          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={!domainA.trim() || !domainB.trim()}
            className="w-full py-3.5 rounded-2xl bg-emerald-700 text-white text-xs font-bold hover:bg-emerald-800 transition-all flex items-center justify-center gap-2 shadow-lg cursor-pointer disabled:opacity-50"
          >
            <Check className="w-4 h-4" /> 가치 충돌 조정 확정 및 적용
          </button>
        </form>
      </div>
    </div>
  );
};
