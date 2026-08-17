import React, { useState } from 'react';
import { ReframingNote } from '../types';
import { ArrowRight, ArrowLeft, Sparkles, CheckCircle, Edit2, History, HeartHandshake, AlertCircle, BookOpen, User, GraduationCap, Heart, HelpCircle } from 'lucide-react';

interface ReframingViewProps {
  savedReframings: ReframingNote[];
  onSaveReframing: (note: ReframingNote) => void;
  onOpenABCDEModal?: () => void;
}

export const ReframingView: React.FC<ReframingViewProps> = ({
  savedReframings,
  onSaveReframing,
  onOpenABCDEModal,
}) => {
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);
  const [situationInput, setSituationInput] = useState('');
  const [selectedValues, setSelectedValues] = useState<string[]>([]);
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
    setSituationInput('');
    setSelectedValues([]);
    setWhyReasonInput('');
    setCurrentStep(1);
    setReframedText('');
  };

  const renderHighlightedOriginal = (text: string) => {
    const raw = text || '어제 늦게까지 야근을 하느라 어쩔 수 없이 운동을 가지 못했다.';
    const regex = new RegExp(`(${passiveKeywords.join('|')})`, 'g');
    const parts = raw.split(regex);

    return (
      <p className="text-base leading-relaxed text-ink">
        {parts.map((part, index) =>
          passiveKeywords.includes(part) ? (
            <span
              key={index}
              className="bg-paper-deep text-ink px-1.5 py-0.5 font-semibold border border-outline"
              style={{ borderRadius: '2px' }}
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

  const stepLabels = ['1. 피동 상황', '2. 가치 & Why', '3. 주체적 확언'];

  return (
    <div className="flex-grow flex flex-col items-center justify-start pt-4 pb-20 px-5 md:px-10 max-w-3xl mx-auto w-full font-sans">
      {/* === Preset Examples — 참고용 예시 3선 === */}
      <div className="w-full mb-10 bg-paper-deep border border-outline p-5 space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-2 text-xs font-bold text-ink">
            <BookOpen className="w-4 h-4 text-ink" />
            <span>실제 리프레이밍 작성 예시 3선</span>
          </div>
          {onOpenABCDEModal && (
            <button
              onClick={onOpenABCDEModal}
              className="px-3 py-1 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer bg-paper text-ink border border-outline"
              style={{ borderRadius: '2px' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--color-paper-container)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--color-paper)'; }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>ABCDE 일기 쓰기</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {examplePresets.map((preset) => {
            const Icon = preset.icon;
            return (
              <button
                key={preset.category}
                onClick={() => applyPresetExample(preset)}
                className="text-left p-3.5 bg-paper border border-outline cursor-pointer transition-colors hover:bg-paper-container"
                style={{ borderRadius: '2px' }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Icon className="w-4 h-4 text-ink" />
                  <span className="text-xs font-bold text-ink">{preset.category}</span>
                </div>
                <p className="text-[11px] text-ink-soft line-clamp-2 leading-snug italic">
                  &ldquo;{preset.step1}&rdquo;
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* === Stepper Indicator === */}
      <div className="w-full mb-12 flex justify-between items-start relative px-6 md:px-12">
        <div className="absolute top-[18px] left-12 right-12 h-px bg-outline" />
        {[1, 2, 3].map((num) => {
          const isActive = currentStep === num;
          const isDone = currentStep > num;
          const completed = isActive || isDone;
          return (
            <div key={num} className="flex flex-col items-center gap-2 relative z-10">
              <div
                className={`w-9 h-9 flex items-center justify-center text-sm font-bold transition-all duration-300 border ${
                  completed
                    ? 'bg-ink text-paper border-ink'
                    : 'bg-paper text-ink-soft border-outline'
                }`}
                style={{ borderRadius: '50%' }}
              >
                {num}
              </div>
              <span
                className={`text-[10px] tracking-widest uppercase font-bold ${
                  completed ? 'text-ink' : 'text-ink-soft'
                }`}
              >
                {stepLabels[num - 1]}
              </span>
            </div>
          );
        })}
      </div>

      {/* === STEP 1: 피동적 상황 기록 === */}
      {currentStep === 1 && (
        <section className="w-full">
          <div className="bg-paper border border-outline p-8 md:p-10 flex flex-col gap-6" style={{ borderRadius: '2px' }}>
            <div>
              <h2 className="text-2xl font-bold text-ink mb-2 font-serif">Step 1. 피동적 상황 기록</h2>
              <p className="text-sm text-ink-soft leading-relaxed">
                오늘 하루 &ldquo;어쩔 수 없이 해야만 해서&rdquo; 답답하거나 화가 났던 일과 감정을 있는 그대로 적어보세요.
              </p>
            </div>

            <div className="relative w-full">
              <textarea
                value={situationInput}
                onChange={(e) => setSituationInput(e.target.value)}
                className="w-full min-h-[160px] bg-transparent border-0 border-b-2 border-outline focus:border-ink focus:outline-none resize-none text-base md:text-lg text-ink p-4 leading-relaxed placeholder:text-ink-soft/60 font-serif"
                placeholder="예: 상사 눈치 보며 어쩔 수 없이 오늘도 야근하고 지옥철에 시달린다."
              />
              <div className="absolute bottom-4 right-4 text-ink-soft">
                <Edit2 className="w-5 h-5" />
              </div>
            </div>

            {hasPassiveKeyword && (
              <div className="p-4 border-l-2 border-ink bg-paper-deep flex items-start gap-3" style={{ borderRadius: '2px' }}>
                <AlertCircle className="w-5 h-5 text-ink shrink-0 mt-0.5" />
                <div className="text-xs text-ink leading-relaxed">
                  <span className="font-bold">피동 언어가 감지되었습니다. </span>
                  &lsquo;어쩔 수 없이&rsquo;, &lsquo;남 때문에&rsquo; 같은 표현은 무기력감을 줍니다. 다음 단계에서 이를 주체적 프레임으로 전환해보세요.
                </div>
              </div>
            )}

            <div className="flex justify-between items-center mt-2">
              <p className="text-xs text-ink-soft italic">
                Tip: 있는 그대로 솔직하게 마음을 털어놓아도 좋습니다.
              </p>
              <button
                disabled={!situationInput.trim()}
                onClick={() => setCurrentStep(2)}
                className="px-6 py-3 text-sm font-semibold flex items-center gap-2 transition-colors cursor-pointer disabled:opacity-30 bg-ink text-paper border border-ink"
                style={{ borderRadius: '2px' }}
                onMouseEnter={(e) => { if (!e.currentTarget.disabled) (e.currentTarget as HTMLButtonElement).style.background = 'var(--color-on-paper-container)'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--color-ink)'; }}
              >
                <span>다음: 가치 연결</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* === STEP 2: 가치 & Why 연결 === */}
      {currentStep === 2 && (
        <section className="w-full">
          <div className="bg-paper border border-outline p-8 md:p-10 flex flex-col gap-6" style={{ borderRadius: '2px' }}>
            <div>
              <span className="inline-block py-0.5 px-2.5 text-[10px] font-bold tracking-widest uppercase bg-paper-deep text-ink border border-outline mb-2">
                Value-Anchored Reframing
              </span>
              <h2 className="text-2xl font-bold text-ink mb-2 font-serif">Step 2. 핵심 가치 & Why 연결</h2>
              <p className="text-sm font-medium text-ink leading-relaxed">
                &ldquo;이 힘든 상황 속에서도 당신이 진짜 지켜내고 싶었던 핵심 가치는 무엇인가요?&rdquo;
              </p>
              <p className="text-xs text-ink-soft mt-2 leading-relaxed">
                내가 수동적으로 당하고 있었던 게 아니라, 이 소중한 가치를 지키기 위해 내가 견뎌내고 있음을 명확히 정의합니다.
              </p>
            </div>

            <div className="space-y-3">
              <label className="block text-xs font-bold text-ink tracking-wide">1) 연결할 핵심 가치 선택</label>
              <div className="flex flex-wrap gap-2">
                {defaultValues.map((val) => {
                  const isSelected = selectedValues.includes(val);
                  return (
                    <button
                      key={val}
                      onClick={() => toggleValue(val)}
                      className={`py-1.5 px-4 text-xs font-semibold transition-all cursor-pointer border ${
                        isSelected
                          ? 'bg-ink text-paper border-ink'
                          : 'bg-paper text-ink border-outline hover:bg-paper-deep'
                      }`}
                      style={{ borderRadius: '999px' }}
                    >
                      {val}
                    </button>
                  );
                })}
              </div>

              <input
                type="text"
                value={customValue}
                onChange={(e) => setCustomValue(e.target.value)}
                onKeyDown={handleAddCustomValue}
                placeholder="또는 직접 가치를 입력하고 엔터를 누르세요…"
                className="w-full bg-transparent border-0 border-b border-outline focus:border-ink focus:outline-none text-sm text-ink p-3 placeholder:text-ink-soft/60"
              />
            </div>

            <div className="space-y-2 pt-2 border-t border-outline-variant">
              <label className="block text-xs font-bold text-ink flex items-center gap-1.5 tracking-wide">
                <HelpCircle className="w-4 h-4" />
                2) 내가 이 가치를 소중히 여기는 진짜 이유 (Why)
              </label>
              <textarea
                rows={3}
                value={whyReasonInput}
                onChange={(e) => setWhyReasonInput(e.target.value)}
                placeholder="예: 내가 사랑하는 가족의 안정을 지키고 내 삶을 스스로 책임지기 위해"
                className="w-full bg-transparent border border-outline focus:border-ink focus:outline-none text-sm text-ink p-4 leading-relaxed placeholder:text-ink-soft/60"
                style={{ borderRadius: '2px' }}
              />
            </div>

            <div className="flex justify-between mt-4">
              <button
                onClick={() => setCurrentStep(1)}
                className="py-3 px-5 text-sm font-medium flex items-center gap-2 transition-colors cursor-pointer bg-transparent text-ink-soft border border-transparent hover:bg-paper-deep"
                style={{ borderRadius: '999px' }}
              >
                <ArrowLeft className="w-4 h-4" />
                <span>이전</span>
              </button>

              <button
                onClick={handleGoToStep3}
                className="px-6 py-3 text-sm font-semibold flex items-center gap-2 transition-colors cursor-pointer bg-ink text-paper border border-ink"
                style={{ borderRadius: '999px' }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--color-on-paper-container)'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--color-ink)'; }}
              >
                <span>다음: 확언 생성</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* === STEP 3: 주체적 확언 === */}
      {currentStep === 3 && (
        <section className="w-full">
          <div className="bg-paper border border-outline p-8 md:p-10 flex flex-col gap-6" style={{ borderRadius: '2px' }}>
            <div>
              <h2 className="text-2xl font-bold text-ink mb-2 font-serif">Step 3. 주체적 확언 전환</h2>
              <p className="text-sm text-ink-soft leading-relaxed">
                수동적 프레임을 &ldquo;나는 [소중한 가치/이유]를 위해, [현재 상황]을 스스로 선택했다&rdquo;의 확언으로 만듭니다.
              </p>
            </div>

            {/* 이전 피동 문장 — 피동어 강조 (종이 라인 highlight) */}
            <div className="p-5 border border-outline bg-paper-deep space-y-3 relative" style={{ borderRadius: '2px' }}>
              <span className="absolute top-4 right-4 text-ink-soft">
                <History className="w-5 h-5" />
              </span>
              <p className="text-[10px] tracking-widest uppercase font-bold text-ink-soft">
                이전 피동 문장 (감지된 피동어 강조)
              </p>
              {renderHighlightedOriginal(situationInput)}
              {whyReasonInput && (
                <p className="text-xs text-ink-soft pt-1 leading-relaxed">
                  연결된 가치/이유 — <span className="text-ink font-semibold">{selectedValues.join(', ')}</span> ({whyReasonInput})
                </p>
              )}
            </div>

            {/* AI 생성 영역 — 페이지 무게중심 */}
            <div className="mt-2 flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-ink" />
                <span className="text-sm font-bold text-ink tracking-wide">주체적 자율 확언</span>
              </div>

              {isGenerating ? (
                <div className="w-full min-h-[140px] bg-paper border-2 border-outline p-6 flex flex-col items-center justify-center gap-3 text-ink" style={{ borderRadius: '2px' }}>
                  <Sparkles className="w-6 h-6 animate-spin text-ink" />
                  <span className="text-sm font-semibold">내면의 자율성을 깨우는 문장으로 전환 중…</span>
                </div>
              ) : (
                <textarea
                  value={reframedText}
                  onChange={(e) => setReframedText(e.target.value)}
                  className="w-full min-h-[140px] bg-paper border-2 border-ink focus:outline-none resize-none text-lg md:text-xl font-bold text-ink p-5 leading-relaxed font-serif italic placeholder:text-ink-soft/60"
                  style={{ borderRadius: '2px' }}
                  placeholder="나는 내가 사랑하는 가치를 위해 이 상황을 스스로 선택해서 해냈다."
                />
              )}
            </div>

            <div className="flex justify-between mt-4">
              <button
                onClick={() => setCurrentStep(2)}
                className="py-3 px-5 text-sm font-medium flex items-center gap-2 transition-colors cursor-pointer bg-transparent text-ink-soft border border-transparent hover:bg-paper-deep"
                style={{ borderRadius: '999px' }}
              >
                <ArrowLeft className="w-4 h-4" />
                <span>이전</span>
              </button>

              <button
                onClick={handleSave}
                disabled={isGenerating}
                className="px-8 py-3.5 text-sm font-bold flex items-center gap-2 transition-all cursor-pointer disabled:opacity-30 bg-ink text-paper border border-ink"
                style={{ borderRadius: '999px' }}
                onMouseEnter={(e) => { if (!e.currentTarget.disabled) (e.currentTarget as HTMLButtonElement).style.background = 'var(--color-on-paper-container)'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--color-ink)'; }}
              >
                <CheckCircle className="w-5 h-5" />
                <span>주체적 확언 저장</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* === Saved Reframings Log === */}
      {savedReframings.length > 0 && (
        <section className="w-full mt-14">
          <div className="flex items-center gap-2 mb-5">
            <HeartHandshake className="w-5 h-5 text-ink" />
            <h3 className="text-xl font-bold text-ink font-serif">저장된 주체적 생각 전환 일지</h3>
          </div>

          <div className="flex flex-col gap-4">
            {savedReframings.map((note) => (
              <div
                key={note.id}
                className="bg-paper border border-outline p-6 space-y-3"
                style={{ borderRadius: '2px' }}
              >
                <div className="flex justify-between items-center flex-wrap gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    {note.category && (
                      <span className="text-[10px] tracking-widest uppercase font-bold px-2.5 py-0.5 bg-paper-deep text-ink border border-outline">
                        {note.category}
                      </span>
                    )}
                    <div className="flex gap-1.5 flex-wrap">
                      {note.values.map((v) => (
                        <span
                          key={v}
                          className="text-xs px-2.5 py-0.5 font-medium text-ink-soft border border-outline"
                          style={{ borderRadius: '999px' }}
                        >
                          {v}
                        </span>
                      ))}
                    </div>
                  </div>
                  <span className="text-xs text-ink-soft italic">{note.createdAt}</span>
                </div>

                <div className="text-sm text-ink-soft line-through opacity-70 italic">
                  &ldquo;{note.originalText}&rdquo;
                </div>

                {note.whyReason && (
                  <p className="text-xs text-ink-soft leading-relaxed">
                    <span className="font-bold text-ink">가치 이유</span> — {note.whyReason}
                  </p>
                )}

                {/* 확언 — 일지 안의 강조 (이탤릭 세리프 + 잉크 좌측 라인) */}
                <div className="text-base md:text-lg font-bold leading-relaxed text-ink font-serif italic p-4 border-l-2 border-ink bg-paper-deep">
                  &ldquo;{note.reframedText}&rdquo;
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
