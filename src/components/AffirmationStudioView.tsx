import React, { useState } from 'react';
import { AffirmationCategory, AffirmationStory } from '../types';
import { Sparkles, ArrowRight, ArrowLeft, Lock, Scale, Eye, ShieldCheck, Heart, Briefcase, Activity, Smile } from 'lucide-react';

interface AffirmationStudioViewProps {
  onSaveStory: (story: AffirmationStory) => void;
  onOpenClinic: () => void;
}

export const AffirmationStudioView: React.FC<AffirmationStudioViewProps> = ({
  onSaveStory,
  onOpenClinic,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<AffirmationCategory>('자아실현');
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [isFocusMode, setIsFocusMode] = useState<boolean>(false);
  const [isSoundOn, setIsSoundOn] = useState<boolean>(false);

  // Form Inputs
  const [step1Value, setStep1Value] = useState<string>('');
  const [step2Reason, setStep2Reason] = useState<string>('');
  const [step3Action, setStep3Action] = useState<string>('');
  const [sealedPeriod, setSealedPeriod] = useState<'6개월' | '1년'>('1년');
  const [isSealedCompleted, setIsSealedCompleted] = useState<boolean>(false);

  const categoriesConfig: {
    name: AffirmationCategory;
    icon: any;
    desc: string;
    exampleStep1: string;
  }[] = [
    {
      name: '자아실현',
      icon: ShieldCheck,
      desc: '내가 정의하는 성공적인 삶, 꿈, 달성하고자 하는 비전',
      exampleStep1: '타인의 시선에 흔들리지 않는 내 내면의 독립과 자립',
    },
    {
      name: '가족',
      icon: Heart,
      desc: '가족 관계에서 지향하는 소통, 사랑, 무조건적 신뢰',
      exampleStep1: '서로의 선택을 존중하고 따뜻하게 들어주는 경청의 소통',
    },
    {
      name: '직업/일',
      icon: Briefcase,
      desc: '커리어, 직장 생활, 일에서의 지향점 및 성장',
      exampleStep1: '전문성 기반의 문제 해결 능력과 주도적 기여',
    },
    {
      name: '건강',
      icon: Activity,
      desc: '몸과 마음의 건강 상태 및 삶의 맑은 에너지 기준',
      exampleStep1: '충분한 수면과 내 몸의 감각을 알아차리는 맑은 이완',
    },
    {
      name: '행복',
      icon: Smile,
      desc: '궁극적인 삶의 만족과 온전한 행복의 근원적 기준',
      exampleStep1: '현재 순간의 현존과 일상의 작은 평온을 알아차림',
    },
  ];

  const currentCategoryConfig = categoriesConfig.find((c) => c.name === selectedCategory)!;

  const handleFinishStory = () => {
    if (!step1Value.trim() || !step2Reason.trim() || !step3Action.trim()) return;

    const today = new Date();
    const monthsToAdd = sealedPeriod === '6개월' ? 6 : 12;
    const sealedDate = new Date(today.setMonth(today.getMonth() + monthsToAdd));

    const newStory: AffirmationStory = {
      id: `story-${Date.now()}`,
      category: selectedCategory,
      step1Value: step1Value.trim(),
      step2Reason: step2Reason.trim(),
      step3Action: step3Action.trim(),
      createdAt: new Date().toLocaleDateString('ko-KR'),
      isSealed: true,
      sealedPeriod,
      sealedUntil: sealedDate.toLocaleDateString('ko-KR'),
    };

    onSaveStory(newStory);
    setIsSealedCompleted(true);

    setTimeout(() => {
      setIsSealedCompleted(false);
      setStep(1);
      setStep1Value('');
      setStep2Reason('');
      setStep3Action('');
    }, 2500);
  };

  // Focus Mode: 종이 결 안의 짙은 잉크 도배 (다크모스 잔재 없음)
  return (
    <div
      className={`flex-grow flex flex-col items-center justify-start pt-4 pb-20 px-5 md:px-10 max-w-4xl mx-auto w-full transition-colors duration-500 ${
        isFocusMode ? 'bg-ink min-h-screen inset-0 z-50 fixed overflow-y-auto pt-8 text-paper' : ''
      }`}
    >
      {/* Top Bar — Studio Title & Utility Actions */}
      <div className="w-full mb-6 flex flex-wrap items-center justify-between gap-3 bg-paper-deep border border-outline p-4">
        <div className="flex items-center gap-3">
          <Sparkles className="w-5 h-5 text-ink" />
          <h2 className="text-base font-bold text-ink font-serif">
            01. 셀프 어퍼메이션 스튜디오
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenClinic}
            className="px-3.5 py-1.5 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer bg-paper text-ink border border-outline"
            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--color-paper-container)'; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--color-paper)'; }}
          >
            <Scale className="w-3.5 h-3.5" />
            <span>가치 충돌 클리닉</span>
          </button>

          <button
            onClick={() => setIsFocusMode(!isFocusMode)}
            className={`px-3.5 py-1.5 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              isFocusMode
                ? 'bg-paper text-ink border border-ink'
                : 'bg-paper text-ink-soft border border-outline'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{isFocusMode ? '몰입 모드 해제' : '라이팅 몰입 모드'}</span>
          </button>
        </div>
      </div>

      {/* Focus Mode Warm Notice */}
      <div className={`w-full mb-8 text-center text-sm font-medium italic ${isFocusMode ? 'text-paper' : 'text-ink-soft'}`}>
        &ldquo;잘 쓰려고 노력하거나 남에게 잘 보이려 하지 마세요. 오직 자기 자신에게 진심으로 솔직하게 작성하세요.&rdquo;
      </div>

      {/* Category Selection — 5 cards */}
      <div className="w-full mb-8 grid grid-cols-2 sm:grid-cols-5 gap-3">
        {categoriesConfig.map((cat) => {
          const Icon = cat.icon;
          const isSelected = selectedCategory === cat.name;
          return (
            <button
              key={cat.name}
              onClick={() => {
                setSelectedCategory(cat.name);
                setStep(1);
              }}
              className={`p-4 border text-left transition-all flex flex-col justify-between cursor-pointer ${
                isSelected
                  ? 'bg-ink text-paper border-ink'
                  : 'bg-paper border-outline text-ink'
              }`}
              style={{ borderRadius: '2px' }}
            >
              <div className="flex items-center justify-between mb-3">
                <Icon className="w-5 h-5" />
                {isSelected && <span className="text-[10px] tracking-widest uppercase font-bold">선택됨</span>}
              </div>
              <div>
                <h4 className="text-xs font-bold">{cat.name}</h4>
                <p className={`text-[10px] leading-snug mt-1 ${isSelected ? 'opacity-80' : 'text-ink-soft'}`}>
                  {cat.desc}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Sealed Completion View — 유일한 잉크 도배 화면 */}
      {isSealedCompleted ? (
        <div className="w-full bg-ink text-paper p-10 text-center space-y-4 border border-ink" style={{ borderRadius: '2px' }}>
          <div className="w-16 h-16 mx-auto flex items-center justify-center bg-paper text-ink border border-paper">
            <Lock className="w-8 h-8" />
          </div>
          <h3 className="text-2xl font-bold font-serif">[{selectedCategory}] 서사가 타임캡슐로 봉인되었습니다</h3>
          <p className="text-sm opacity-80 max-w-md mx-auto leading-relaxed">
            {sealedPeriod} 후 성장 타임라인에서 &lsquo;과거의 나 vs 미래의 나&rsquo;의 변화 스토리를 확인하실 수 있습니다.
          </p>
        </div>
      ) : (
        /* Guided 3-Step Writing Form */
        <div className="w-full bg-paper border border-outline p-6 md:p-8 space-y-6" style={{ borderRadius: '2px' }}>
          {/* Header Row */}
          <div className="border-b border-outline-variant pb-5 flex items-start justify-between gap-3">
            <div>
              <span className="inline-block py-1 px-3 text-[10px] font-bold tracking-widest uppercase bg-paper-deep text-ink border border-outline">
                선택 영역 — {selectedCategory}
              </span>
              <p className="text-xs text-ink-soft mt-2 leading-relaxed">{currentCategoryConfig.desc}</p>
            </div>
            <div className="flex gap-1.5 text-[10px] font-bold tracking-widest uppercase text-ink-soft shrink-0 pt-1">
              <span className={step === 1 ? 'text-ink underline underline-offset-4' : 'opacity-40'}>Step 1</span>
              <span className="opacity-40">·</span>
              <span className={step === 2 ? 'text-ink underline underline-offset-4' : 'opacity-40'}>Step 2</span>
              <span className="opacity-40">·</span>
              <span className={step === 3 ? 'text-ink underline underline-offset-4' : 'opacity-40'}>Step 3</span>
            </div>
          </div>

          {/* STEP 1 */}
          {step === 1 && (
            <div className="space-y-5">
              <div>
                <h3 className="text-lg font-bold text-ink font-serif mb-1.5">
                  Step 1. 가치 정의
                </h3>
                <p className="text-xs text-ink-soft">
                  [{selectedCategory}] 영역에서 나에게 가장 중요한 가치는 무엇인가요?
                </p>
              </div>

              <textarea
                rows={4}
                value={step1Value}
                onChange={(e) => setStep1Value(e.target.value)}
                placeholder={`예: ${currentCategoryConfig.exampleStep1}`}
                className="w-full p-4 border-b-2 border-outline bg-transparent text-base text-ink placeholder:text-ink-soft focus:outline-none focus:border-ink leading-relaxed resize-none"
              />

              <div className="flex justify-end pt-2">
                <button
                  disabled={!step1Value.trim()}
                  onClick={() => setStep(2)}
                  className="px-6 py-3 text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer disabled:opacity-30 bg-paper text-ink border border-outline"
                  style={{ borderRadius: '2px' }}
                  onMouseEnter={(e) => { if (!e.currentTarget.disabled) (e.currentTarget as HTMLButtonElement).style.background = 'var(--color-paper-deep)'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--color-paper)'; }}
                >
                  <span>다음: 가치 이유</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div className="space-y-5">
              <div>
                <h3 className="text-lg font-bold text-ink font-serif mb-1.5">
                  Step 2. 가치 이유
                </h3>
                <p className="text-xs text-ink-soft leading-relaxed">
                  왜 그 가치가 나에게 그토록 중요한지 <strong className="text-ink">자기 자신에게 진심으로 이유를 설명</strong>해 보세요.
                </p>
              </div>

              <div className="p-3 border-l-2 border-ink text-xs text-ink-soft bg-paper-deep" style={{ borderRadius: '2px' }}>
                <span className="text-ink font-bold mr-1">정해진 정의:</span>
                &ldquo;{step1Value}&rdquo;
              </div>

              <textarea
                rows={4}
                value={step2Reason}
                onChange={(e) => setStep2Reason(e.target.value)}
                placeholder="예: 외부 평가나 보상은 가변적이지만, 내가 스스로 정의한 성장은 내 존재 자체에 지속적인 의미와 평온을 주기 때문이다."
                className="w-full p-4 border-b-2 border-outline bg-transparent text-base text-ink placeholder:text-ink-soft focus:outline-none focus:border-ink leading-relaxed resize-none"
              />

              <div className="flex justify-between pt-2">
                <button
                  onClick={() => setStep(1)}
                  className="px-4 py-2.5 text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer bg-transparent text-ink-soft border border-transparent"
                  onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--color-paper-deep)'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; }}
                >
                  <ArrowLeft className="w-4 h-4" /> 이전
                </button>

                <button
                  disabled={!step2Reason.trim()}
                  onClick={() => setStep(3)}
                  className="px-6 py-3 text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer disabled:opacity-30 bg-paper text-ink border border-outline"
                  style={{ borderRadius: '2px' }}
                  onMouseEnter={(e) => { if (!e.currentTarget.disabled) (e.currentTarget as HTMLButtonElement).style.background = 'var(--color-paper-deep)'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--color-paper)'; }}
                >
                  <span>다음: 실현 행동</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-ink font-serif mb-1.5">
                  Step 3. 실현 및 행동 계획
                </h3>
                <p className="text-xs text-ink-soft">
                  이 가치를 위해 과거에 한 노력, 현재 하는 노력, 그리고 앞으로 지속할 행동은 무엇인가요?
                </p>
              </div>

              <div className="p-4 border-l-2 border-ink text-xs text-ink-soft bg-paper-deep space-y-1.5" style={{ borderRadius: '2px' }}>
                <div><span className="text-ink font-bold">가치:</span> {step1Value}</div>
                <div><span className="text-ink font-bold">이유:</span> {step2Reason}</div>
              </div>

              <textarea
                rows={4}
                value={step3Action}
                onChange={(e) => setStep3Action(e.target.value)}
                placeholder="예: 매주 주말 1시간 동안 타인의 성과와 나를 비교하지 않고, 오직 내 지난달과 현재의 성장을 기록하는 훈련을 지속한다."
                className="w-full p-4 border-b-2 border-outline bg-transparent text-base text-ink placeholder:text-ink-soft focus:outline-none focus:border-ink leading-relaxed resize-none"
              />

              {/* Period Select */}
              <div className="pt-2 space-y-3">
                <label className="block text-xs font-bold text-ink tracking-wide">
                  봉인 주기 — 타임캡슐
                </label>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setSealedPeriod('6개월')}
                    className={`flex-1 py-3 text-xs font-semibold transition-all cursor-pointer ${
                      sealedPeriod === '6개월'
                        ? 'bg-ink text-paper border border-ink'
                        : 'bg-paper text-ink border border-outline'
                    }`}
                    style={{ borderRadius: '2px' }}
                  >
                    6개월 후 오픈
                  </button>
                  <button
                    type="button"
                    onClick={() => setSealedPeriod('1년')}
                    className={`flex-1 py-3 text-xs font-semibold transition-all cursor-pointer ${
                      sealedPeriod === '1년'
                        ? 'bg-ink text-paper border border-ink'
                        : 'bg-paper text-ink border border-outline'
                    }`}
                    style={{ borderRadius: '2px' }}
                  >
                    1년 후 오픈
                  </button>
                </div>
              </div>

              <div className="flex justify-between pt-3 border-t border-outline-variant">
                <button
                  onClick={() => setStep(2)}
                  className="px-4 py-2.5 text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer bg-transparent text-ink-soft border border-transparent"
                  onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--color-paper-deep)'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; }}
                >
                  <ArrowLeft className="w-4 h-4" /> 이전
                </button>

                <button
                  disabled={!step3Action.trim()}
                  onClick={handleFinishStory}
                  className="px-7 py-3.5 text-sm font-bold flex items-center gap-2 transition-all cursor-pointer disabled:opacity-30 bg-ink text-paper border border-ink"
                  style={{ borderRadius: '2px' }}
                  onMouseEnter={(e) => { if (!e.currentTarget.disabled) (e.currentTarget as HTMLButtonElement).style.background = 'var(--color-on-paper-container)'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--color-ink)'; }}
                >
                  <Lock className="w-4 h-4" />
                  <span>스토어리 완료 및 타임캡슐 봉인</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
