import React, { useState } from "react";
import { X, BookOpen, ShieldAlert, Sparkles, CheckCircle2, ArrowRight, Loader2 } from "lucide-react";
import { ABCDEJournalNote } from "../types";

interface ABCDEStoryJournalModalProps {
  isOpen: boolean;
  onClose: () => void;
  notes: ABCDEJournalNote[];
  onAddNote: (newNote: ABCDEJournalNote) => void;
}

export const ABCDEStoryJournalModal: React.FC<ABCDEStoryJournalModalProps> = ({
  isOpen,
  onClose,
  notes,
  onAddNote,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [adversity, setAdversity] = useState("");
  const [belief, setBelief] = useState("");
  const [consequence, setConsequence] = useState("");
  const [disputation, setDisputation] = useState("");
  const [energizedStory, setEnergizedStory] = useState("");

  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [aiPrompts, setAiPrompts] = useState<string[]>([]);
  const [aiEnergizedStory, setAiEnergizedStory] = useState<string>("");
  const [aiError, setAiError] = useState<string | null>(null);

  if (!isOpen) return null;

  const defaultPrompts = [
    "💡 이 스토리가 100% 진실인가요, 아니면 두려움이 만든 뇌의 소설인가요?",
    "🛡️ 이번 한 번의 문제로 내 존재 자체의 가치가 구겨지는 것이 맞나요?",
    "🔧 부족한 부분이 있다면 수정하면 될 뿐, 내가 실패자인 것은 아닙니다.",
    "👁️ 타인의 평가와 내 내면의 자율적 성장은 엄연히 다른 영역입니다.",
  ];

  const activePrompts = aiPrompts.length > 0 ? aiPrompts : defaultPrompts;

  const handleGenerateAIDisputation = async () => {
    if (!adversity.trim() || !belief.trim()) return;
    setIsGeneratingAI(true);
    setAiError(null);

    try {
      const res = await fetch("/api/abcde-dispute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ adversity, belief, consequence }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.disputations && data.disputations.length > 0) {
          setAiPrompts(data.disputations);
        }
        if (data.energizedStory) {
          setAiEnergizedStory(data.energizedStory);
          if (!energizedStory) {
            setEnergizedStory(data.energizedStory);
          }
        }
      } else {
        setAiError("AI 생성 중 오류가 발생하여 기본 템플릿을 제공합니다.");
      }
    } catch (err) {
      console.error("Failed to generate AI disputation:", err);
      setAiError("네트워크 오류로 기본 템플릿을 제공합니다.");
    } finally {
      setIsGeneratingAI(false);
    }
  };

  const applyDisputationPrompt = (promptText: string) => {
    const cleanText = promptText.replace(/^[💡🛡️🔧👁️🌿⚡✨]\s*/, "");
    if (disputation) {
      setDisputation(`${disputation} ${cleanText}`);
    } else {
      setDisputation(cleanText);
    }
  };

  const handleSave = () => {
    if (!adversity.trim() || !belief.trim()) return;

    const newNote: ABCDEJournalNote = {
      id: `abcde-${Date.now()}`,
      adversity,
      belief,
      consequence: consequence || "불안감 및 미루기",
      disputation: disputation || "이 스토리는 뇌가 지어낸 두려움일 뿐이며, 나는 내 의지로 상황을 조율할 수 있다.",
      energizedStory: energizedStory || "나는 나의 성장과 자율성을 위해 오늘 이 상황을 주체적으로 마주하기로 선택한다.",
      createdAt: new Date().toISOString().split("T")[0],
    };

    onAddNote(newNote);
    setAdversity("");
    setBelief("");
    setConsequence("");
    setDisputation("");
    setEnergizedStory("");
    setAiPrompts([]);
    setAiEnergizedStory("");
    setStep(1);
  };

  const stepConfig = [
    { s: 1, name: "A. 사건" },
    { s: 2, name: "B. 부정 소설" },
    { s: 3, name: "C. 감정/행동" },
    { s: 4, name: "D. 반박 (AI)" },
    { s: 5, name: "E. 새 스토리" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 font-sans" style={{ background: 'var(--color-scrim)' }}>
      <div className="bg-paper border border-outline max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-8 flex flex-col gap-6 relative" style={{ borderRadius: '4px', boxShadow: 'var(--shadow-page)' }}>
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 hover:bg-paper-deep text-ink-soft cursor-pointer"
          style={{ borderRadius: '50%' }}
        >
          <X className="w-5 h-5" />
        </button>

        <div className="pr-8">
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1 text-[10px] tracking-wider uppercase font-bold px-2.5 py-0.5 bg-paper-deep text-ink border border-outline">
              <BookOpen className="w-3 h-3" />
              <span>ABCDE 스토리 해체 일기 (mPFC 뇌재배선)</span>
            </span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-ink leading-tight font-serif">
            부정적 스토리 해체 &amp; 주체적 전환 일기
          </h2>
          <p className="text-xs md:text-sm text-ink-soft mt-2 leading-relaxed">
            뇌가 무의식적으로 지어낸 자동적 부정 소설(Belief)을 객관적으로 알아차리고, 반박 질문(Disputation)을 통해 <strong className="text-ink">당당한 자율 스토리</strong>로 재구성합니다.
          </p>
        </div>

        {/* Step Tabs */}
        <div className="flex items-center justify-between bg-paper-deep p-2 border border-outline" style={{ borderRadius: '2px' }}>
          {stepConfig.map((item) => (
            <button
              key={item.s}
              onClick={() => setStep(item.s as any)}
              className={`px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                step === item.s
                  ? 'bg-ink text-paper'
                  : 'text-ink-soft hover:bg-paper'
              }`}
              style={{ borderRadius: '2px' }}
            >
              {item.name}
            </button>
          ))}
        </div>

        {/* Step Body */}
        <div className="bg-paper-deep border border-outline p-5 space-y-4" style={{ borderRadius: '2px' }}>
          {step === 1 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 flex items-center justify-center font-bold text-xs bg-ink text-paper" style={{ borderRadius: '50%' }}>A</span>
                <h3 className="text-sm font-bold text-ink font-serif">Adversity — 사건 및 상황</h3>
              </div>
              <p className="text-xs text-ink-soft leading-relaxed">
                마음이 답답했거나 피하고 싶었던 상황을 객관적인 사실 그대로만 적어보세요.
              </p>
              <textarea
                rows={3}
                value={adversity}
                onChange={(e) => setAdversity(e.target.value)}
                placeholder="예: 포트폴리오 작성을 하려고 노트북을 켰다. / 팀 회의에서 내 제안이 보류되었다."
                className="w-full bg-paper border border-outline p-3 text-xs text-ink focus:outline-none focus:border-ink leading-relaxed placeholder:text-ink-soft/60"
                style={{ borderRadius: '2px' }}
              />
              <div className="flex justify-end">
                <button
                  disabled={!adversity.trim()}
                  onClick={() => setStep(2)}
                  className="bg-ink disabled:opacity-30 text-paper font-bold text-xs py-2.5 px-4 flex items-center gap-1 cursor-pointer hover:bg-on-paper-container"
                  style={{ borderRadius: '2px' }}
                >
                  <span>다음: B. 부정 소설</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 flex items-center justify-center font-bold text-xs bg-ink text-paper" style={{ borderRadius: '50%' }}>B</span>
                <h3 className="text-sm font-bold text-ink font-serif">Belief — 내 안의 부정적 소설</h3>
              </div>
              <p className="text-xs text-ink-soft leading-relaxed">
                그때 뇌가 불쑥 지어낸 자동적인 스토리는 무엇인가요? (&ldquo;~하면 어쩌지?&rdquo;, &ldquo;난 늘 이 모양이야&rdquo;)
              </p>
              <textarea
                rows={3}
                value={belief}
                onChange={(e) => setBelief(e.target.value)}
                placeholder="예: 내 포트폴리오가 너무 부족해. 제출해 봤자 거절당하고 망신당할 거야."
                className="w-full bg-paper border border-outline p-3 text-xs text-ink focus:outline-none focus:border-ink leading-relaxed placeholder:text-ink-soft/60"
                style={{ borderRadius: '2px' }}
              />
              <div className="flex justify-between items-center flex-wrap gap-2">
                <button
                  onClick={() => setStep(1)}
                  className="text-ink-soft font-medium text-xs px-3 py-1.5 hover:bg-paper cursor-pointer"
                  style={{ borderRadius: '2px' }}
                >
                  이전
                </button>
                <div className="flex items-center gap-2">
                  {adversity.trim() && belief.trim() && (
                    <button
                      onClick={() => {
                        setStep(4);
                        handleGenerateAIDisputation();
                      }}
                      className="bg-paper text-ink font-bold text-xs py-2 px-3 border border-outline flex items-center gap-1.5 transition-colors cursor-pointer hover:bg-paper-container"
                      style={{ borderRadius: '2px' }}
                    >
                      <Sparkles className="w-3.5 h-3.5 text-ink" />
                      <span>✨ AI 반박 바로 추천</span>
                    </button>
                  )}
                  <button
                    disabled={!belief.trim()}
                    onClick={() => setStep(3)}
                    className="bg-ink disabled:opacity-30 text-paper font-bold text-xs py-2.5 px-4 flex items-center gap-1 cursor-pointer hover:bg-on-paper-container"
                    style={{ borderRadius: '2px' }}
                  >
                    <span>다음: C. 감정과 행동</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 flex items-center justify-center font-bold text-xs bg-ink text-paper" style={{ borderRadius: '50%' }}>C</span>
                <h3 className="text-sm font-bold text-ink font-serif">Consequence — 감정 & 회피 행동</h3>
              </div>
              <p className="text-xs text-ink-soft leading-relaxed">
                그 소설을 100% 믿었을 때 신체 감정 및 발생한 회피 행동은 어땠나요?
              </p>
              <textarea
                rows={3}
                value={consequence}
                onChange={(e) => setConsequence(e.target.value)}
                placeholder="예: 가슴이 답답해지고 불안해져서 유튜브를 보며 3시간 동안 미루고 시간을 허비했다."
                className="w-full bg-paper border border-outline p-3 text-xs text-ink focus:outline-none focus:border-ink leading-relaxed placeholder:text-ink-soft/60"
                style={{ borderRadius: '2px' }}
              />
              <div className="flex justify-between items-center flex-wrap gap-2">
                <button
                  onClick={() => setStep(2)}
                  className="text-ink-soft font-medium text-xs px-3 py-1.5 hover:bg-paper cursor-pointer"
                  style={{ borderRadius: '2px' }}
                >
                  이전
                </button>
                <div className="flex items-center gap-2">
                  {adversity.trim() && belief.trim() && (
                    <button
                      onClick={() => {
                        setStep(4);
                        handleGenerateAIDisputation();
                      }}
                      className="bg-paper text-ink font-bold text-xs py-2 px-3 border border-outline flex items-center gap-1.5 transition-colors cursor-pointer hover:bg-paper-container"
                      style={{ borderRadius: '2px' }}
                    >
                      <Sparkles className="w-3.5 h-3.5 text-ink" />
                      <span>AI 반박 후 D로</span>
                    </button>
                  )}
                  <button
                    onClick={() => setStep(4)}
                    className="bg-ink text-paper font-bold text-xs py-2.5 px-4 flex items-center gap-1 cursor-pointer hover:bg-on-paper-container"
                    style={{ borderRadius: '2px' }}
                  >
                    <span>다음: D. 반박</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-paper p-3.5 border-l-2 border-ink" style={{ borderRadius: '2px' }}>
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 flex items-center justify-center font-bold text-xs bg-ink text-paper" style={{ borderRadius: '50%' }}>D</span>
                  <div>
                    <h3 className="text-sm font-bold text-ink font-serif flex items-center gap-2">
                      <span>Disputation — 반박</span>
                      <span className="text-[10px] tracking-wider uppercase font-bold px-2 py-0.5 bg-ink text-paper">핵심</span>
                    </h3>
                    <p className="text-[11px] text-ink-soft">내 안의 관찰자 시선으로 뇌의 부정 소설을 객관 해체합니다.</p>
                  </div>
                </div>
                <button
                  disabled={isGeneratingAI || !adversity.trim() || !belief.trim()}
                  onClick={handleGenerateAIDisputation}
                  className="bg-ink hover:bg-on-paper-container text-paper disabled:opacity-30 font-bold text-xs px-4 py-2 flex items-center justify-center gap-1.5 transition-colors cursor-pointer shrink-0"
                  style={{ borderRadius: '2px' }}
                >
                  {isGeneratingAI ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-paper" />
                      <span>AI 분석 중…</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-paper" />
                      <span>AI 자동 반박 생성</span>
                    </>
                  )}
                </button>
              </div>

              {(!adversity.trim() || !belief.trim()) && (
                <div className="bg-paper-deep border-l-2 border-ink p-3 text-xs text-ink flex items-center gap-2" style={{ borderRadius: '2px' }}>
                  <ShieldAlert className="w-4 h-4 text-ink shrink-0" />
                  <span>A(사건)와 B(부정 소설)를 적어주시면 AI가 상황에 꼭 맞는 맞춤형 반박 질문을 생성해 드립니다.</span>
                </div>
              )}

              <p className="text-xs text-ink-soft">
                아래 힌트 질문을 클릭하면 반박 입력창에 즉시 반영됩니다.
              </p>

              {aiError && (
                <p className="text-[11px] text-ink-soft bg-paper-deep px-2.5 py-1 border-l-2 border-ink">
                  {aiError}
                </p>
              )}

              <div className="flex flex-col gap-2">
                {activePrompts.map((p, idx) => (
                  <button
                    key={idx}
                    onClick={() => applyDisputationPrompt(p)}
                    className="text-left text-[11px] p-2.5 border border-outline bg-paper hover:bg-paper-deep transition-colors text-ink flex items-center justify-between group cursor-pointer"
                    style={{ borderRadius: '2px' }}
                  >
                    <span>{p}</span>
                    <span className="text-[10px] text-ink-soft opacity-0 group-hover:opacity-100 transition-opacity font-bold tracking-wider uppercase">
                      + 클릭하여 적용
                    </span>
                  </button>
                ))}
              </div>

              <textarea
                rows={3}
                value={disputation}
                onChange={(e) => setDisputation(e.target.value)}
                placeholder="예: 지금은 완성해 가는 과정일 뿐인데 내 뇌가 두려워 과장하고 있다. 부족한 게 있다면 고치면 될 뿐, 내 존재 가치가 구겨지는 건 아니다."
                className="w-full bg-paper border border-outline p-3 text-xs text-ink focus:outline-none focus:border-ink leading-relaxed placeholder:text-ink-soft/60"
                style={{ borderRadius: '2px' }}
              />
              <div className="flex justify-between">
                <button
                  onClick={() => setStep(3)}
                  className="text-ink-soft font-medium text-xs px-3 py-1.5 hover:bg-paper cursor-pointer"
                  style={{ borderRadius: '2px' }}
                >
                  이전
                </button>
                <button
                  onClick={() => setStep(5)}
                  className="bg-ink text-paper font-bold text-xs py-2.5 px-4 flex items-center gap-1 cursor-pointer hover:bg-on-paper-container"
                  style={{ borderRadius: '2px' }}
                >
                  <span>다음: E. 주체적 새 스토리</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 flex items-center justify-center font-bold text-xs bg-ink text-paper" style={{ borderRadius: '50%' }}>E</span>
                  <h3 className="text-sm font-bold text-ink font-serif">Energization — 주도적 새 스토리</h3>
                </div>
                {aiEnergizedStory && (
                  <button
                    onClick={() => setEnergizedStory(aiEnergizedStory)}
                    className="text-[11px] text-ink bg-paper hover:bg-paper-deep font-bold px-2.5 py-1 border border-outline flex items-center gap-1 transition-colors cursor-pointer"
                    style={{ borderRadius: '2px' }}
                  >
                    <Sparkles className="w-3 h-3 text-ink" />
                    <span>AI 제안 스토리 채우기</span>
                  </button>
                )}
              </div>

              <p className="text-xs text-ink-soft leading-relaxed">
                타인의 시선이나 거절의 두려움이 아닌, <strong className="text-ink">나의 자율성과 성장</strong>을 담은 새로운 당당한 스토리로 마무리합니다.
              </p>

              {aiEnergizedStory && (
                <div className="bg-paper border border-outline p-3 space-y-1.5" style={{ borderRadius: '2px' }}>
                  <span className="text-[10px] font-bold text-ink flex items-center gap-1 tracking-wider uppercase">
                    <Sparkles className="w-3 h-3 text-ink" />
                    <span>AI 제안 스토리</span>
                  </span>
                  <p className="text-xs text-ink leading-relaxed font-serif italic">
                    &ldquo;{aiEnergizedStory}&rdquo;
                  </p>
                </div>
              )}

              <textarea
                rows={3}
                value={energizedStory}
                onChange={(e) => setEnergizedStory(e.target.value)}
                placeholder="예: 남에게 평가받기 위해 억지로 만드는 것이 아니라, 나의 성장과 미래를 위해 오늘 한 페이지를 내 힘으로 완성하기로 선택한다."
                className="w-full bg-paper border-2 border-ink p-3 text-sm font-bold text-ink focus:outline-none focus:border-ink leading-relaxed placeholder:text-ink-soft/60 font-serif italic"
                style={{ borderRadius: '2px' }}
              />
              <div className="flex justify-between pt-2">
                <button
                  onClick={() => setStep(4)}
                  className="text-ink-soft font-medium text-xs px-3 py-1.5 hover:bg-paper cursor-pointer"
                  style={{ borderRadius: '2px' }}
                >
                  이전
                </button>
                <button
                  disabled={!adversity.trim() || !belief.trim()}
                  onClick={handleSave}
                  className="bg-ink disabled:opacity-30 text-paper font-bold text-xs py-2.5 px-5 flex items-center gap-1.5 cursor-pointer hover:bg-on-paper-container"
                  style={{ borderRadius: '2px' }}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>ABCDE 일기 저장</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Saved Notes */}
        <div className="space-y-3 pt-2">
          <h3 className="text-xs font-bold tracking-wider uppercase text-ink flex items-center gap-1.5">
            <BookOpen className="w-4 h-4 text-ink" />
            <span>보관 중인 스토리 해체 노트 ({notes.length}개)</span>
          </h3>

          <div className="space-y-3">
            {notes.map((n) => (
              <div
                key={n.id}
                className="bg-paper border border-outline p-4 hover:border-ink-soft transition-colors space-y-3 text-xs"
                style={{ borderRadius: '2px' }}
              >
                <div className="flex justify-between items-center border-b border-outline-variant pb-2">
                  <span className="font-bold text-ink-soft tracking-wider uppercase text-[10px]">A. 사건 — {n.adversity}</span>
                  <span className="text-[10px] text-ink-soft font-mono">{n.createdAt}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                  <div className="bg-paper-deep border-l-2 border-ink p-2.5" style={{ borderRadius: '0' }}>
                    <span className="font-bold text-ink block mb-1 tracking-wider uppercase text-[10px]">B. 뇌가 지어낸 소설</span>
                    <p className="text-ink-soft leading-relaxed italic">&ldquo;{n.belief}&rdquo;</p>
                  </div>
                  <div className="bg-paper-deep border-l-2 border-ink p-2.5" style={{ borderRadius: '0' }}>
                    <span className="font-bold text-ink block mb-1 tracking-wider uppercase text-[10px]">D. 반박</span>
                    <p className="text-ink-soft leading-relaxed">{n.disputation}</p>
                  </div>
                </div>

                <div className="bg-paper-deep border-l-2 border-ink p-3">
                  <span className="font-bold text-ink block mb-1 tracking-wider uppercase text-[10px]">E. 주도적 새 스토리</span>
                  <p className="text-ink font-semibold font-serif italic leading-relaxed">&ldquo;{n.energizedStory}&rdquo;</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
