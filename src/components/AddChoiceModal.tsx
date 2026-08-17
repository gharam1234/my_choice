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
    { id: 'restaurant', label: '식사', icon: <Utensils className="w-5 h-5" /> },
    { id: 'front_hand', label: '거절', icon: <Hand className="w-5 h-5" /> },
    { id: 'directions_walk', label: '휴식', icon: <Footprints className="w-5 h-5" /> },
    { id: 'coffee', label: '기분전환', icon: <Coffee className="w-5 h-5" /> },
    { id: 'book', label: '자기계발', icon: <BookOpen className="w-5 h-5" /> },
    { id: 'favorite', label: '자기돌봄', icon: <Heart className="w-5 h-5" /> },
    { id: 'check_circle', label: '기타', icon: <CheckCircle2 className="w-5 h-5" /> },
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 font-sans" style={{ background: 'var(--color-scrim)' }}>
      <div className="bg-paper border border-outline max-w-lg w-full p-6 md:p-8 flex flex-col gap-6 relative" style={{ borderRadius: '4px', boxShadow: 'var(--shadow-page)' }}>
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-ink font-serif">소소한 선택 기록</h2>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-paper-deep text-ink-soft cursor-pointer"
            style={{ borderRadius: '50%' }}
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label className="block text-xs font-bold tracking-wider uppercase text-ink-soft mb-3">
              카테고리
            </label>
            <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
              {icons.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => setIconName(item.id)}
                  className={`p-2.5 flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer border ${
                    iconName === item.id
                      ? 'bg-ink text-paper border-ink'
                      : 'bg-paper text-ink border-outline hover:bg-paper-deep'
                  }`}
                  style={{ borderRadius: '2px' }}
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
              <label className="block text-xs font-bold tracking-wider uppercase text-ink-soft mb-2">
                시간
              </label>
              <input
                type="text"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full bg-transparent border border-outline text-sm text-ink p-3 font-mono focus:outline-none focus:border-ink"
                style={{ borderRadius: '2px' }}
              />
            </div>

            <div className="col-span-2">
              <label className="block text-xs font-bold tracking-wider uppercase text-ink-soft mb-2">
                선택 제목
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="예: 점심 메뉴 내 취향대로 고르기"
                className="w-full bg-transparent border border-outline text-sm text-ink p-3 focus:outline-none focus:border-ink placeholder:text-ink-soft/60"
                style={{ borderRadius: '2px' }}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold tracking-wider uppercase text-ink-soft mb-2">
              주도적 선택에 대한 회고
            </label>
            <textarea
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="주변의 눈치를 보지 않고 내 선택에 확신을 가진 순간의 소감을 적어보세요…"
              className="w-full bg-transparent border border-outline text-sm text-ink p-3 resize-none focus:outline-none focus:border-ink placeholder:text-ink-soft/60 leading-relaxed"
              style={{ borderRadius: '2px' }}
            />
          </div>

          <div className="flex justify-end gap-3 mt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 text-sm font-medium text-ink-soft hover:bg-paper-deep cursor-pointer"
              style={{ borderRadius: '999px' }}
            >
              취소
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 text-sm font-semibold bg-ink text-paper border border-ink transition-colors cursor-pointer hover:bg-on-paper-container"
              style={{ borderRadius: '999px' }}
            >
              저장하기
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
