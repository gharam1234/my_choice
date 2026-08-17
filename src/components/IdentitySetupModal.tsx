import React, { useState, useEffect } from 'react';
import { UserIdentity } from '../types';
import { ShieldCheck, Heart, Sparkles, Check, ArrowRight, ArrowLeft, X, Edit3, RotateCcw } from 'lucide-react';

interface IdentitySetupModalProps {
  currentIdentity?: UserIdentity;
  onSave: (identity: UserIdentity) => void;
  onClose: () => void;
}

export const IdentitySetupModal: React.FC<IdentitySetupModalProps> = ({
  currentIdentity,
  onSave,
  onClose,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);

  const defaultValuesList = [
    '가족 돌봄', '건강', '경제적 자립', '성장', '연민', '정직',
    '창의성', '존중', '자유', '책임감', '평온', '전문성',
  ];

  const [selectedValues, setSelectedValues] = useState<string[]>(
    currentIdentity?.coreValues || ['가족 돌봄', '경제적 자립', '성장']
  );
  const [whyReason, setWhyReason] = useState<string>(
    currentIdentity?.whyReason || '사랑하는 가족의 안정을 지키고 내 삶의 자율성을 스스로 구축하기 위해'
  );
  const [customValueInput, setCustomValueInput] = useState<string>('');
  const [customIdentitySentence, setCustomIdentitySentence] = useState<string>(
    currentIdentity?.identityStatement || ''
  );
  const [isManualEdited, setIsManualEdited] = useState<boolean>(
    !!currentIdentity?.identityStatement
  );

  const defaultAutoSentence = `나는 [${
    selectedValues.length > 0 ? selectedValues.join(', ') : '내 삶의 중요한 가치'
  }]를 최우선 가치로 두고, 내 삶을 스스로 선택하고 지켜내는 사람이다.`;

  useEffect(() => {
    if (!isManualEdited || !customIdentitySentence) {
      setCustomIdentitySentence(defaultAutoSentence);
    }
  }, [selectedValues, isManualEdited]);

  const toggleValue = (val: string) => {
    if (selectedValues.includes(val)) {
      setSelectedValues(selectedValues.filter((v) => v !== val));
    } else {
      if (selectedValues.length >= 3) {
        setSelectedValues([...selectedValues.slice(1), val]);
      } else {
        setSelectedValues([...selectedValues, val]);
      }
    }
  };

  const handleAddCustomValue = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && customValueInput.trim()) {
      e.preventDefault();
      const trimmed = customValueInput.trim();
      if (!selectedValues.includes(trimmed)) {
        if (selectedValues.length >= 3) {
          setSelectedValues([...selectedValues.slice(1), trimmed]);
        } else {
          setSelectedValues([...selectedValues, trimmed]);
        }
      }
      setCustomValueInput('');
    }
  };

  const handleResetAutoSentence = () => {
    setIsManualEdited(false);
    setCustomIdentitySentence(defaultAutoSentence);
  };

  const handleFinish = () => {
    const finalSentence = customIdentitySentence.trim() || defaultAutoSentence;
    const updated: UserIdentity = {
      coreValues: selectedValues,
      whyReason: whyReason.trim() || '내 삶의 근원적 자유와 내적 주권을 지키기 위해',
      identityStatement: finalSentence,
      updatedAt: new Date().toLocaleDateString('ko-KR'),
    };
    onSave(updated);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 font-sans" style={{ background: 'var(--color-scrim)' }}>
      <div className="bg-paper border border-outline w-full max-w-xl flex flex-col max-h-[90vh] overflow-hidden" style={{ borderRadius: '4px', boxShadow: 'var(--shadow-page)' }}>

        {/* Header */}
        <div className="p-6 border-b border-outline flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 flex items-center justify-center bg-paper-deep border border-outline" style={{ borderRadius: '2px' }}>
              <ShieldCheck className="w-6 h-6 text-ink" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-ink font-serif">핵심 가치 &amp; 정체성 정립</h2>
              <p className="text-xs text-ink-soft italic">Self-Affirmation Theory 기반 자아 정립</p>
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

        {/* Step Tabs */}
        <div className="flex border-b border-outline bg-paper">
          {[
            { id: 1, label: '1. 핵심 가치 선택' },
            { id: 2, label: "2. 'Why' 이유 탐색" },
            { id: 3, label: '3. 정체성 문장 수정' },
          ].map((s) => (
            <button
              key={s.id}
              onClick={() => setStep(s.id as 1 | 2 | 3)}
              className={`flex-1 text-center py-3 text-xs font-bold transition-colors cursor-pointer border-b-2 ${
                step === s.id
                  ? 'border-ink text-ink bg-paper-deep'
                  : 'border-transparent text-ink-soft hover:bg-paper-deep'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Body Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {/* STEP 1: Select Core Values */}
          {step === 1 && (
            <div className="space-y-5">
              <div className="bg-paper-deep border-l-2 border-ink p-4 flex items-start gap-3" style={{ borderRadius: '2px' }}>
                <Heart className="w-5 h-5 text-ink shrink-0 mt-0.5" />
                <div className="text-sm text-ink leading-relaxed">
                  <p className="font-bold text-ink mb-1.5">내면의 주권 확립</p>
                  외부 보상이나 타인의 시선에 흔들리지 않도록, 삶에서 가장 소중한 <strong>핵심 가치(최대 3개)</strong>를 고르세요.
                </div>
              </div>

              <div className="flex items-center justify-between text-xs font-mono text-ink-soft">
                <span>선택 — {selectedValues.length}/3</span>
                <span className="text-[10px] tracking-wider uppercase">
                  선택 해제 = 다시 탭
                </span>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                {defaultValuesList.map((val) => {
                  const isSelected = selectedValues.includes(val);
                  return (
                    <button
                      key={val}
                      onClick={() => toggleValue(val)}
                      className={`px-3 py-2.5 text-sm font-semibold transition-colors border flex items-center justify-between cursor-pointer ${
                        isSelected
                          ? 'bg-ink text-paper border-ink'
                          : 'bg-paper text-ink border-outline hover:bg-paper-deep'
                      }`}
                      style={{ borderRadius: '2px' }}
                    >
                      <span>{val}</span>
                      {isSelected && <Check className="w-4 h-4 ml-1 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              <input
                type="text"
                placeholder="직접 가치 입력 후 Enter (예: 솔직함, 온전함)"
                value={customValueInput}
                onChange={(e) => setCustomValueInput(e.target.value)}
                onKeyDown={handleAddCustomValue}
                className="w-full px-4 py-2.5 border border-outline bg-transparent text-sm focus:outline-none focus:border-ink placeholder:text-ink-soft/60"
                style={{ borderRadius: '2px' }}
              />
            </div>
          )}

          {/* STEP 2: Why Exploration */}
          {step === 2 && (
            <div className="space-y-5">
              <div className="bg-paper-deep border-l-2 border-ink p-4" style={{ borderRadius: '2px' }}>
                <h4 className="text-sm font-bold text-ink mb-1.5">&ldquo;왜(Why)&rdquo; 탐색</h4>
                <p className="text-xs text-ink-soft leading-relaxed">
                  선택하신 가치 <span className="font-bold text-ink">[{selectedValues.join(', ')}]</span>가 왜 당신의 삶에서 다른 무엇보다 중요한가요?
                </p>
              </div>

              <div className="space-y-3">
                <label className="block text-xs font-bold tracking-wider uppercase text-ink-soft">
                  이 가치들을 지켜낼 때 나는 어떤 사람이 되나요?
                </label>
                <textarea
                  rows={4}
                  value={whyReason}
                  onChange={(e) => setWhyReason(e.target.value)}
                  placeholder="예: 사랑하는 가족의 안정을 지키고, 타인의 시선이나 짧은 성과에 흔들리지 않는 자유롭고 단단한 삶을 살아가기 위해"
                  className="w-full p-4 border border-outline bg-transparent text-sm focus:outline-none focus:border-ink leading-relaxed placeholder:text-ink-soft/60"
                  style={{ borderRadius: '2px' }}
                />
              </div>
            </div>
          )}

          {/* STEP 3: Identity Sentence */}
          {step === 3 && (
            <div className="space-y-5">
              <div className="text-center space-y-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-paper-deep text-ink text-xs font-bold tracking-wider uppercase border border-outline">
                  <Sparkles className="w-3.5 h-3.5" /> Saying is Believing
                </div>
                <h3 className="text-lg font-bold text-ink font-serif">나의 명사형 정체성 문장 수정</h3>
                <p className="text-xs text-ink-soft leading-relaxed">
                  아래 텍스트 박스에서 정체성 문장을 원하는 문구로 직접 수정 및 작성하실 수 있습니다.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-ink flex items-center gap-1 tracking-wider uppercase">
                    <Edit3 className="w-4 h-4 text-ink" /> 정체성 문장 편집
                  </label>
                  {isManualEdited && (
                    <button
                      onClick={handleResetAutoSentence}
                      className="text-[11px] text-ink-soft hover:text-ink flex items-center gap-1 font-medium hover:underline cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" /> 자동 문장으로 되돌리기
                    </button>
                  )}
                </div>

                <textarea
                  rows={4}
                  value={customIdentitySentence}
                  onChange={(e) => {
                    setCustomIdentitySentence(e.target.value);
                    setIsManualEdited(true);
                  }}
                  className="w-full p-4 border-2 border-ink bg-paper text-sm md:text-base font-bold text-ink focus:outline-none focus:border-ink leading-relaxed font-serif italic"
                  style={{ borderRadius: '2px' }}
                  placeholder="나는 ~을 최우선 가치로 두고, 내 삶을 스스로 선택하고 지켜내는 사람이다."
                />

                <div className="text-xs text-ink-soft bg-paper-deep border-l-2 border-ink p-3 leading-relaxed" style={{ borderRadius: '2px' }}>
                  <strong className="text-ink">작성 Tip — </strong>단지 행동(&ldquo;일한다&rdquo;)이 아닌 명사형 정체성(&ldquo;지켜내는 사람이다&rdquo;)으로 표현할 때 내면의 신념이 가장 강해집니다.
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-outline flex items-center justify-between">
          {step > 1 ? (
            <button
              onClick={() => setStep((s) => (s - 1) as any)}
              className="px-4 py-2.5 border border-outline text-sm font-medium hover:bg-paper-deep flex items-center gap-1.5 transition-colors cursor-pointer"
              style={{ borderRadius: '2px' }}
            >
              <ArrowLeft className="w-4 h-4" /> 이전
            </button>
          ) : (
            <div></div>
          )}

          {step < 3 ? (
            <button
              onClick={() => setStep((s) => (s + 1) as any)}
              className="px-6 py-2.5 bg-paper text-ink border border-outline text-sm font-semibold hover:bg-paper-deep flex items-center gap-1.5 transition-colors cursor-pointer"
              style={{ borderRadius: '2px' }}
            >
              다음 <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleFinish}
              className="px-6 py-2.5 bg-ink text-paper border border-ink text-sm font-bold flex items-center gap-2 transition-colors cursor-pointer hover:bg-on-paper-container"
              style={{ borderRadius: '2px' }}
            >
              <Check className="w-4 h-4" /> 정체성 선언 저장
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
