import React from 'react';
import { HOTLINK_IMAGES } from '../data/mockData';
import { Sparkles, Sun, ShieldCheck, Coins } from 'lucide-react';
import { UserIdentity } from '../types';

interface HeaderProps {
  userIdentity?: UserIdentity;
  onOpenInsights: () => void;
  onOpenMorningChoice: () => void;
  onOpenIdentitySetup: () => void;
  onOpenSelfWorthNote: () => void;
  darkMode?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  userIdentity,
  onOpenInsights,
  onOpenMorningChoice,
  onOpenIdentitySetup,
  onOpenSelfWorthNote,
  darkMode = false,
}) => {
  return (
    <header
      id="header-topbar"
      className={`fixed top-0 w-full z-40 transition-colors duration-300 ${
        darkMode ? 'bg-primary text-primary-fixed-dim' : 'bg-background text-on-background border-b border-outline/10'
      }`}
    >
      <div className="flex justify-between items-center w-full px-5 md:px-10 max-w-7xl mx-auto py-2 h-[72px]">
        {/* User Profile & Logo */}
        <div className="flex items-center gap-3">
          <button
            id="profile-avatar-button"
            onClick={onOpenMorningChoice}
            title="오늘의 확언 (Morning Choice) 보기"
            className="w-10 h-10 rounded-full overflow-hidden border border-outline-variant/30 flex-shrink-0 bg-surface-container-low hover:ring-2 hover:ring-primary/50 transition-all cursor-pointer relative group"
          >
            <img
              src={HOTLINK_IMAGES.avatar1}
              alt="User Profile"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
            />
            <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <Sun className="w-4 h-4 text-amber-500" />
            </div>
          </button>

          <div>
            <h1
              id="app-title"
              className={`font-bold tracking-tight text-lg md:text-xl leading-tight ${
                darkMode ? 'text-primary-fixed-dim' : 'text-primary'
              }`}
            >
              My Choice
            </h1>
            {userIdentity?.coreValues && userIdentity.coreValues.length > 0 && (
              <button
                onClick={onOpenIdentitySetup}
                className="text-[10px] text-primary font-medium hover:underline flex items-center gap-1 opacity-80"
              >
                <ShieldCheck className="w-3 h-3 text-emerald-600" />
                <span>{userIdentity.coreValues.join(' · ')}</span>
              </button>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenIdentitySetup}
            title="핵심 가치 & 정체성 설정"
            className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all ${
              darkMode
                ? 'bg-primary-container text-primary-fixed hover:bg-surface-tint'
                : 'bg-primary/10 text-primary hover:bg-primary/20'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span className="hidden md:inline">정체성 설정</span>
          </button>

          <button
            onClick={onOpenSelfWorthNote}
            title="What I Have vs What I Am 본질 분리 노트"
            className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all ${
              darkMode
                ? 'bg-emerald-950 text-emerald-300'
                : 'bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20 border border-emerald-500/20'
            }`}
          >
            <Coins className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">본질 분리</span>
          </button>

          <button
            id="morning-choice-trigger-btn"
            onClick={onOpenMorningChoice}
            className={`px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5 transition-all ${
              darkMode
                ? 'bg-primary-container text-primary-fixed hover:bg-surface-tint'
                : 'bg-amber-500/10 text-amber-700 hover:bg-amber-500/20'
            }`}
          >
            <Sun className="w-3.5 h-3.5 text-amber-500" />
            <span className="hidden sm:inline">확언</span>
          </button>

          <button
            id="insights-modal-btn"
            onClick={onOpenInsights}
            aria-label="통계 및 인사이트"
            className={`p-2 rounded-full transition-colors flex items-center justify-center ${
              darkMode
                ? 'text-primary-fixed-dim hover:bg-primary-container'
                : 'text-on-surface-variant hover:bg-surface-container-low'
            }`}
          >
            <Sparkles className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
};
