import React, { useState } from 'react';
import { X, Zap, ShieldCheck, Footprints, Activity, Plus, CheckCircle2, ArrowRight } from 'lucide-react';
import { SomaticActionRoutine } from '../types';

interface SomaticActionModalProps {
  isOpen: boolean;
  onClose: () => void;
  routines: SomaticActionRoutine[];
  onAddRoutine: (newRoutine: SomaticActionRoutine) => void;
}

export const SomaticActionModal: React.FC<SomaticActionModalProps> = ({
  isOpen,
  onClose,
  routines,
  onAddRoutine,
}) => {
  const [triggerEmotion, setTriggerEmotion] = useState('');
  const [somaticAnchor, setSomaticAnchor] = useState('');
  const [valueAction, setValueAction] = useState('');
  const [coreValue, setCoreValue] = useState('');
  const [activePresetIndex, setActivePresetIndex] = useState<number | null>(null);

  if (!isOpen) return null;

  const triggerPresets = [
    '💥 화/분노가 올라올 때',
    '😰 불안/걱정이 떠오를 때',
    '😔 자기비난("난 왜 이 모양이지?")이 들 때',
    '😩 무기력/피해의식이 생길 때',
  ];

  const anchorPresets = [
    '👣 발바닥이 바닥에 닿는 느낌 & 턱/어깨 힘 10초 풀기',
    '🫁 가슴과 배가 호흡으로 움직이는 감각 10초 관찰하기',
    '🫀 가슴 위에 손을 얹고 따뜻한 체온 느끼기',
    '✋ 양 손바닥을 맞대고 감각에 온전히 주의 두기',
  ];

  const actionPresets = [
    '🤝 "존중"의 마음으로 "제가 놓친 부분이 어디인지 여쭤봐도 될까요?" 질문 1개 하기',
    '📈 "성장"을 위해 회피하려던 과제/작업 일단 2분만 시작해보기',
    '❤️ "연민"의 마음으로 "행동의 실수와 내 존재 가치는 별개다"라고 말해주기',
    '🕊️ "평화"를 위해 상대의 말에 즉각 반박하지 않고 깊게 1번 호흡하고 들어주기',
  ];

  const quickPresets = [
    {
      title: '💥 화/분노 조율 루틴',
      trigger: '💥 화/분노가 올라올 때',
      anchor: '👣 발바닥이 바닥에 닿는 느낌 & 턱/어깨 힘 10초 풀기',
      action: '🤝 "존중"의 마음으로 "제가 놓친 부분이 어디인지 여쭤봐도 될까요?" 질문 1개 하기',
      value: '존중 & 소통',
    },
    {
      title: '😰 불안/회피 극복 루틴',
      trigger: '😰 불안/걱정이 떠오를 때',
      anchor: '🫁 가슴과 배가 호흡으로 움직이는 감각 10초 관찰하기',
      action: '📈 "성장"을 위해 회피하려던 포트폴리오/작업 2분만 일단 시작하기',
      value: '직업적 성장',
    },
    {
      title: '😔 자기비난 수용 루틴',
      trigger: '😔 자기비난("난 왜 이 모양이지?")이 들 때',
      anchor: '🫀 가슴 위에 손을 얹고 따뜻한 체온 느끼기',
      action: '❤️ "연민"의 마음으로 "행동의 실수와 내 존재 가치는 별개다"라고 말해주기',
      value: '자기 연민',
    },
  ];

  const applyQuickPreset = (index: number) => {
    const p = quickPresets[index];
    setTriggerEmotion(p.trigger);
    setSomaticAnchor(p.anchor);
    setValueAction(p.action);
    setCoreValue(p.value);
    setActivePresetIndex(index);
  };

  const handleSave = () => {
    if (!triggerEmotion.trim() || !somaticAnchor.trim() || !valueAction.trim()) return;

    const newRoutine: SomaticActionRoutine = {
      id: `somatic-${Date.now()}`,
      triggerEmotion,
      somaticAnchor,
      valueAction,
      coreValue: coreValue || '자율성',
      createdAt: new Date().toISOString().split('T')[0],
    };

    onAddRoutine(newRoutine);
    setTriggerEmotion('');
    setSomaticAnchor('');
    setValueAction('');
    setCoreValue('');
    setActivePresetIndex(null);
  };

  const chipClass = (active: boolean) =>
    `text-[11px] px-3 py-1 border transition-colors cursor-pointer ${
      active
        ? 'bg-ink text-paper border-ink'
        : 'bg-paper text-ink border-outline hover:bg-paper-deep'
    }`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 font-sans" style={{ background: 'var(--color-scrim)' }}>
      <div className="bg-paper border border-outline max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-8 flex flex-col gap-6 relative" style={{ borderRadius: '4px', boxShadow: 'var(--shadow-page)' }}>
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 hover:bg-paper-deep text-ink-soft cursor-pointer"
          style={{ borderRadius: '50%' }}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="pr-8">
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1 text-[10px] tracking-wider uppercase font-bold px-2.5 py-0.5 bg-paper-deep text-ink border border-outline">
              <Zap className="w-3 h-3" />
              <span>Somatic Action Builder</span>
            </span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-ink leading-tight font-serif">
            신체 감각 앵커 &amp; 2분 가치행동 루틴
          </h2>
          <p className="text-xs md:text-sm text-ink-soft mt-2 leading-relaxed">
            편도체의 자동 반응을 억지로 참지 마세요. <strong className="text-ink">10초 신체 감각</strong>으로 주의를 느슨하게 만든 뒤, <strong className="text-ink">가치 기반 소행동</strong>으로 뇌의 예측 모델을 갱신합니다.
          </p>
        </div>

        {/* Quick Presets */}
        <div className="space-y-3">
          <label className="block text-xs font-bold tracking-wider uppercase text-ink">
            ⚡ 원클릭 대표 루틴
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {quickPresets.map((p, idx) => (
              <button
                key={idx}
                onClick={() => applyQuickPreset(idx)}
                className={`text-left p-3 text-xs transition-colors flex flex-col justify-between border ${
                  activePresetIndex === idx
                    ? 'bg-ink text-paper border-ink'
                    : 'bg-paper text-ink border-outline hover:bg-paper-deep'
                }`}
                style={{ borderRadius: '2px' }}
              >
                <div className="font-bold mb-1">{p.title}</div>
                <div className={`text-[11px] line-clamp-2 ${activePresetIndex === idx ? 'opacity-80' : 'text-ink-soft'}`}>{p.action}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Builder Form */}
        <div className="bg-paper-deep border border-outline p-5 space-y-5" style={{ borderRadius: '2px' }}>
          <div className="text-xs font-bold tracking-wider uppercase text-ink flex items-center gap-2 border-b border-outline pb-3">
            <Activity className="w-4 h-4 text-ink" />
            <span>나만의 신체 앵커 공식 조립</span>
          </div>

          {/* Step 1: Trigger */}
          <div className="space-y-2">
            <label className="block text-xs font-bold tracking-wider uppercase text-ink-soft">
              1. 언제 이 루틴이 구동되나요 (자동 반응 감지)
            </label>
            <div className="flex flex-wrap gap-1.5 mb-1">
              {triggerPresets.map((t) => (
                <button
                  key={t}
                  onClick={() => setTriggerEmotion(t)}
                  className={chipClass(triggerEmotion === t)}
                  style={{ borderRadius: '999px' }}
                >
                  {t}
                </button>
              ))}
            </div>
            <input
              type="text"
              value={triggerEmotion}
              onChange={(e) => setTriggerEmotion(e.target.value)}
              placeholder="예: 💥 화가 올라올 때, 😰 불안할 때…"
              className="w-full bg-transparent border border-outline p-2.5 text-xs focus:outline-none focus:border-ink placeholder:text-ink-soft/60"
              style={{ borderRadius: '2px' }}
            />
          </div>

          {/* Step 2: Anchor */}
          <div className="space-y-2">
            <label className="block text-xs font-bold tracking-wider uppercase text-ink-soft flex items-center gap-1">
              <Footprints className="w-3.5 h-3.5" />
              <span>2. 먼저 몸의 어느 감각에 10초간 주의 (신체 앵커)</span>
            </label>
            <div className="flex flex-wrap gap-1.5 mb-1">
              {anchorPresets.map((a) => (
                <button
                  key={a}
                  onClick={() => setSomaticAnchor(a)}
                  className={chipClass(somaticAnchor === a)}
                  style={{ borderRadius: '999px' }}
                >
                  {a}
                </button>
              ))}
            </div>
            <input
              type="text"
              value={somaticAnchor}
              onChange={(e) => setSomaticAnchor(e.target.value)}
              placeholder="예: 👣 발바닥 닿는 느낌 & 턱 힘 10초 풀기…"
              className="w-full bg-transparent border border-outline p-2.5 text-xs focus:outline-none focus:border-ink placeholder:text-ink-soft/60"
              style={{ borderRadius: '2px' }}
            />
          </div>

          {/* Step 3: Action */}
          <div className="space-y-2">
            <label className="block text-xs font-bold tracking-wider uppercase text-ink-soft flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>3. 어떤 가치를 위해 2분간 행동 (가치 소행동)</span>
            </label>
            <div className="flex flex-wrap gap-1.5 mb-1">
              {actionPresets.map((ac) => (
                <button
                  key={ac}
                  onClick={() => setValueAction(ac)}
                  className={chipClass(valueAction === ac)}
                  style={{ borderRadius: '999px' }}
                >
                  {ac}
                </button>
              ))}
            </div>
            <input
              type="text"
              value={valueAction}
              onChange={(e) => setValueAction(e.target.value)}
              placeholder="예: 🤝 '존중'의 마음으로 확인 질문 1개 하기…"
              className="w-full bg-transparent border border-outline p-2.5 text-xs focus:outline-none focus:border-ink placeholder:text-ink-soft/60"
              style={{ borderRadius: '2px' }}
            />
          </div>

          <button
            disabled={!triggerEmotion.trim() || !somaticAnchor.trim() || !valueAction.trim()}
            onClick={handleSave}
            className="w-full bg-ink disabled:opacity-30 text-paper font-bold text-xs py-3 flex items-center justify-center gap-2 transition-colors cursor-pointer hover:bg-on-paper-container"
            style={{ borderRadius: '2px' }}
          >
            <Plus className="w-4 h-4" />
            <span>신체 앵커 루틴 카드 저장</span>
          </button>
        </div>

        {/* Existing Routines */}
        <div className="space-y-3 pt-2">
          <h3 className="text-xs font-bold tracking-wider uppercase text-ink flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-ink" />
            <span>보관 중인 루틴 카드 ({routines.length}개)</span>
          </h3>

          <div className="space-y-3">
            {routines.map((r) => (
              <div
                key={r.id}
                className="bg-paper border border-outline p-4 hover:border-ink-soft transition-colors space-y-3"
                style={{ borderRadius: '2px' }}
              >
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="text-xs font-bold bg-paper-deep text-ink border border-outline px-2.5 py-0.5">
                    {r.triggerEmotion}
                  </span>
                  <span className="text-[10px] tracking-wider uppercase font-bold px-2 py-0.5 bg-ink text-paper">
                    가치 — {r.coreValue || '자율성'}
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-xs bg-paper-deep p-3 border-l-2 border-ink">
                  <div className="flex items-center gap-1.5 text-ink font-bold tracking-wider uppercase text-[10px] shrink-0">
                    <Footprints className="w-3.5 h-3.5" />
                    <span>앵커</span>
                  </div>
                  <span className="text-ink leading-relaxed">{r.somaticAnchor}</span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-xs bg-paper-deep p-3 border-l-2 border-ink">
                  <div className="flex items-center gap-1.5 text-ink font-bold tracking-wider uppercase text-[10px] shrink-0">
                    <ArrowRight className="w-3.5 h-3.5" />
                    <span>2분 행동</span>
                  </div>
                  <span className="text-ink font-medium leading-relaxed">{r.valueAction}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
