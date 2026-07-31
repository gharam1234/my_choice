import React, { useState } from 'react';
import { AffirmationCategory, AffirmationStory } from '../types';
import { Sparkles, ArrowRight, ArrowLeft, Lock, CheckCircle2, Scale, Eye, Volume2, ShieldCheck, Heart, Briefcase, Activity, Smile } from 'lucide-react';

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
      // Reset form
      setIsSealedCompleted(false);
      setStep(1);
      setStep1Value('');
      setStep2Reason('');
      setStep3Action('');
    }, 2500);
  };

  return (
    <div
      className={`flex-grow flex flex-col items-center justify-start pt-4 pb-20 px-5 md:px-10 max-w-4xl mx-auto w-full transition-colors duration-500 ${
        isFocusMode ? 'bg-slate-950 text-slate-100 min-h-screen inset-0 z-50 fixed overflow-y-auto pt-8' : ''
      }`}
    >
      {/* Top Bar for Focus Mode & Value Conflict Trigger */}
      <div className="w-full mb-6 flex flex-wrap items-center justify-between gap-3 bg-emerald-900/10 border border-emerald-800/20 p-4 rounded-3xl">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-emerald-700" />
          <h2 className="text-base font-bold text-emerald-900 dark:text-emerald-300">
            01. 셀프 어퍼메이션 훈련 스튜디오 (Affirmation Studio)
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenClinic}
            className="px-3.5 py-1.5 rounded-xl bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30 text-xs font-bold flex items-center gap-1.5 hover:bg-amber-500/25 transition-all cursor-pointer"
          >
            <Scale className="w-3.5 h-3.5" />
            <span>가치 충돌 클리닉</span>
          </button>

          <button
            onClick={() => setIsFocusMode(!isFocusMode)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              isFocusMode
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-emerald-700/10 text-emerald-800 border border-emerald-700/20 hover:bg-emerald-700/20'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{isFocusMode ? '몰입 모드 해제' : '라이팅 몰입 모드'}</span>
          </button>
        </div>
      </div>

      {/* Focus Mode Warm Notice */}
      <div className="w-full mb-6 text-center text-xs text-emerald-800/80 dark:text-emerald-300/80 font-medium">
        "잘 쓰려고 노력하거나 남에게 잘 보이려 하지 마세요. 오직 자기 자신에게 진심으로 솔직하게 작성하세요."
      </div>

      {/* 5 Major Category Cards Selection Carousel */}
      <div className="w-full mb-8 grid grid-cols-2 sm:grid-cols-5 gap-2.5">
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
              className={`p-3.5 rounded-2xl border text-left transition-all flex flex-col justify-between cursor-pointer ${
                isSelected
                  ? 'bg-emerald-800 text-white border-emerald-800 shadow-md scale-[1.03]'
                  : 'bg-surface border-outline/20 text-on-surface/80 hover:border-emerald-700/40 hover:bg-emerald-500/5'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <Icon className={`w-5 h-5 ${isSelected ? 'text-white' : 'text-emerald-700'}`} />
                {isSelected && <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>}
              </div>
              <div>
                <h4 className="text-xs font-bold">{cat.name}</h4>
                <p className={`text-[10px] line-clamp-1 mt-0.5 ${isSelected ? 'opacity-90' : 'text-on-surface/50'}`}>
                  {cat.desc}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Sealed Completion Success View */}
      {isSealedCompleted ? (
        <div className="w-full bg-emerald-950 text-white rounded-3xl p-10 text-center space-y-4 animate-fade-in shadow-2xl border border-emerald-700">
          <div className="w-16 h-16 rounded-full bg-emerald-700/40 text-emerald-300 mx-auto flex items-center justify-center border-2 border-emerald-400">
            <Lock className="w-8 h-8 animate-bounce" />
          </div>
          <h3 className="text-2xl font-extrabold text-emerald-200">[{selectedCategory}] 서사가 타임캡슐로 봉인되었습니다!</h3>
          <p className="text-sm text-emerald-300/80 max-w-md mx-auto leading-relaxed">
            {sealedPeriod} 후 성장 타임라인에서 '과거의 나 vs 미래의 나'의 변화 스토리를 확인하실 수 있습니다. 뇌가 이 긍정 확언을 완전히 내면화하기 시작합니다.
          </p>
        </div>
      ) : (
        /* Guided 3-Step Writing Form */
        <div className="w-full bg-surface border border-outline/30 rounded-3xl p-6 md:p-8 shadow-lg space-y-6">
          {/* Category Subtitle */}
          <div className="border-b border-outline/10 pb-4 flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                선택 영역: {selectedCategory}
              </span>
              <p className="text-xs text-on-surface/70 mt-1.5 font-medium">{currentCategoryConfig.desc}</p>
            </div>
            <div className="flex gap-1.5 text-xs font-bold text-emerald-700">
              <span className={step === 1 ? 'underline text-emerald-900 font-extrabold' : 'opacity-40'}>Step 1</span> ·
              <span className={step === 2 ? 'underline text-emerald-900 font-extrabold' : 'opacity-40'}>Step 2</span> ·
              <span className={step === 3 ? 'underline text-emerald-900 font-extrabold' : 'opacity-40'}>Step 3</span>
            </div>
          </div>

          {/* STEP 1: Define Value */}
          {step === 1 && (
            <div className="space-y-4 animate-fade-in">
              <div>
                <h3 className="text-lg font-bold text-on-surface mb-1">
                  Step 1. 가치 정의 (Define Value)
                </h3>
                <p className="text-xs text-on-surface/70">
                  [{selectedCategory}] 영역에서 나에게 가장 중요한 가치는 무엇인가요?
                </p>
              </div>

              <textarea
                rows={4}
                value={step1Value}
                onChange={(e) => setStep1Value(e.target.value)}
                placeholder={`예: ${currentCategoryConfig.exampleStep1}`}
                className="w-full p-4 rounded-2xl border border-outline/30 bg-surface text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-emerald-600/40 leading-relaxed"
              />

              <div className="flex justify-end">
                <button
                  disabled={!step1Value.trim()}
                  onClick={() => setStep(2)}
                  className="px-6 py-3 rounded-xl bg-emerald-700 text-white text-xs font-bold hover:bg-emerald-800 transition-all flex items-center gap-1.5 shadow-md disabled:opacity-40 cursor-pointer"
                >
                  <span>다음: 가치 이유 설명</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Reason for Value */}
          {step === 2 && (
            <div className="space-y-4 animate-fade-in">
              <div>
                <h3 className="text-lg font-bold text-on-surface mb-1">
                  Step 2. 가치 이유 (Reasoning & Coherence)
                </h3>
                <p className="text-xs text-on-surface/70">
                  왜 그 가치가 나에게 그토록 중요한지 **자기 자신에게 진심으로 이유를 설명**해 보세요. (서사의 정합성 구축)
                </p>
              </div>

              <div className="bg-emerald-500/5 p-3 rounded-xl border border-emerald-500/20 text-xs text-emerald-900">
                💡 <strong>정해진 정의:</strong> "{step1Value}"
              </div>

              <textarea
                rows={4}
                value={step2Reason}
                onChange={(e) => setStep2Reason(e.target.value)}
                placeholder="예: 외부 평가나 보상은 가변적이지만, 내가 스스로 정의한 성장은 내 존재 자체에 지속적인 의미와 평온을 주기 때문이다."
                className="w-full p-4 rounded-2xl border border-outline/30 bg-surface text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-emerald-600/40 leading-relaxed"
              />

              <div className="flex justify-between">
                <button
                  onClick={() => setStep(1)}
                  className="px-4 py-2.5 rounded-xl border border-outline/30 text-xs font-medium hover:bg-outline/10 flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" /> 이전
                </button>

                <button
                  disabled={!step2Reason.trim()}
                  onClick={() => setStep(3)}
                  className="px-6 py-3 rounded-xl bg-emerald-700 text-white text-xs font-bold hover:bg-emerald-800 transition-all flex items-center gap-1.5 shadow-md disabled:opacity-40 cursor-pointer"
                >
                  <span>다음: 실현 행동 계획</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Action Plan & Time-Capsule Seal */}
          {step === 3 && (
            <div className="space-y-5 animate-fade-in">
              <div>
                <h3 className="text-lg font-bold text-on-surface mb-1">
                  Step 3. 실현 및 행동 계획 (Action Plan & Consistency)
                </h3>
                <p className="text-xs text-on-surface/70">
                  이 가치를 위해 과거에 한 노력, 현재 하는 노력, 그리고 앞으로 지속할 행동은 무엇인가요?
                </p>
              </div>

              <div className="bg-emerald-500/5 p-3 rounded-xl border border-emerald-500/20 text-xs text-emerald-900 space-y-1">
                <div>🎯 <strong>가치:</strong> {step1Value}</div>
                <div>💡 <strong>이유:</strong> {step2Reason}</div>
              </div>

              <textarea
                rows={4}
                value={step3Action}
                onChange={(e) => setStep3Action(e.target.value)}
                placeholder="예: 매주 주말 1시간 동안 타인의 성과와 나를 비교하지 않고, 오직 내 지난달과 현재의 성장을 기록하는 훈련을 지속한다."
                className="w-full p-4 rounded-2xl border border-outline/30 bg-surface text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-emerald-600/40 leading-relaxed"
              />

              {/* Time Capsule Period Select */}
              <div className="pt-2 space-y-2">
                <label className="block text-xs font-bold text-emerald-800">
                  봉인 주기 설정 (Time Capsule)
                </label>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setSealedPeriod('6개월')}
                    className={`flex-1 py-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                      sealedPeriod === '6개월'
                        ? 'bg-emerald-700 text-white border-emerald-700 shadow-sm'
                        : 'bg-surface border-outline/30 text-on-surface/70'
                    }`}
                  >
                    6개월 후 타임캡슐 오픈
                  </button>
                  <button
                    type="button"
                    onClick={() => setSealedPeriod('1년')}
                    className={`flex-1 py-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                      sealedPeriod === '1년'
                        ? 'bg-emerald-700 text-white border-emerald-700 shadow-sm'
                        : 'bg-surface border-outline/30 text-on-surface/70'
                    }`}
                  >
                    1년 후 타임캡슐 오픈
                  </button>
                </div>
              </div>

              <div className="flex justify-between pt-2">
                <button
                  onClick={() => setStep(2)}
                  className="px-4 py-2.5 rounded-xl border border-outline/30 text-xs font-medium hover:bg-outline/10 flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" /> 이전
                </button>

                <button
                  disabled={!step3Action.trim()}
                  onClick={handleFinishStory}
                  className="px-7 py-3.5 rounded-2xl bg-emerald-700 text-white text-xs font-bold hover:bg-emerald-800 transition-all flex items-center gap-2 shadow-lg disabled:opacity-40 cursor-pointer scale-[1.02]"
                >
                  <Lock className="w-4 h-4 text-emerald-300" />
                  <span>스토리 완료 및 타임캡슐 봉인하기</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
