import React, { useState } from 'react';
import { Scale, Sparkles, Check, X, HeartHandshake, ShieldCheck } from 'lucide-react';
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 font-sans" style={{ background: 'var(--color-scrim)' }}>
      <div className="bg-paper border border-outline w-full max-w-xl flex flex-col max-h-[90vh] overflow-hidden" style={{ borderRadius: '4px', boxShadow: 'var(--shadow-page)' }}>
        {/* Header */}
        <div className="p-6 border-b border-outline flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 flex items-center justify-center bg-paper-deep border border-outline" style={{ borderRadius: '2px' }}>
              <Scale className="w-6 h-6 text-ink" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-ink font-serif">가치 충돌 클리닉</h2>
              <p className="text-xs text-ink-soft italic">행복과 자아실현 기준으로 상충 가치 균형 잡기</p>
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

        <form onSubmit={handleSave} className="p-6 overflow-y-auto flex-1 space-y-5">
          <div className="bg-paper-deep border-l-2 border-ink p-4 flex items-start gap-3" style={{ borderRadius: '2px' }}>
            <Sparkles className="w-5 h-5 text-ink shrink-0 mt-0.5" />
            <div className="text-xs text-ink leading-relaxed">
              <strong className="text-ink">가치 충돌 해소 메커니즘 — </strong>
              두 영역의 요구가 충돌할 때 무기력감을 느낍니다. 뇌과학적으로 최상위 가치인 <strong>&lsquo;행복&rsquo;</strong> 또는 <strong>&lsquo;자아실현&rsquo;</strong>을 기준으로 가치 우선순위를 재설정하면 모순이 해소됩니다.
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold tracking-wider uppercase text-ink-soft mb-2">
                충돌하는 가치 A
              </label>
              <input
                type="text"
                value={domainA}
                onChange={(e) => setDomainA(e.target.value)}
                placeholder="예: 직업적 성과, 야근"
                className="w-full p-3 border border-outline bg-transparent text-xs focus:outline-none focus:border-ink placeholder:text-ink-soft/60"
                style={{ borderRadius: '2px' }}
              />
            </div>
            <div>
              <label className="block text-xs font-bold tracking-wider uppercase text-ink-soft mb-2">
                충돌하는 가치 B
              </label>
              <input
                type="text"
                value={domainB}
                onChange={(e) => setDomainB(e.target.value)}
                placeholder="예: 가족과의 시간, 건강"
                className="w-full p-3 border border-outline bg-transparent text-xs focus:outline-none focus:border-ink placeholder:text-ink-soft/60"
                style={{ borderRadius: '2px' }}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold tracking-wider uppercase text-ink">
              조정의 최상위 기준
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPriorityStandard('행복')}
                className={`p-3.5 text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer border ${
                  priorityStandard === '행복'
                    ? 'bg-ink text-paper border-ink'
                    : 'bg-paper text-ink border-outline hover:bg-paper-deep'
                }`}
                style={{ borderRadius: '2px' }}
              >
                <HeartHandshake className="w-4 h-4" />
                <span>#5 궁극적 행복 기준</span>
              </button>
              <button
                type="button"
                onClick={() => setPriorityStandard('자아실현')}
                className={`p-3.5 text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer border ${
                  priorityStandard === '자아실현'
                    ? 'bg-ink text-paper border-ink'
                    : 'bg-paper text-ink border-outline hover:bg-paper-deep'
                }`}
                style={{ borderRadius: '2px' }}
              >
                <ShieldCheck className="w-4 h-4" />
                <span>#1 자아실현 기준</span>
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold tracking-wider uppercase text-ink-soft">
              최종 상충 가치 조정 결론 및 실천 지침
            </label>
            <textarea
              rows={4}
              value={resolutionNotes}
              onChange={(e) => setResolutionNotes(e.target.value)}
              placeholder="예: 궁극적인 행복을 위해 평일 근무시간에는 일에 몰입하고, 퇴근 후에는 가족과의 시간에 온전히 현존한다."
              className="w-full p-4 border border-outline bg-transparent text-xs focus:outline-none focus:border-ink leading-relaxed placeholder:text-ink-soft/60"
              style={{ borderRadius: '2px' }}
            />
          </div>

          <button
            type="submit"
            disabled={!domainA.trim() || !domainB.trim()}
            className="w-full py-3.5 bg-ink text-paper text-xs font-bold flex items-center justify-center gap-2 disabled:opacity-30 transition-colors cursor-pointer hover:bg-on-paper-container"
            style={{ borderRadius: '2px' }}
          >
            <Check className="w-4 h-4" /> 가치 충돌 조정 확정 및 적용
          </button>
        </form>
      </div>
    </div>
  );
};
