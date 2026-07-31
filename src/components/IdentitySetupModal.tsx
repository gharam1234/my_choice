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
    '가족 돌봄',
    '건강',
    '경제적 자립',
    '성장',
    '연민',
    '정직',
    '창의성',
    '존중',
    '자유',
    '책임감',
    '평온',
    '전문성',
  ];

  const [selectedValues, setSelectedValues] = useState<string[]>(
    currentIdentity?.coreValues || ['가족 돌봄', '경제적 자립', '성장']
  );
  const [whyReason, setWhyReason] = useState<string>(
    currentIdentity?.whyReason || '사랑하는 가족의 안정을 지키고 내 삶의 자율성을 스스로 구축하기 위해'
  );
  const [customValueInput, setCustomValueInput] = useState<string>('');
  
  // Directly editable Identity statement sentence
  const [customIdentitySentence, setCustomIdentitySentence] = useState<string>(
    currentIdentity?.identityStatement || ''
  );
  const [isManualEdited, setIsManualEdited] = useState<boolean>(
    !!currentIdentity?.identityStatement
  );

  // Auto-generate sentence when values change (unless manually customized)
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
      // Allow unselecting
      setSelectedValues(selectedValues.filter((v) => v !== val));
    } else {
      if (selectedValues.length >= 3) {
        // If 3 items reached, replace the first item with the new one for quick swap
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
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-surface border border-outline/30 rounded-3xl w-full max-w-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-6 border-b border-outline/20 flex items-center justify-between bg-primary/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-on-surface">나의 핵심 가치 & 정체성 정립</h2>
              <p className="text-xs text-on-surface/60">Self-Affirmation Theory 기반 자아 정립</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full hover:bg-outline/10 flex items-center justify-center text-on-surface/60 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Progress Bar (Clickable Tab Navigation) */}
        <div className="flex border-b border-outline/10 bg-surface">
          <button
            onClick={() => setStep(1)}
            className={`flex-1 text-center py-3 text-xs font-bold border-b-2 transition-all cursor-pointer ${
              step === 1
                ? 'border-primary text-primary bg-primary/5'
                : 'border-transparent text-on-surface/50 hover:bg-outline/5'
            }`}
          >
            1. 핵심 가치 선택
          </button>
          <button
            onClick={() => setStep(2)}
            className={`flex-1 text-center py-3 text-xs font-bold border-b-2 transition-all cursor-pointer ${
              step === 2
                ? 'border-primary text-primary bg-primary/5'
                : 'border-transparent text-on-surface/50 hover:bg-outline/5'
            }`}
          >
            2. 'Why' 이유 탐색
          </button>
          <button
            onClick={() => setStep(3)}
            className={`flex-1 text-center py-3 text-xs font-bold border-b-2 transition-all cursor-pointer ${
              step === 3
                ? 'border-primary text-primary bg-primary/5'
                : 'border-transparent text-on-surface/50 hover:bg-outline/5'
            }`}
          >
            3. 정체성 문장 수정
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {/* STEP 1: Select Core Values */}
          {step === 1 && (
            <div className="space-y-4 animate-fade-in">
              <div className="bg-primary/5 border border-primary/20 rounded-2xl p-4 flex items-start gap-3">
                <Heart className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div className="text-sm text-on-surface/80">
                  <p className="font-semibold text-primary mb-0.5">내면의 주권(내적 통제 소재) 확립</p>
                  외부 보상이나 타인의 시선에 흔들리지 않도록, 삶에서 가장 소중한 **핵심 가치(최대 3개)**를 고르세요.
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-on-surface/60 font-medium">
                <span>선택한 가치 ({selectedValues.length}/3)</span>
                <span className="text-primary/70 text-[11px]">
                  *선택된 카드를 누르면 해제되며, 다른 카드를 누르면 교체됩니다.
                </span>
              </div>

              {/* Grid of Values */}
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                {defaultValuesList.map((val) => {
                  const isSelected = selectedValues.includes(val);
                  return (
                    <button
                      key={val}
                      onClick={() => toggleValue(val)}
                      className={`px-3 py-2.5 rounded-xl text-sm font-medium transition-all border flex items-center justify-between cursor-pointer ${
                        isSelected
                          ? 'bg-primary text-on-primary border-primary shadow-sm scale-[1.02]'
                          : 'bg-surface border-outline/30 text-on-surface/80 hover:border-primary/50 hover:bg-primary/5'
                      }`}
                    >
                      <span>{val}</span>
                      {isSelected && <Check className="w-4 h-4 text-on-primary ml-1 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {/* Custom Value Input */}
              <div className="pt-2">
                <input
                  type="text"
                  placeholder="직접 가치 입력 후 Enter (예: 솔직함, 온전함)"
                  value={customValueInput}
                  onChange={(e) => setCustomValueInput(e.target.value)}
                  onKeyDown={handleAddCustomValue}
                  className="w-full px-4 py-2.5 rounded-xl border border-outline/30 bg-surface text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                />
              </div>
            </div>
          )}

          {/* STEP 2: 'Why' Exploration */}
          {step === 2 && (
            <div className="space-y-5 animate-fade-in">
              <div className="bg-primary/5 border border-primary/20 rounded-2xl p-4">
                <h4 className="text-sm font-bold text-primary mb-1">'왜(Why)' 탐색 질문</h4>
                <p className="text-xs text-on-surface/70">
                  선택하신 가치 <span className="font-semibold text-primary">[{selectedValues.join(', ')}]</span>가 왜 당신의 삶에서 다른 무엇보다 중요한가요?
                </p>
              </div>

              <div className="space-y-3">
                <label className="block text-xs font-semibold text-on-surface/80">
                  이 가치들을 지켜낼 때 나는 어떤 사람이 되나요?
                </label>
                <textarea
                  rows={4}
                  value={whyReason}
                  onChange={(e) => setWhyReason(e.target.value)}
                  placeholder="예: 사랑하는 가족의 안정을 지키고, 타인의 시선이나 짧은 성과에 흔들리지 않는 자유롭고 단단한 삶을 살아가기 위해"
                  className="w-full p-4 rounded-2xl border border-outline/30 bg-surface text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 leading-relaxed"
                />
              </div>
            </div>
          )}

          {/* STEP 3: Saying is Believing Identity Editable Sentence */}
          {step === 3 && (
            <div className="space-y-5 animate-fade-in">
              <div className="text-center space-y-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-600 text-xs font-semibold border border-amber-500/20">
                  <Sparkles className="w-3.5 h-3.5" /> Saying is Believing (정체성 문장)
                </div>
                <h3 className="text-lg font-bold text-on-surface">나의 명사형 정체성(Self-Identity) 문장 수정</h3>
                <p className="text-xs text-on-surface/60">
                  아래 텍스트 박스에서 정체성 문장을 원하는 문구로 **직접 수정 및 작성**하실 수 있습니다.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-primary flex items-center gap-1">
                    <Edit3 className="w-4 h-4 text-primary" /> 정체성 문장 편집
                  </label>
                  {isManualEdited && (
                    <button
                      onClick={handleResetAutoSentence}
                      className="text-[11px] text-primary/70 hover:text-primary flex items-center gap-1 font-medium hover:underline"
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
                  className="w-full p-4 rounded-2xl border-2 border-primary/30 bg-primary/5 text-sm md:text-base font-bold text-on-surface focus:outline-none focus:ring-2 focus:ring-primary leading-relaxed shadow-inner"
                  placeholder="나는 ~을 최우선 가치로 두고, 내 삶을 스스로 선택하고 지켜내는 사람이다."
                />
                
                <div className="text-xs text-on-surface/60 bg-surface border border-outline/20 p-3 rounded-xl">
                  💡 <strong>작성 Tip:</strong> 단지 행동("일한다")이 아닌 명사형 정체성("지켜내는 사람이다")으로 표현할 때 내면의 신념이 가장 강해집니다.
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Navigation */}
        <div className="p-4 border-t border-outline/20 bg-surface flex items-center justify-between">
          {step > 1 ? (
            <button
              onClick={() => setStep((s) => (s - 1) as any)}
              className="px-4 py-2.5 rounded-xl border border-outline/30 text-sm font-medium hover:bg-outline/10 flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" /> 이전
            </button>
          ) : (
            <div></div>
          )}

          {step < 3 ? (
            <button
              onClick={() => setStep((s) => (s + 1) as any)}
              className="px-6 py-2.5 rounded-xl bg-primary text-on-primary text-sm font-semibold hover:bg-primary/90 flex items-center gap-1.5 transition-all shadow-md cursor-pointer"
            >
              다음 <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleFinish}
              className="px-6 py-2.5 rounded-xl bg-primary text-on-primary text-sm font-bold hover:bg-primary/90 flex items-center gap-2 transition-all shadow-lg scale-[1.02] cursor-pointer"
            >
              <Check className="w-4 h-4" /> 정체성 선언 저장하기
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
