import React, { useState } from 'react';
import { ChoiceEntry } from '../types';
import { X, Utensils, Hand, Footprints, Coffee, BookOpen, Heart, CheckCircle2 } from 'lucide-react';

interface AddChoiceModalProps {
  onClose: () => void;
  onAdd: (entry: ChoiceEntry) => void;
}

export const AddChoiceModal: React.FC<AddChoiceModalProps> = ({ onClose, onAdd }) => {
  const [title, setTitle] = useState('');
  const [note, setNote] = useState('');
  const [time, setTime] = useState(
    new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit', hour12: false })
  );
  const [iconName, setIconName] = useState<ChoiceEntry['iconName']>('check_circle');

  const icons: { id: ChoiceEntry['iconName']; label: string; icon: React.ReactNode }[] = [
    { id: 'restaurant', label: '식사/메뉴', icon: <Utensils className="w-5 h-5" /> },
    { id: 'front_hand', label: '거절/경계', icon: <Hand className="w-5 h-5" /> },
    { id: 'directions_walk', label: '휴식/산책', icon: <Footprints className="w-5 h-5" /> },
    { id: 'coffee', label: '기분전환', icon: <Coffee className="w-5 h-5" /> },
    { id: 'book', label: '자기계발', icon: <BookOpen className="w-5 h-5" /> },
    { id: 'favorite', label: '자기돌봄', icon: <Heart className="w-5 h-5" /> },
    { id: 'check_circle', label: '기타 선택', icon: <CheckCircle2 className="w-5 h-5" /> },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newEntry: ChoiceEntry = {
      id: `choice-${Date.now()}`,
      time,
      title: title.trim(),
      note: note.trim() || '내 소중한 마음의 소리에 귀 기울인 순간.',
      iconName,
    };

    onAdd(newEntry);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-surface-container-lowest rounded-[28px] max-w-lg w-full p-6 md:p-8 shadow-2xl border border-surface-variant/40 flex flex-col gap-6 relative">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-primary">소소한 선택 기록하기</h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-surface-container-low text-on-surface-variant"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label className="block text-xs font-bold text-on-surface-variant mb-2">
              카테고리 아이콘
            </label>
            <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
              {icons.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => setIconName(item.id)}
                  className={`p-2.5 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                    iconName === item.id
                      ? 'bg-primary-container text-on-primary-container border-primary font-bold'
                      : 'border-outline-variant/40 text-on-surface-variant hover:bg-surface-container-low'
                  }`}
                  title={item.label}
                >
                  {item.icon}
                  <span className="text-[10px]">{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-1">
              <label className="block text-xs font-bold text-on-surface-variant mb-1">
                시간
              </label>
              <input
                type="text"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full bg-surface-container-low border border-surface-variant rounded-xl p-3 text-sm text-on-surface font-semibold"
              />
            </div>

            <div className="col-span-2">
              <label className="block text-xs font-bold text-on-surface-variant mb-1">
                선택 제목
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="예: 점심 메뉴 내 취향대로 고르기"
                className="w-full bg-surface-container-low border border-surface-variant rounded-xl p-3 text-sm text-on-surface"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-on-surface-variant mb-1">
              주도적인 선택에 대한 회고
            </label>
            <textarea
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="주변의 눈치를 보지 않고 내 선택에 확신을 가진 순간의 소감을 적어보세요..."
              className="w-full bg-surface-container-low border border-surface-variant rounded-xl p-3 text-sm text-on-surface resize-none"
            />
          </div>

          <div className="flex justify-end gap-3 mt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full text-sm font-medium text-on-surface-variant hover:bg-surface-container-low"
            >
              취소
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-full text-sm font-medium bg-primary text-on-primary hover:bg-primary-container transition-colors shadow-sm"
            >
              저장하기
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
