import React, { useState } from 'react';
import { ReframingNote } from '../types';
import { ArrowRight, ArrowLeft, Sparkles, CheckCircle, Edit2, History, HeartHandshake, AlertCircle, BookOpen, User, GraduationCap, Heart, HelpCircle } from 'lucide-react';

interface ReframingViewProps {
  savedReframings: ReframingNote[];
  onSaveReframing: (note: ReframingNote) => void;
}

export const ReframingView: React.FC<ReframingViewProps> = ({
  savedReframings,
  onSaveReframing,
}) => {
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);
  const [situationInput, setSituationInput] = useState('');
  const [selectedValues, setSelectedValues] = useState<string[]>(['경제적 자립', '가족 돌봄']);
  const [whyReasonInput, setWhyReasonInput] = useState('');
  const [customValue, setCustomValue] = useState('');
  const [reframedText, setReframedText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<'직장인' | '수험생/취준생' | '가족/돌봄' | '일상'>('직장인');

  const defaultValues = [
    '👨‍👩‍👧 가족의 안정',
    '💰 경제적 자립',
    '📈 직업적 성장',
    '🎓 전문성',
    '❤️ 연민 & 사랑',
    '🛡️ 책임감',
    '🌿 자유',
    '💪 건강',
    '🤝 정직 & 신뢰',
    '🕊️ 내면의 평화',
  ];

  // 3 Preset Examples (사용자 기획안 3선)
  const examplePresets = [
    {
      category: '직장인' as const,
      icon: User,
      title: '직장인 야근 & 출퇴근',
      step1: '상사 눈치 보며 어쩔 수 없이 오늘도 야근하고 지옥철에 시달린다.',
      values: ['경제적 자립', '가족 돌봄'],
      why: '내가 사랑하는 가족의 안정을 지키고 내 삶을 스스로 책임지기 위해',
      step3: '나는 내가 사랑하는 가족의 안정과 나의 경제적 자립을 위해, 오늘 이 직장 생활을 스스로 선택해서 해냈다.',
    },
    {
      category: '수험생/취준생' as const,
      icon: GraduationCap,
      title: '수험생/취준생 공부',
      step1: '남들은 다 잘나가는데 나만 어쩔 수 없이 도서관에 갇혀 시험 공부를 해야 한다.',
      values: ['성장', '전문성'],
      why: '타인의 인정이 아니라 내 지적 성장과 원하는 분야의 전문가가 되기 위해',
      step3: '나는 타인의 평가가 아닌 내 삶의 성장과 전문성을 구축하기 위해, 오늘 도서관에서의 시간을 주체적으로 선택했다.',
    },
    {
      category: '가족/돌봄' as const,
      icon: Heart,
      title: '가족 돌봄 및 케어',
      step1: '아픈 가족을 보살피느라 어쩔 수 없이 내 개인 시간과 꿈을 다 희생하고 있다.',
      values: ['연민 & 사랑', '가족 돌봄'],
      why: '소중한 사람의 고통을 함께 나누고 따뜻하게 보살피고 싶어서',
      step3: '나는 내가 소중히 여기는 연민과 숭고한 사랑의 가치를 실천하기 위해, 오늘 이 돌봄의 삶을 내 의지로 선택했다.',
    },
  ];

  // Passive keyword detector
  const passiveKeywords = ['어쩔 수 없이', '남 때문에', '~해야만 했다', '해야만 했다', '어쩔수없이', '때문에', '희생', '갇혀'];
  const hasPassiveKeyword = passiveKeywords.some((kw) => situationInput.includes(kw));

  const toggleValue = (value: string) => {
    if (selectedValues.includes(value)) {
      setSelectedValues(selectedValues.filter((v) => v !== value));
    } else {
      setSelectedValues([...selectedValues, value]);
    }
  };

  const handleAddCustomValue = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && customValue.trim()) {
      e.preventDefault();
      if (!selectedValues.includes(customValue.trim())) {
        setSelectedValues([...selectedValues, customValue.trim()]);
      }
      setCustomValue('');
    }
  };

  const applyPresetExample = (preset: typeof examplePresets[0]) => {
    setSituationInput(preset.step1);
    setSelectedValues(preset.values);
    setWhyReasonInput(preset.why);
    setReframedText(preset.step3);
    setSelectedCategory(preset.category);
  };

  const handleGoToStep3 = async () => {
    setCurrentStep(3);
    setIsGenerating(true);

    try {
      const res = await fetch('/api/reframe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          situation: situationInput || '어제 늦게까지 야근을 하느라 어쩔 수 없이 운동을 가지 못했다.',
          values: selectedValues,
          whyReason: whyReasonInput,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setReframedText(data.reframe || '');
      } else {
        const valueStr = selectedValues.length > 0 ? selectedValues.join(', ') : '소중한 가치';
        const whyStr = whyReasonInput ? `(${whyReasonInput})` : '';
        setReframedText(
          `나는 ${valueStr}의 가치 ${whyStr}를 지키고 실천하기 위해, 오늘 이 상황을 주체적으로 선택하고 감당했다.`
        );
      }
    } catch (err) {
      const valueStr = selectedValues.length > 0 ? selectedValues.join(', ') : '나의 가치';
      setReframedText(
        `나는 ${valueStr}(을)를 소중히 지키기 위해 이 상황에서 내 의지로 주체적인 선택을 내렸습니다.`
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSave = () => {
    if (!situationInput.trim()) return;

    const newNote: ReframingNote = {
      id: `reframe-${Date.now()}`,
      originalText: situationInput,
      values: selectedValues,
      whyReason: whyReasonInput,
      reframedText: reframedText || situationInput,
      createdAt: new Date().toLocaleString('ko-KR', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      category: selectedCategory,
    };

    onSaveReframing(newNote);
    // Reset wizard
    setSituationInput('');
    setWhyReasonInput('');
    setCurrentStep(1);
    setReframedText('');
  };

  // Helper to render passive keyword highlighting
  const renderHighlightedOriginal = (text: string) => {
    const raw = text || '어제 늦게까지 야근을 하느라 어쩔 수 없이 운동을 가지 못했다.';
    const regex = new RegExp(`(${passiveKeywords.join('|')})`, 'g');
    const parts = raw.split(regex);

    return (
      <p className="text-base text-on-surface leading-relaxed">
        {parts.map((part, index) =>
          passiveKeywords.includes(part) ? (
            <span
              key={index}
              className="bg-error-container text-on-error-container px-1.5 py-0.5 rounded font-semibold border border-error-container/50 shadow-sm"
            >
              {part}
            </span>
          ) : (
            <span key={index}>{part}</span>
          )
        )}
      </p>
    );
  };

  return (
    <div className="flex-grow flex flex-col items-center justify-start pt-4 pb-20 px-5 md:px-10 max-w-3xl mx-auto w-full">
      {/* Preset Examples Cards Carousel/Tabs (사용자 기획안 예시 3선) */}
      <div className="w-full mb-8 bg-surface border border-outline/20 rounded-3xl p-5 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-bold text-primary">
            <BookOpen className="w-4 h-4 text-primary" />
            <span>실제 사용자 리프레이밍 작성 예시 3선 (참고 및 즉시 적용)</span>
          </div>
          <span className="text-[10px] text-on-surface/50">클릭 시 자동 세팅</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {examplePresets.map((preset) => {
            const Icon = preset.icon;
            return (
              <button
                key={preset.category}
                onClick={() => applyPresetExample(preset)}
                className="text-left p-3.5 rounded-2xl border border-outline/20 bg-surface-container-lowest hover:border-primary/50 hover:bg-primary/5 transition-all group flex flex-col justify-between"
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <div className="w-7 h-7 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-on-primary transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold text-on-surface">{preset.category}</span>
                </div>
                <p className="text-[11px] text-on-surface/70 line-clamp-2 leading-tight">
                  "{preset.step1}"
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Stepper Indicator */}
      <div className="w-full mb-10 flex justify-between items-center relative px-6 md:px-12">
        <div className="absolute top-1/2 left-10 right-10 h-0.5 bg-surface-variant -z-10 transform -translate-y-1/2" />

        {[1, 2, 3].map((num) => {
          const isActive = currentStep === num;
          const isDone = currentStep > num;
          const stepLabels = ['1. 피동 상황', '2. 가치&Why', '3. 주체적 확언'];

          return (
            <div key={num} className="flex flex-col items-center gap-1.5">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shadow-sm transition-all duration-300 ${
                  isActive || isDone
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-variant text-on-surface-variant'
                }`}
              >
                {num}
              </div>
              <span
                className={`text-xs font-medium ${
                  isActive ? 'text-primary font-bold' : 'text-on-surface-variant'
                }`}
              >
                {stepLabels[num - 1]}
              </span>
            </div>
          );
        })}
      </div>

      {/* Step 1: Passive Situation Recording (Wise Intervention) */}
      {currentStep === 1 && (
        <section className="w-full animate-fadeIn">
          <div className="bg-surface-container-lowest/80 backdrop-blur-md rounded-[24px] p-8 md:p-10 flex flex-col gap-6 border border-surface-variant/40 shadow-sm">
            <div>
              <h2 className="text-2xl font-bold text-on-surface mb-1">STEP 1. 피동적 상황 및 감정 기록</h2>
              <p className="text-sm text-on-surface-variant">
                오늘 하루 "어쩔 수 없이 해야만 해서" 답답하거나 화가 났던 일과 감정을 있는 그대로 적어보세요.
              </p>
            </div>

            <div className="relative w-full">
              <textarea
                value={situationInput}
                onChange={(e) => setSituationInput(e.target.value)}
                className="w-full min-h-[160px] bg-surface-container-lowest border-0 border-b-2 border-surface-variant focus:border-primary focus:ring-0 resize-none text-base md:text-lg text-on-surface p-4 rounded-t-lg transition-colors placeholder:text-outline/60 leading-relaxed"
                placeholder="예: 상사 눈치 보며 어쩔 수 없이 오늘도 야근하고 지옥철에 시달린다."
              />
              <div className="absolute bottom-4 right-4 text-outline-variant">
                <Edit2 className="w-5 h-5" />
              </div>
            </div>

            {/* App Text Detector Alert */}
            {hasPassiveKeyword && (
              <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 flex items-start gap-3 animate-fade-in">
                <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="text-xs text-amber-900/90 leading-relaxed">
                  <span className="font-bold text-amber-700">피동 언어가 감지되었습니다! </span>
                  '어쩔 수 없이', '남 때문에' 같은 표현은 뇌의 편도체를 과활성화하여 무기력감을 줍니다. 다음 단계에서 이를 주체적 프레임으로 전환해보세요.
                </div>
              </div>
            )}

            <div className="flex justify-between items-center mt-2">
              <p className="text-xs text-outline-variant">
                Tip: 있는 그대로 솔직하게 마음을 털어놓아도 좋습니다.
              </p>
              <button
                disabled={!situationInput.trim()}
                onClick={() => setCurrentStep(2)}
                className="bg-primary disabled:opacity-40 text-on-primary font-medium text-sm py-3 px-6 rounded-full hover:bg-primary-container transition-colors shadow-sm flex items-center gap-2 cursor-pointer"
              >
                <span>다음: 가치 연결</span>
                <ArrowRight className="w-4.5 h-4.5" />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Step 2: Inner Value & Why Connection */}
      {currentStep === 2 && (
        <section className="w-full animate-fadeIn">
          <div className="bg-surface-container-lowest/80 backdrop-blur-md rounded-[24px] p-8 md:p-10 flex flex-col gap-6 border border-surface-variant/40 shadow-sm">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[11px] font-bold text-primary bg-primary/10 px-2.5 py-0.5 rounded-full border border-primary/20">
                  Value-Anchored Reframing
                </span>
              </div>
              <h2 className="text-2xl font-bold text-on-surface mb-1.5">STEP 2. 핵심 내적 가치 및 이유(Why) 연결</h2>
              <p className="text-sm font-medium text-primary">
                "이 힘든 상황 속에서도 당신이 진짜 지켜내고 싶었던 핵심 가치는 무엇인가요?"
              </p>
              <p className="text-xs text-on-surface-variant mt-1">
                내가 수동적으로 당하고 있었던 게 아니라, 이 소중한 가치를 지키기 위해 내가 견뎌내고 있음을 명확히 정의합니다.
              </p>
            </div>

            <div className="space-y-3">
              <label className="block text-xs font-bold text-primary">1) 연결할 핵심 가치 선택</label>
              <div className="flex flex-wrap gap-2">
                {defaultValues.map((val) => {
                  const isSelected = selectedValues.includes(val);
                  return (
                    <button
                      key={val}
                      onClick={() => toggleValue(val)}
                      className={`border rounded-full py-1.5 px-4 text-xs font-semibold transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-primary text-on-primary border-primary font-bold shadow-sm'
                          : 'border-outline-variant/60 text-on-surface-variant hover:bg-surface-container-low hover:border-primary'
                      }`}
                    >
                      {val}
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full pt-1">
                <input
                  type="text"
                  value={customValue}
                  onChange={(e) => setCustomValue(e.target.value)}
                  onKeyDown={handleAddCustomValue}
                  placeholder="또는 직접 가치를 입력하고 엔터를 누르세요..."
                  className="w-full bg-surface-container-lowest border-0 border-b border-surface-variant focus:border-primary focus:ring-0 text-sm text-on-surface p-3 rounded-t-lg placeholder:text-outline/60"
                />
              </div>
            </div>

            {/* Why Question Input */}
            <div className="space-y-2 pt-2 border-t border-outline/10">
              <label className="block text-xs font-bold text-primary flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4" /> 2) 내가 이 가치를 소중히 여기는 진짜 이유는 무엇인가요? (Why)
              </label>
              <textarea
                rows={3}
                value={whyReasonInput}
                onChange={(e) => setWhyReasonInput(e.target.value)}
                placeholder="예: 내가 사랑하는 가족의 안정을 지키고 내 삶을 스스로 책임지기 위해"
                className="w-full bg-surface-container-lowest border border-outline/30 focus:border-primary focus:ring-1 focus:ring-primary text-sm text-on-surface p-4 rounded-xl leading-relaxed"
              />
            </div>

            <div className="flex justify-between mt-4">
              <button
                onClick={() => setCurrentStep(1)}
                className="text-primary font-medium text-sm py-3 px-6 rounded-full hover:bg-surface-container-low transition-colors flex items-center gap-2 cursor-pointer"
              >
                <ArrowLeft className="w-4.5 h-4.5" />
                <span>이전</span>
              </button>

              <button
                onClick={handleGoToStep3}
                className="bg-primary text-on-primary font-medium text-sm py-3 px-6 rounded-full hover:bg-primary-container transition-colors shadow-sm flex items-center gap-2 cursor-pointer"
              >
                <span>다음: 확언 문장 생성</span>
                <ArrowRight className="w-4.5 h-4.5" />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Step 3: Value-based Autonomous Affirmation Generation */}
      {currentStep === 3 && (
        <section className="w-full animate-fadeIn">
          <div className="bg-surface-container-lowest/80 backdrop-blur-md rounded-[24px] p-8 md:p-10 flex flex-col gap-6 border border-surface-variant/40 shadow-sm">
            <div>
              <h2 className="text-2xl font-bold text-on-surface mb-1">STEP 3. 가치 기반 주체적 확언 전환</h2>
              <p className="text-sm text-on-surface-variant">
                수동적 프레임을 "나는 [소중한 가치/이유]를 위해, [현재 상황]을 스스로 선택했다"의 확언으로 만듭니다.
              </p>
            </div>

            {/* Previous Sentence Box with Highlight */}
            <div className="bg-surface-container-low rounded-2xl p-5 relative border border-surface-variant/30 space-y-2">
              <span className="absolute top-4 right-4 text-outline-variant">
                <History className="w-5 h-5" />
              </span>
              <p className="text-xs text-on-surface-variant font-bold">
                이전 피동적 문장 (피동 언어 감지 하이라이트)
              </p>
              {renderHighlightedOriginal(situationInput)}
              {whyReasonInput && (
                <p className="text-xs text-primary/80 pt-1">
                  💡 연결된 가치/이유: <span className="font-semibold">{selectedValues.join(', ')}</span> ({whyReasonInput})
                </p>
              )}
            </div>

            {/* AI Reframe Suggestion & Editable Input */}
            <div className="relative w-full mt-2 flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                <span className="text-sm font-bold text-primary">주체적 자율 확언 전환 문장</span>
              </div>

              {isGenerating ? (
                <div className="w-full min-h-[140px] bg-primary-fixed/40 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 text-primary">
                  <Sparkles className="w-6 h-6 animate-spin text-primary" />
                  <span className="text-sm font-semibold">Gemini AI가 내면의 자율성을 깨우는 문장으로 전환 중입니다...</span>
                </div>
              ) : (
                <textarea
                  value={reframedText}
                  onChange={(e) => setReframedText(e.target.value)}
                  className="w-full min-h-[140px] bg-primary-fixed border-0 focus:ring-2 focus:ring-primary focus:ring-inset resize-none text-base md:text-lg font-bold text-on-primary-fixed p-5 rounded-2xl transition-shadow leading-relaxed shadow-inner"
                  placeholder="나는 내가 사랑하는 가치를 위해 이 상황을 스스로 선택해서 해냈다."
                />
              )}
            </div>

            <div className="flex justify-between mt-4">
              <button
                onClick={() => setCurrentStep(2)}
                className="text-primary font-medium text-sm py-3 px-6 rounded-full hover:bg-surface-container-low transition-colors flex items-center gap-2 cursor-pointer"
              >
                <ArrowLeft className="w-4.5 h-4.5" />
                <span>이전</span>
              </button>

              <button
                onClick={handleSave}
                disabled={isGenerating}
                className="bg-primary text-on-primary font-bold text-sm py-3.5 px-8 rounded-full hover:bg-primary-container transition-all shadow-md hover:shadow-lg flex items-center gap-2 cursor-pointer transform hover:-translate-y-0.5"
              >
                <CheckCircle className="w-5 h-5 text-tertiary-fixed" />
                <span>주체적 확언 저장하기</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Saved Reframings Log */}
      {savedReframings.length > 0 && (
        <section className="w-full mt-12">
          <div className="flex items-center gap-2 mb-4">
            <HeartHandshake className="w-5 h-5 text-primary" />
            <h3 className="text-xl font-bold text-primary">저장된 주체적 생각 전환 일지</h3>
          </div>

          <div className="flex flex-col gap-4">
            {savedReframings.map((note) => (
              <div
                key={note.id}
                className="bg-surface-container-lowest rounded-2xl p-6 border border-surface-variant/40 shadow-sm space-y-3"
              >
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    {note.category && (
                      <span className="text-[10px] bg-primary/10 text-primary font-bold px-2.5 py-0.5 rounded-full border border-primary/20">
                        {note.category}
                      </span>
                    )}
                    <div className="flex gap-1.5">
                      {note.values.map((v) => (
                        <span
                          key={v}
                          className="text-xs bg-primary-container text-on-primary-container px-2.5 py-0.5 rounded-full font-medium"
                        >
                          {v}
                        </span>
                      ))}
                    </div>
                  </div>
                  <span className="text-xs text-outline">{note.createdAt}</span>
                </div>

                <div className="text-sm text-outline line-through opacity-70">
                  "{note.originalText}"
                </div>

                {note.whyReason && (
                  <p className="text-xs text-on-surface/70">
                    💡 가치 이유: {note.whyReason}
                  </p>
                )}

                <div className="text-base text-primary font-extrabold leading-relaxed bg-primary/5 p-4 rounded-xl border border-primary/10">
                  "{note.reframedText}"
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
